import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { Dimensions, StatusBar } from 'react-native'
import BottomNavigator from './BottomNavigator'
import CustomDrawer from '@/controller/CustomDrawer'
import CustomHeader from '@/components/CustomHeader'
import ProfileScreen from '@/screens/ProfileScreen'
import SearchScreen from '@/screens/SearchScreen'

const Drawer = createDrawerNavigator()

const DrawerNavigator = () => {
  const { width } = Dimensions.get('window')

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#146E8F" />
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          header: () => <CustomHeader title="M2hse Dashboard" />,
          drawerStyle: { width: width * 0.8 },
          drawerType: 'front', // 👈 force overlay style
          overlayColor: 'rgba(0,0,0,0.5)', // 👈 dim background when drawer opens
          drawerActiveTintColor: 'white',
          drawerInactiveTintColor: '#146E8F',
          drawerActiveBackgroundColor: '#146E8F',
          drawerLabelStyle: { fontSize: 16 },
        }}
      >
        <Drawer.Screen name="MainTabs" component={BottomNavigator} />
        <Drawer.Screen name="Profile" component={ProfileScreen} />
        <Drawer.Screen name="Search" component={SearchScreen} />

      </Drawer.Navigator>
    </>
  )
}

export default DrawerNavigator
