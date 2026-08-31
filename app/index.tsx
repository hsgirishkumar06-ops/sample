import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const { height } = Dimensions.get("window");

const slides = [
  {
    title: "Your Health, Our Priority",
    description:
      "Get trusted healthcare services and manage your health journey with MediConnect.",
    image: require("../assets/images/onboarding1.png"),
  },
  {
    title: "Find the Right Doctor",
    description:
      "Discover experienced doctors and choose the right healthcare professional for your needs.",
    image: require("../assets/images/onboarding2.png"),
  },
  {
    title: "Book Appointments Easily",
    description:
      "Book appointments quickly and manage your healthcare anytime, anywhere.",
    image: require("../assets/images/onboarding3.png"),
  },
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);

  const slide = slides[current];

  const nextSlide = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    }
  };

  const previousSlide = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const skip = () => {
    router.push("/login");
  };

  const getStarted = () => {
    router.push("/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screen}>

        {/* TOP BAR */}
        <View style={styles.topBar}>

          <TouchableOpacity
            style={styles.topBack}
            onPress={previousSlide}
            disabled={current === 0}
          >
            <Ionicons
              name="arrow-back"
              size={25}
              color={
                current === 0
                  ? "#C8D3E3"
                  : "#102A63"
              }
            />
          </TouchableOpacity>

          <View style={styles.topRight}>
            <Text style={styles.page}>
              {current + 1}/3
            </Text>

            <TouchableOpacity onPress={skip}>
              <Text style={styles.skip}>
                Skip
              </Text>
            </TouchableOpacity>
          </View>

        </View>

        {/* LOGO */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
          />
        </View>

        {/* IMAGE */}
        <View style={styles.imageContainer}>

          <View style={styles.backgroundCircle} />

          <Image
            source={slide.image}
            style={styles.onboardingImage}
          />

        </View>

        {/* TITLE */}
        <Text style={styles.title}>
          {slide.title}
        </Text>

        {/* DESCRIPTION */}
        <Text style={styles.description}>
          {slide.description}
        </Text>

        {/* DOTS */}
        <View style={styles.dots}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                current === index &&
                  styles.activeDot,
              ]}
            />
          ))}
        </View>

        {/* BUTTONS */}
        <View style={styles.navigation}>

          {/* PREVIOUS */}
          <TouchableOpacity
            style={[
              styles.previousButton,
              current === 0 &&
                styles.disabledButton,
            ]}
            onPress={previousSlide}
            disabled={current === 0}
          >
            <Ionicons
              name="arrow-back"
              size={21}
              color={
                current === 0
                  ? "#B8C7DB"
                  : "#2F80ED"
              }
            />
          </TouchableOpacity>

          {/* CONTINUE / GET STARTED */}
          <TouchableOpacity
            style={styles.continueButton}
            onPress={
              current === slides.length - 1
                ? getStarted
                : nextSlide
            }
          >
            <Text style={styles.continueText}>
              {current === slides.length - 1
                ? "Get Started"
                : "Continue"}
            </Text>

            <Ionicons
              name={
                current === slides.length - 1
                  ? "checkmark"
                  : "arrow-forward"
              }
              size={19}
              color="#FFFFFF"
            />
          </TouchableOpacity>

        </View>

        {/* SIGN IN */}
        <View style={styles.signInRow}>

          <Text style={styles.signInText}>
            Already have an account?
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/login")}
          >
            <Text style={styles.signInLink}>
              Sign In
            </Text>
          </TouchableOpacity>

        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FBFF",
  },

  screen: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
  },

  /* TOP BAR */

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 28,
    paddingTop: 10,
  },

  topBack: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },

  topRight: {
    alignItems: "flex-end",
  },

  page: {
    color: "#102A63",
    fontSize: 13,
    fontWeight: "700",
  },

  skip: {
    color: "#102A63",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 9,
  },

  /* LOGO */

  logoContainer: {
    alignItems: "center",
    marginTop: 0,
  },

  logo: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },

  /* IMAGE */

  imageContainer: {
    height: Math.min(height * 0.43, 350),
    marginHorizontal: 25,
    marginTop: 5,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  backgroundCircle: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#E8F2FF",
  },

  onboardingImage: {
    width: "95%",
    height: "95%",
    resizeMode: "contain",
    zIndex: 2,
  },

  /* TEXT */

  title: {
    color: "#102F6B",
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "800",
    textAlign: "center",
    paddingHorizontal: 25,
  },

  description: {
    color: "#667085",
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    paddingHorizontal: 38,
    marginTop: 10,
  },

  /* DOTS */

  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 17,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#D2E0F3",
    marginHorizontal: 4,
  },

  activeDot: {
    width: 23,
    backgroundColor: "#2F80ED",
  },

  /* NAVIGATION */

  navigation: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 28,
    marginTop: 19,
    gap: 12,
  },

  previousButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#BCD4F5",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    backgroundColor: "#F3F7FC",
    borderColor: "#E3EAF3",
  },

  continueButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2F80ED",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  continueText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  /* SIGN IN */

  signInRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 14,
  },

  signInText: {
    color: "#98A2B3",
    fontSize: 12,
  },

  signInLink: {
    color: "#2F80ED",
    fontSize: 12,
    fontWeight: "800",
    marginLeft: 5,
  },
});