import React, { useEffect } from 'react'
import { View, Text, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import LottieView from 'lottie-react-native'
import AsyncStorage from "@react-native-async-storage/async-storage";


const SplashScreen = ({ navigation }) => {

  useEffect(() => {
    const loadEmail = async () => {
      try {
        const savedEmail = await AsyncStorage.getItem("userEmail");
        // console.log("Saved Email:", savedEmail);
        if (savedEmail) {
          navigation.navigate('Main')
        }
        else {
          navigation.navigate('Login')
        }
      } catch (error) {
        console.log("Error loading email:", error);
      }
    };

    loadEmail();
  }, []);


  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#146E8F"
      }}
    >
      <StatusBar
        barStyle={"light-content"}
        backgroundColor={"#146E8F"}
      />

      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <LottieView
          source={require('../assets/splash.json')}
          autoPlay
          loop
          style={{
            width: 350,
            height: 350,
            position: 'absolute',
            zIndex: 2,
          }}
        />
      </View>
    </SafeAreaView>
  )
}

export default SplashScreen
