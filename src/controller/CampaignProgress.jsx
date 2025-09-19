import { campaigns } from "@/models/dashboradData";
import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProgressBar from "./ProgressBar";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const CampaignProgress = () => {
    return (
        <View style={styles.container}>
            <View style={styles.chartTitleContainer}>
                <MaterialIcons name="campaign" size={22} color="#146E8F" />
                <Text style={styles.chartTitle}>Top Campaign Performance</Text>
            </View>
            <Text style={styles.subtitle}>
                Tracking the latest performance metrics across all major platforms — see
                which campaigns are driving the most impact.
            </Text>
            {
                campaigns.map((item, index) =>
                    <View style={styles.item} key={index}>
                        <Text style={styles.label}>{item?.name}</Text>
                        <ProgressBar progress={item?.progress} />
                    </View>
                )
            }
        </View>
    );
};

export default CampaignProgress;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: "#fff",
        borderRadius: 12,
        elevation: 2,
    },
    subtitle: {
        fontSize: 14,
        color: "#6b7280",
        marginBottom: 16,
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
    item: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: "500",
        color: "#374151",
        marginBottom: 4,
    },
});
