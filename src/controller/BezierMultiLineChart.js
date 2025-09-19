import { monthlyTargetAndAchieved } from "@/models/dashboradData";
import React from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
import Animated, { FadeInUp } from "react-native-reanimated";

const COLORS = {
  achieved: "#5CAECF",
  target: "#146E8F",
  text: "#333333",
  axisLabel: "rgba(0, 0, 0, 0.8)",
  background: "#FFFFFF",
  dotStroke: "#333333",
};

const labels = monthlyTargetAndAchieved.map((item) => item.name);
const achieved = monthlyTargetAndAchieved.map((item) => item.achieved);
const target = monthlyTargetAndAchieved.map((item) => item.target);

const BezierMultiLineChart = () => {
  const { width } = useWindowDimensions(); // 👈 auto updates on orientation change

  return (
    <View>
      {/* Custom Legend */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginBottom: 10,
          alignItems: "center",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", marginHorizontal: 10 }}>
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: COLORS.achieved,
              marginRight: 5,
            }}
          />
          <Text style={{ color: COLORS.text }}>Achieved</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", marginHorizontal: 10 }}>
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: COLORS.target,
              marginRight: 5,
            }}
          />
          <Text style={{ color: COLORS.text }}>Target</Text>
        </View>
      </View>

      {/* Chart with Animation */}
      <Animated.View entering={FadeInUp.duration(1000)}>
        <LineChart
          data={{
            labels,
            datasets: [
              {
                data: achieved,
                color: (opacity = 1) => `rgba(20, 110, 143, ${opacity})`, // Achieved
                strokeWidth: 2,
              },
              {
                data: target,
                color: (opacity = 1) => `rgba(92, 174, 207, ${opacity})`, // Target
                strokeWidth: 2,
              },
            ],
          }}
          width={width - 30} // 👈 updates dynamically
          height={220}
          yAxisLabel=""
          chartConfig={{
            backgroundColor: COLORS.background,
            backgroundGradientFrom: COLORS.background,
            backgroundGradientTo: COLORS.background,
            decimalPlaces: 0,
            color: () => `rgb(92, 174, 207)`,
            labelColor: () => COLORS.axisLabel,
            propsForDots: {
              r: "4",
              strokeWidth: "1",
              stroke: COLORS.dotStroke,
            },
          }}
          bezier
          style={{
            marginVertical: 6,
            borderRadius: 16,
          }}
        />
      </Animated.View>
    </View>
  );
};

export default BezierMultiLineChart;
