import DashboardCard from "@/components/DashboardCard"
import BezierMultiLineChart from "@/controller/BezierMultiLineChart"
import StudentCourseChart from "@/controller/StudentCourseChart"
import CampaignProgress from "@/controller/CampaignProgress"
import { CardData } from "@/models/dashboradData"
import React from "react"
import { View, StyleSheet, ScrollView, Text } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons";
import StudentCoursePiChart from "@/controller/StudentCoursePiChart"


const DashboardHome = () => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.container}
      scrollEventThrottle={16}
      decelerationRate="fast"
    >
      {/* Cards */}
      <View style={styles.grid}>
        {CardData.map((item) => (
          <View key={item.id} style={styles.cardWrapper}>
            <DashboardCard
              icon={item.icon}
              title={item.title}
              value={item.value}
            />
          </View>
        ))}
      </View>

      {/* Chart Section -->Monthly Target vs Achieved */}
      <View style={styles.chartSection}>
        <View style={styles.chartTitleContainer}>
          <Ionicons name="trending-up-outline" size={22} color="#146E8F" />
          <Text style={styles.chartTitle}>Monthly Target vs Achieved – 2025</Text>
        </View>
        <BezierMultiLineChart />
      </View>

      {/* CampaignProgress */}
      <View style={[styles.chartSection, { marginVertical: 20 }]}>
        <CampaignProgress />
      </View>

      {/* StudentCourseChart */}
      <View style={[styles.chartSection,]}>
        <StudentCourseChart />
      </View>

      {/* StudentCoursePiChart */}
      <View style={[styles.chartSection,{ marginVertical: 20 }]}>
        <StudentCoursePiChart />
      </View>
    </ScrollView>
  )
}

export default DashboardHome

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    padding: 15,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  cardWrapper: {
    width: "49%",
    marginBottom: 10,
  },
  chartSection: {
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3, // Android shadow
  },

  chartTitleContainer: {
    flexDirection: "row",
    paddingLeft: 16,
    alignItems: "center",     // center vertically
    marginVertical: 12,
  },

  chartTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#333",
    marginLeft: 5, // spacing between icon and text
  },

})
