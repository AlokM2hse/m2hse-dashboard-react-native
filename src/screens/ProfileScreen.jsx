import AsyncStorage from '@react-native-async-storage/async-storage'
import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native'

const ProfileScreen = ({ navigation }) => {

  async function logout() {
    await AsyncStorage.removeItem("userEmail")
    Alert.alert("user logout successfully")
    navigation.navigate("Login")
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>M2hse</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>m2hse@gmail.com</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Role:</Text>
        <Text style={styles.value}>Administrator</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#146E8F',
  },
  section: {
    marginBottom: 15,
    flexDirection: "row",
    gap: 10
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  value: {
    fontSize: 16,
    color: '#555',
  },
  logoutBtn: {
    marginTop: 40,
    backgroundColor: '#146E8F',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})
