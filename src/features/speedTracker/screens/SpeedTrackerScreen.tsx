import { PaintStyle, Skia } from '@shopify/react-native-skia'
import React from 'react'
import { useTensorflowModel } from 'react-native-fast-tflite'
import { Camera, useCameraDevice, useSkiaFrameProcessor } from 'react-native-vision-camera'
import { useResizePlugin } from 'vision-camera-resize-plugin'

const SpeedTrackerScreen = () => {
  const objectDetection = useTensorflowModel(require('../../../../assets/models/yolov5.tflite'))

  const model =
    objectDetection.state === 'loaded' ? objectDetection.model : undefined

  const { resize } = useResizePlugin()

  const frameProcessor = useSkiaFrameProcessor(
    (frame) => {
      'worklet'
      if (frame == null) return
      const fw = frame.width
      const fh = frame.height

      frame.render()
      if (model == null) return

      try {
        const resized = resize(frame, {
          scale: {
            width: 192,
            height: 192,
          },
          pixelFormat: 'rgb',
          dataType: 'uint8',
        })

        if (resized == null || model == null) return

        const outputs = model.runSync([resized])
        if (!outputs || outputs.length < 4) return

        const detection_boxes = outputs[0]
        const detection_scores = outputs[2]
        const num_detections = outputs[3]

        if (!detection_boxes || !detection_scores || !num_detections) return

      // num_detections[0] is often a float in TFLite, convert to int
      const count = Math.min(Math.floor(Number(num_detections[0] ?? 0)), 10)

      for (let i = 0; i < count; i++) {
        const confidence = detection_scores[i]
        if (confidence > 0.5) {
          const idx = i * 4
          const left = Number(detection_boxes[idx] ?? 0) * fw
          const top = Number(detection_boxes[idx + 1] ?? 0) * fh
          const right = Number(detection_boxes[idx + 2] ?? 0) * fw
          const bottom = Number(detection_boxes[idx + 3] ?? 0) * fh

          const rect = Skia.XYWHRect(left, top, right - left, bottom - top)

          const paint = Skia.Paint()
          paint.setColor(Skia.Color('red'))
          paint.setStrokeWidth(3)
          paint.setStyle(PaintStyle.Stroke)

          frame.drawRect(rect, paint)
        }
      }
      } catch (e) {
        console.error('Frame Processor Error:', e)
      }
    },
    [model]
  )

  const device = useCameraDevice('back')

  if (device == null) return null

  return (
    <Camera
      style={{ flex: 1 }}
      device={device}
      isActive={true}
      frameProcessor={frameProcessor}
      pixelFormat="yuv"
    />
  )
}

export default SpeedTrackerScreen