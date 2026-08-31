import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Explore() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Find Doctors
      </Text>

      <View style={styles.search}>
        <Ionicons
          name="search"
          size={20}
          color="#999"
        />

        <Text style={styles.placeholder}>
          Search doctors
        </Text>
      </View>

      <View style={styles.card}>
        <Ionicons
          name="person-circle-outline"
          size={55}
          color="#3569CF"
        />

        <View style={styles.info}>
          <Text style={styles.doctor}>
            General Physician
          </Text>

          <Text style={styles.speciality}>
            Medical Specialist
          </Text>

          <Text style={styles.available}>
            Available for appointment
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
    padding: 22,
  },

  title: {
    fontSize: 27,
    fontWeight: "700",
    color: "#172554",
    marginTop: 20,
  },

  search: {
    height: 55,
    backgroundColor: "#F7F7F7",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 17,
    marginTop: 25,
  },

  placeholder: {
    color: "#999",
    marginLeft: 10,
  },

  card: {
    marginTop: 20,
    padding: 18,
    borderRadius: 17,
    backgroundColor: "#F5F8FF",
    flexDirection: "row",
    alignItems: "center",
  },

  info: {
    marginLeft: 15,
  },

  doctor: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
  },

  speciality: {
    color: "#777",
    marginTop: 4,
  },

  available: {
    color: "#3569CF",
    fontSize: 12,
    marginTop: 5,
  },
});