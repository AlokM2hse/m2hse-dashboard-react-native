import { validate } from "@/controller/validations/loginvalidation";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState } from "react";
import {
    View,
    Text,
    StatusBar,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {
        const validationErrors = validate(email, password);
        console.log("run");

        if (Object.keys(validationErrors).length === 0) {
            if (email === "m2hse@gmail.com" && password === "123456") {
                try {
                    await AsyncStorage.setItem("userEmail", email);

                    const savedEmail = await AsyncStorage.getItem("userEmail");
                    Alert.alert("Login Successfully.");
                    navigation.navigate('Main')
                } catch (error) {
                    console.log("Error saving email:", error);
                }
            } else {
                // setErrors({ general: "Invalid email or password" });
                Alert.alert("Invalid credentials");
            }
        } else {
            setErrors(validationErrors);
            console.log("Validation Failed", validationErrors);
        }
    };




    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle={"dark-content"} backgroundColor={"#FFF"} />

            <Text style={styles.title}>Login</Text>

            <View style={[styles.inputContainer, errors.email && styles.inputError]}>
                <Ionicons name="mail-outline" size={20} color="#146E8F" style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="m2hse@gmail.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            <View style={[styles.inputContainer, errors.password && styles.inputError]}>
                <Ionicons name="lock-closed-outline" size={20} color="#146E8F" style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="123456"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons
                        name={showPassword ? "eye-outline" : "eye-off-outline"}
                        size={20}
                        color="#146E8F"
                        style={styles.icon}
                    />
                </TouchableOpacity>
            </View>
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

            {/* Submit Button */}
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Ionicons name="log-in-outline" size={20} color="#FFF" style={{ marginRight: 8 }} />
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        backgroundColor: "#FFF",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 30,
        textAlign: "center",
        color: "#146E8F",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: "#F9F9F9",
        marginBottom: 15,
    },
    input: {
        flex: 1,
        height: 50,
        paddingHorizontal: 10,
    },
    icon: {
        marginHorizontal: 5,
    },
    inputError: {
        borderColor: "red",
    },
    errorText: {
        color: "red",
        marginBottom: 10,
        fontSize: 13,
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: 50,
        borderRadius: 8,
        backgroundColor: "#146E8F",
        marginTop: 15,
    },
    buttonText: {
        color: "#FFF",
        fontSize: 18,
        fontWeight: "600",
    },
});
