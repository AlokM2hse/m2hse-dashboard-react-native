import React, { useEffect, useRef, useState } from "react"
import { View, Text, StyleSheet } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import { Animated } from "react-native"

const DashboardCard = ({ icon, title, value }) => {

  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={24} color="#146E8F" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>
        { value }
      </Text>
    </View>
  )
}

export default DashboardCard

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    marginHorizontal: 5,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  title: {
    fontSize: 14,
    color: "#333",
    marginTop: 8,
    textAlign: "center",
  },
  value: {
    fontSize: 17,
    fontWeight: "600",
    marginTop: 5,
    color: "#146E8F",
  },
})
