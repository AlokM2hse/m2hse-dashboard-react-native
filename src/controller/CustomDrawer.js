// CustomDrawer.js
import React, { useState, useRef } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Animated, Image } from 'react-native'
import { DrawerContentScrollView } from '@react-navigation/drawer'
import Ionicons from "react-native-vector-icons/Ionicons"
import { menuData } from '@/models/drawer'

const CustomDrawer = ({ navigation }) => {
  const [openMenu, setOpenMenu] = useState(null)
  const animatedHeight = useRef(new Animated.Value(0)).current

  const toggleMenu = (label, childrenCount) => {
    if (openMenu === label) {
      // Collapse
      Animated.timing(animatedHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start(() => setOpenMenu(null))
    } else {
      setOpenMenu(label)
      // Expand
      Animated.timing(animatedHeight, {
        toValue: childrenCount * 45,
        duration: 300,
        useNativeDriver: false,
      }).start()
    }
  }

  const goToScreen = (screen) => {
    navigation.navigate("MainTabs", {
      screen: "Dashboard",
      params: { screen },
    })
    navigation.closeDrawer()
  }

  return (
    <DrawerContentScrollView>
      <View style={styles.profileSection}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=3" }} // replace with user profile pic
          style={styles.avatar}
        />
        <View>
          <Text style={styles.profileName}>M2hse</Text>
          <Text style={styles.profileEmail}>m2hse@gmail.com</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.container}>
        {menuData.map((item, index) => {
          const isOpen = openMenu === item.label
          return (
            <View key={index}>
              {/* Parent item */}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  if (item.children) {
                    toggleMenu(item.label, item.children.length)
                  } else {
                    goToScreen(item.screen)
                  }
                }}
              >
                <Ionicons name={item.icon} size={20} color="#333" style={styles.icon} />
                <Text style={styles.label}>{item.label}</Text>
                {item.children && (
                  <Ionicons
                    name={isOpen ? "chevron-up" : "chevron-down"}
                    size={18}
                    color="#333"
                  />
                )}
              </TouchableOpacity>

              {/* Submenu */}
              {item.children && (
                <Animated.View
                  style={[
                    styles.subMenu,
                    {
                      height: isOpen ? animatedHeight : 0,
                      overflow: 'hidden',
                    },
                  ]}
                >
                  {item.children.map((sub, subIndex) => (
                    <TouchableOpacity
                      key={subIndex}
                      style={styles.subMenuItem}
                      onPress={() => goToScreen(sub.screen)}
                    >
                      <Ionicons name={sub.icon} size={18} color="#555" style={styles.icon} />
                      <Text style={styles.subLabel}>{sub.label}</Text>
                    </TouchableOpacity>
                  ))}
                </Animated.View>
              )}
            </View>
          )
        })}
      </View>
    </DrawerContentScrollView>
  )
}

export default CustomDrawer

const styles = StyleSheet.create({
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    // backgroundColor: "#146E8F",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
    borderWidth: 2,
    borderColor: "#fff",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "gray",
  },
  profileEmail: {
    fontSize: 14,
    color: "gray",
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 8,
  },
  container: { padding: 10 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  icon: { marginRight: 10 },
  label: { flex: 1, fontSize: 17, color: "#333" },
  subMenu: { paddingLeft: 30 },
  subMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  subLabel: { fontSize: 16, color: "#555" },
})
