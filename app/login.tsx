import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [remember, setRemember] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] =
    useState("");

  const [showSuccess, setShowSuccess] =
    useState(false);

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      value
    );
  };

  const handleLogin = () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");

    // Email validation
    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (!validateEmail(email.trim())) {
      setEmailError("Enter a valid email address");
      valid = false;
    }

    // Password validation
    if (!password.trim()) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError(
        "Password must be at least 8 characters"
      );
      valid = false;
    }

    if (!valid) {
      return;
    }

    // SHOW CUSTOM SUCCESS POPUP
    setShowSuccess(true);
  };

  const continueToDashboard = () => {
    setShowSuccess(false);
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* BACK BUTTON */}
          <TouchableOpacity
            style={styles.back}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={25}
              color="#222"
            />
          </TouchableOpacity>

          <View style={styles.content}>
            {/* LOGO */}
            <Image
              source={require("../assets/images/logo.png")}
              style={styles.logo}
            />

            {/* TITLE */}
            <Text style={styles.heading}>
              Login to Your Account
            </Text>

            {/* EMAIL */}
            <View style={styles.field}>
              <View
                style={[
                  styles.inputBox,
                  emailError &&
                    styles.errorBorder,
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={19}
                  color="#888"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor="#AAA"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setEmailError("");
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {emailError ? (
                <Text style={styles.errorText}>
                  {emailError}
                </Text>
              ) : null}
            </View>

            {/* PASSWORD */}
            <View style={styles.field}>
              <View
                style={[
                  styles.inputBox,
                  passwordError &&
                    styles.errorBorder,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={19}
                  color="#888"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#AAA"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    setPasswordError("");
                  }}
                  secureTextEntry={!showPassword}
                />

                <TouchableOpacity
                  onPress={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  <Ionicons
                    name={
                      showPassword
                        ? "eye-outline"
                        : "eye-off-outline"
                    }
                    size={19}
                    color="#888"
                  />
                </TouchableOpacity>
              </View>

              {passwordError ? (
                <Text style={styles.errorText}>
                  {passwordError}
                </Text>
              ) : null}
            </View>

            {/* REMEMBER ME */}
            <TouchableOpacity
              style={styles.remember}
              onPress={() =>
                setRemember(!remember)
              }
            >
              <View
                style={[
                  styles.checkbox,
                  remember && styles.checked,
                ]}
              >
                {remember && (
                  <Ionicons
                    name="checkmark"
                    size={15}
                    color="#FFFFFF"
                  />
                )}
              </View>

              <Text style={styles.rememberText}>
                Remember me
              </Text>
            </TouchableOpacity>

            {/* SIGN IN BUTTON */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
            >
              <Text style={styles.buttonText}>
                Sign in
              </Text>
            </TouchableOpacity>

            {/* FORGOT PASSWORD */}
            <TouchableOpacity>
              <Text style={styles.forgot}>
                Forgot the password?
              </Text>
            </TouchableOpacity>

            {/* DIVIDER */}
            <View style={styles.divider}>
              <View style={styles.line} />

              <Text style={styles.or}>
                or continue with
              </Text>

              <View style={styles.line} />
            </View>

            {/* SOCIAL BUTTONS */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.social}
              >
                <Ionicons
                  name="logo-facebook"
                  size={24}
                  color="#1877F2"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.social}
              >
                <Ionicons
                  name="logo-google"
                  size={24}
                  color="#DB4437"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.social}
              >
                <Ionicons
                  name="logo-apple"
                  size={24}
                  color="#000"
                />
              </TouchableOpacity>
            </View>

            {/* SIGN UP */}
            <View style={styles.bottomText}>
              <Text style={styles.gray}>
                Don't have an account?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  router.push("/signup")
                }
              >
                <Text style={styles.link}>
                  {" "}Create Account
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* =========================
          SUCCESS POPUP
         ========================= */}

      <Modal
        visible={showSuccess}
        transparent={true}
        animationType="fade"
        onRequestClose={() =>
          setShowSuccess(false)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            {/* SUCCESS ICON */}
            <View style={styles.successCircle}>
              <Ionicons
                name="checkmark"
                size={38}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.successTitle}>
              Login Successful
            </Text>

            <Text style={styles.successMessage}>
              Welcome back to MediConnect!
            </Text>

            <TouchableOpacity
              style={styles.okButton}
              onPress={continueToDashboard}
            >
              <Text style={styles.okText}>
                OK
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scroll: {
    flexGrow: 1,
    paddingBottom: 25,
  },

  back: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  content: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  logo: {
    width: 65,
    height: 65,
    resizeMode: "contain",
    marginTop: 15,
    marginBottom: 5,
  },

  heading: {
    fontSize: 25,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
    marginBottom: 24,
  },

  field: {
    width: "100%",
    marginBottom: 10,
  },

  inputBox: {
    width: "100%",
    height: 52,
    backgroundColor: "#F7F7F7",
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  errorBorder: {
    borderColor: "#E53935",
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#222",
  },

  errorText: {
    color: "#E53935",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },

  remember: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    marginBottom: 12,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    borderColor: "#3478E5",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },

  checked: {
    backgroundColor: "#3478E5",
  },

  rememberText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
  },

  button: {
    width: "100%",
    height: 52,
    borderRadius: 26,
    backgroundColor: "#3569CF",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  forgot: {
    color: "#3569CF",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 16,
  },

  divider: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 22,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E5E5",
  },

  or: {
    color: "#777",
    fontSize: 13,
    marginHorizontal: 10,
  },

  socialRow: {
    flexDirection: "row",
    gap: 14,
  },

  social: {
    width: 72,
    height: 48,
    borderWidth: 1,
    borderColor: "#E8E8E8",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  bottomText: {
    flexDirection: "row",
    marginTop: 20,
  },

  gray: {
    color: "#999",
    fontSize: 13,
  },

  link: {
    color: "#3569CF",
    fontSize: 13,
    fontWeight: "700",
  },

  // POPUP

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  modalBox: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingHorizontal: 25,
    paddingVertical: 30,
    alignItems: "center",
  },

  successCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#2F80ED",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  successTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#172554",
    textAlign: "center",
  },

  successMessage: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 23,
  },

  okButton: {
    width: "100%",
    height: 48,
    borderRadius: 24,
    backgroundColor: "#2F80ED",
    justifyContent: "center",
    alignItems: "center",
  },

  okText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});