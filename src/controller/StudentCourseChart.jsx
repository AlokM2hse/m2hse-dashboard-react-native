import { studentCourseStats } from "@/models/dashboradData";
import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProgressBar from "./ProgressBar";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const StudentsOverview = () => {
    return (
        <View style={styles.container}>
            <View style={styles.chartTitleContainer}>
                <MaterialIcons name="school" size={22} color="#146E8F" />
                <Text style={styles.chartTitle}>Monthly Student Conversion Report</Text>
            </View>

            {
                studentCourseStats.map((item) => {
                    const conversion = ((item.purchases / item.onboarded) * 100).toFixed(1); // one decimal %

                    return (
                        <View
                            key={item.id}
                            style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
                        >
                            <Text style={{ width: 40 }}>{item.month}</Text>

                            <ProgressBar progress={item.purchases / item.onboarded} />

                            <Text style={{ width: 60, textAlign: "right", color: "#146E8F", fontWeight: "600" }}>
                                {conversion}%
                            </Text>
                        </View>
                    );
                })
            }

        </View>
    );
};

export default StudentsOverview;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: "#fff",
        borderRadius: 12,
        elevation: 2,
    },
    chartTitleContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 12,
    },

    chartTitle: {
        fontSize: 17,
        fontWeight: "600",
        color: "#333",
        marginLeft: 5,
    },
});
