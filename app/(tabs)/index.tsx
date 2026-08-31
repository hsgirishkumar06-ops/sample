import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.smallText}>
            Welcome to
          </Text>

          <Text style={styles.title}>
            MediConnect
          </Text>
        </View>

        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>
            Find the right doctor
          </Text>

          <Text style={styles.bannerDescription}>
            Book your appointment easily.
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              Find Doctor
            </Text>
          </TouchableOpacity>
        </View>

        <Ionicons
          name="medical-outline"
          size={80}
          color="#fff"
        />
      </View>

      <Text style={styles.sectionTitle}>
        Our Services
      </Text>

      <View style={styles.services}>
        <View style={styles.service}>
          <Ionicons
            name="medkit-outline"
            size={32}
            color="#3569CF"
          />

          <Text style={styles.serviceText}>
            Doctors
          </Text>
        </View>

        <View style={styles.service}>
          <Ionicons
            name="calendar-outline"
            size={32}
            color="#3569CF"
          />

          <Text style={styles.serviceText}>
            Appointments
          </Text>
        </View>

        <View style={styles.service}>
          <Ionicons
            name="medical-outline"
            size={32}
            color="#3569CF"
          />

          <Text style={styles.serviceText}>
            Medicines
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 22,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },

  smallText: {
    color: "#888",
    fontSize: 14,
  },

  title: {
    color: "#172554",
    fontSize: 26,
    fontWeight: "700",
    marginTop: 3,
  },

  logo: {
    width: 55,
    height: 55,
    resizeMode: "contain",
  },

  banner: {
    backgroundColor: "#3569CF",
    borderRadius: 20,
    padding: 22,
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  bannerContent: {
    flex: 1,
  },

  bannerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  bannerDescription: {
    color: "#E5EEFF",
    marginTop: 7,
    fontSize: 13,
  },

  button: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 15,
  },

  buttonText: {
    color: "#3569CF",
    fontWeight: "700",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#172554",
    marginTop: 30,
  },

  services: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  service: {
    width: "31%",
    height: 110,
    backgroundColor: "#F5F8FF",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  serviceText: {
    color: "#333",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 8,
    textAlign: "center",
  },
});