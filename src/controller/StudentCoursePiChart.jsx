import { studentCourseStats } from '@/models/dashboradData';
import React from 'react';
import { View, Dimensions, StyleSheet, Text } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import Ionicons from 'react-native-vector-icons/Ionicons';


const screenWidth = Dimensions.get('window').width;

const totalOnboarded = studentCourseStats.reduce((sum, item) => sum + item.onboarded, 0);
const totalPurchases = studentCourseStats.reduce((sum, item) => sum + item.purchases, 0);

const StudentCoursePiChart = () => {
    const data = [
        {
            name: 'Onboarded',
            population: totalOnboarded,
            color: '#36A2EB',
            legendFontColor: '#7F7F7F',
            legendFontSize: 15,
        },
        {
            name: 'Purchases',
            population: totalPurchases,
            color: '#FF6384',
            legendFontColor: '#7F7F7F',
            legendFontSize: 15,
        },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Ionicons name="stats-chart" size={22} color="#146E8F" style={{ marginRight: 6 }} />
                <Text style={styles.title}>Student Course Stats</Text>
            </View>            <PieChart
                data={data}
                width={screenWidth - 32}
                height={150}
                chartConfig={{
                    backgroundColor: '#FFF',
                    backgroundGradientFrom: '#FFF',
                    backgroundGradientTo: '#FFF',
                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                }}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="-20"
                absolute
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: 16,
    },
    header: {
        flexDirection: 'row',   
        alignItems: 'center',
        marginBottom: 6,       
    },
    title: {
        fontSize: 17,
        fontWeight: '600',
    },
});

export default StudentCoursePiChart;
