import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Account() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screen}>

        {/* Back */}
        <TouchableOpacity
          style={styles.back}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#172554"
          />
        </TouchableOpacity>

        <View style={styles.content}>

          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
          />

          <Text style={styles.title}>
            Welcome to MediConnect
          </Text>

          <Text style={styles.subtitle}>
            Your healthcare journey starts here.
          </Text>

          {/* Login */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/login")}
          >
            <Ionicons
              name="log-in-outline"
              size={22}
              color="#FFFFFF"
            />

            <Text style={styles.loginText}>
              Login to Your Account
            </Text>

            <Ionicons
              name="arrow-forward"
              size={19}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          {/* Create Account */}
          <TouchableOpacity
            style={styles.signupButton}
            onPress={() => router.push("/signup")}
          >
            <Ionicons
              name="person-add-outline"
              size={22}
              color="#2F80ED"
            />

            <Text style={styles.signupText}>
              Create New Account
            </Text>

            <Ionicons
              name="arrow-forward"
              size={19}
              color="#2F80ED"
            />
          </TouchableOpacity>

          <Text style={styles.footer}>
            Safe • Simple • Secure Healthcare
          </Text>

        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FAFF",
  },

  screen: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
  },

  back: {
    paddingHorizontal: 22,
    paddingTop: 12,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    marginTop: -40,
  },

  logo: {
    width: 85,
    height: 85,
    resizeMode: "contain",
    marginBottom: 18,
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#172554",
    textAlign: "center",
  },

  subtitle: {
    color: "#667085",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 32,
    textAlign: "center",
  },

  loginButton: {
    width: "100%",
    height: 54,
    borderRadius: 27,
    backgroundColor: "#2F80ED",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginBottom: 14,
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  signupButton: {
    width: "100%",
    height: 54,
    borderRadius: 27,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#2F80ED",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  signupText: {
    color: "#2F80ED",
    fontSize: 15,
    fontWeight: "700",
  },

  footer: {
    color: "#98A2B3",
    fontSize: 12,
    marginTop: 25,
  },
});