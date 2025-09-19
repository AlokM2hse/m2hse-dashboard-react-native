import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { Platform } from "react-native"



// Screens
import ProfileScreen from '@/screens/ProfileScreen'
import SettingsScreen from '@/screens/SettingsScreen'
import DashboardHome from '@/screens/DashboardHome'
import AddUserScreen from '@/screens/AddUserScreen'


const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()


const DashboardStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: "slide_from_bottom",
                animationEnabled: true,
                // gestureEnabled: true,
            }}
        >
            <Stack.Screen name="DashboardHome" component={DashboardHome} />
            <Stack.Screen name="AddUser" component={AddUserScreen} />
            <Stack.Screen name="UserList" component={ProfileScreen} />
            <Stack.Screen name="Roles" component={ProfileScreen} />

            <Stack.Screen name="AddCourse" component={ProfileScreen} />
            <Stack.Screen name="CourseList" component={ProfileScreen} />
            <Stack.Screen name="CourseCategories" component={ProfileScreen} />

            <Stack.Screen name="UserReports" component={ProfileScreen} />
            <Stack.Screen name="CourseReports" component={ProfileScreen} />
            <Stack.Screen name="SystemLogs" component={ProfileScreen} />

            <Stack.Screen name="GeneralSettings" component={ProfileScreen} />
            <Stack.Screen name="NotificationSettings" component={ProfileScreen} />
            <Stack.Screen name="ProfileSettings" component={ProfileScreen} />

            <Stack.Screen name="FAQs" component={ProfileScreen} />
            <Stack.Screen name="ContactSupport" component={ProfileScreen} />
        </Stack.Navigator>
    )
}


const BottomNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                animationEnabled: true,   // 👈 smooth tab transition
                tabBarIcon: ({ color, size }) => {
                    let iconName = "home-outline"
                    if (route.name === "Dashboard") iconName = "speedometer-outline"
                    else if (route.name === "Profile") iconName = "person-circle-outline"
                    else if (route.name === "Settings") iconName = "settings-outline"

                    return <Ionicons name={iconName} size={size} color={color} />
                },
                tabBarActiveTintColor: "#fff",
                tabBarInactiveTintColor: "#cfd8dc",
                tabBarStyle: {
                    backgroundColor: "#146E8F",
                    borderTopWidth: 0,
                    height: 70,
                    paddingBottom: 6,
                    paddingTop: 6,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: "600",
                },
            })}
        >
            <Tab.Screen name="Dashboard" component={DashboardStack} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>

    )
}


export default BottomNavigator
