import AppGradientView from '@/src/components/ui/AppGradientView/AppGradientView'
import AppIcon from '@/src/components/ui/AppIcon/AppIcon'
import AppPressable from '@/src/components/ui/AppPressable/AppPressable'
import AppText from '@/src/components/ui/AppText/AppText'
import AppView from '@/src/components/ui/AppView/AppView'
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { ScrollView } from 'react-native'
import { RootStackScreens } from '../../navigation/RootStack/types'

const HomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <AppView flex={1} backgroundColor="#0F0F0F">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <AppGradientView
          colors={['#1a1c2c', '#0F0F0F']}
          pt={60}
          px={20}
          pb={40}
        >
          <AppView flexDirection="row" justifyContent="space-between" alignItems="center">
            <AppView>
              <AppText type="helveticaBold24px" color="#fff">AI Tracker</AppText>
              <AppText type="helveticaMedium14px" color="#888">Precision Speed Monitoring</AppText>
            </AppView>
            <AppView backgroundColor="#222" p={10} borderRadius={15}>
              <AppIcon iconSet="Ionicons" iconCode="notifications-outline" iconColor="#fff" iconSize={24} />
            </AppView>
          </AppView>
        </AppGradientView>

        <AppView px={20} mt={-20}>
          <AppGradientView
            colors={['#4E65FF', '#92EFFD']}
            borderRadius={25}
            p={25}
            style={{
              shadowColor: '#4E65FF',
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.3,
              shadowRadius: 20,
              elevation: 10
            }}
          >
            <AppView flexDirection="row" alignItems="center" justifyContent="space-between">
              <AppView flex={1}>
                <AppText type="helveticaBold20px" color="#fff">Real-time Speed Tracking</AppText>
                <AppText type="helveticaRegular14px" color="rgba(255,255,255,0.8)" mt={8}>
                  Detect and track the speed of any moving object using advanced computer vision.
                </AppText>

                <AppPressable
                  mt={20}
                  onPress={() => navigation.navigate(RootStackScreens.SpeedTracker)}
                >
                  <AppView
                    backgroundColor="#fff"
                    alignSelf="flex-start"
                    px={20}
                    py={10}
                    borderRadius={15}
                  >
                    <AppText type="helveticaBold14px" color="#4E65FF">LAUNCH TRACKER</AppText>
                  </AppView>
                </AppPressable>
              </AppView>

              <AppView ml={15}>
                <AppIcon iconSet="MaterialCommunityIcons" iconCode="speedometer" iconColor="#fff" iconSize={80} />
              </AppView>
            </AppView>
          </AppGradientView>
        </AppView>

        <AppView px={20} mt={30}>
          <AppText type="helveticaBold18px" color="#fff" mb={15}>Recent Sessions</AppText>

          <AppView backgroundColor="#1A1A1A" borderRadius={20} p={15} mb={10}>
            <AppView flexDirection="row" alignItems="center">
              <AppView backgroundColor="#2A2A2A" p={10} borderRadius={12} mr={12}>
                <AppIcon iconSet="Ionicons" iconCode="car-outline" iconColor="#4E65FF" iconSize={24} />
              </AppView>
              <AppView flex={1}>
                <AppText type="helveticaBold16px" color="#fff">Car Tracking</AppText>
                <AppText type="helveticaRegular12px" color="#666">Today, 04:30 PM</AppText>
              </AppView>
              <AppView alignItems="flex-end">
                <AppText type="helveticaBold16px" color="#fff">85 km/h</AppText>
                <AppText type="helveticaRegular12px" color="#666">Max Speed</AppText>
              </AppView>
            </AppView>
          </AppView>

          <AppView backgroundColor="#1A1A1A" borderRadius={20} p={15} mb={10}>
            <AppView flexDirection="row" alignItems="center">
              <AppView backgroundColor="#2A2A2A" p={10} borderRadius={12} mr={12}>
                <AppIcon iconSet="Ionicons" iconCode="walk-outline" iconColor="#FF416C" iconSize={24} />
              </AppView>
              <AppView flex={1}>
                <AppText type="helveticaBold16px" color="#fff">Jogger Session</AppText>
                <AppText type="helveticaRegular12px" color="#666">Yesterday, 08:15 AM</AppText>
              </AppView>
              <AppView alignItems="flex-end">
                <AppText type="helveticaBold16px" color="#fff">12 km/h</AppText>
                <AppText type="helveticaRegular12px" color="#666">Max Speed</AppText>
              </AppView>
            </AppView>
          </AppView>
        </AppView>
      </ScrollView>
    </AppView>
  )
}

export default HomeScreen