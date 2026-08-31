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

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [agree, setAgree] = useState(false);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] =
    useState("");
  const [confirmError, setConfirmError] =
    useState("");
  const [agreeError, setAgreeError] = useState("");

  const [showSuccess, setShowSuccess] =
    useState(false);

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      value
    );
  };

  const handleSignup = () => {
    let valid = true;

    setNameError("");
    setEmailError("");
    setPhoneError("");
    setPasswordError("");
    setConfirmError("");
    setAgreeError("");

    // NAME
    if (!name.trim()) {
      setNameError("Full name is required");
      valid = false;
    } else if (name.trim().length < 3) {
      setNameError("Enter a valid full name");
      valid = false;
    }

    // EMAIL
    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (!validateEmail(email.trim())) {
      setEmailError("Enter a valid email address");
      valid = false;
    }

    // PHONE
    if (!phone.trim()) {
      setPhoneError("Phone number is required");
      valid = false;
    } else if (!/^[0-9]{10}$/.test(phone)) {
      setPhoneError(
        "Enter a valid 10-digit phone number"
      );
      valid = false;
    }

    // PASSWORD
    if (!password.trim()) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError(
        "Password must be at least 8 characters"
      );
      valid = false;
    }

    // CONFIRM PASSWORD
    if (!confirmPassword.trim()) {
      setConfirmError(
        "Please confirm your password"
      );
      valid = false;
    } else if (password !== confirmPassword) {
      setConfirmError("Passwords do not match");
      valid = false;
    }

    // TERMS
    if (!agree) {
      setAgreeError(
        "Please accept the terms and conditions"
      );
      valid = false;
    }

    // STOP IF INVALID
    if (!valid) {
      return;
    }

    // SHOW SUCCESS POPUP
    setShowSuccess(true);
  };

  const continueToLogin = () => {
    setShowSuccess(false);
    router.replace("/login");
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
          {/* BACK */}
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
              Create New Account
            </Text>

            {/* NAME */}
            <View style={styles.field}>
              <View
                style={[
                  styles.inputBox,
                  nameError &&
                    styles.errorBorder,
                ]}
              >
                <Ionicons
                  name="person-outline"
                  size={19}
                  color="#888"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  placeholderTextColor="#AAA"
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    setNameError("");
                  }}
                />
              </View>

              {nameError ? (
                <Text style={styles.errorText}>
                  {nameError}
                </Text>
              ) : null}
            </View>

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

            {/* PHONE */}
            <View style={styles.field}>
              <View
                style={[
                  styles.inputBox,
                  phoneError &&
                    styles.errorBorder,
                ]}
              >
                <Ionicons
                  name="call-outline"
                  size={19}
                  color="#888"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Phone Number"
                  placeholderTextColor="#AAA"
                  value={phone}
                  onChangeText={(text) => {
                    setPhone(
                      text.replace(/[^0-9]/g, "")
                    );
                    setPhoneError("");
                  }}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>

              {phoneError ? (
                <Text style={styles.errorText}>
                  {phoneError}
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

            {/* CONFIRM PASSWORD */}
            <View style={styles.field}>
              <View
                style={[
                  styles.inputBox,
                  confirmError &&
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
                  placeholder="Confirm Password"
                  placeholderTextColor="#AAA"
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    setConfirmError("");
                  }}
                  secureTextEntry={
                    !showConfirmPassword
                  }
                />

                <TouchableOpacity
                  onPress={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  <Ionicons
                    name={
                      showConfirmPassword
                        ? "eye-outline"
                        : "eye-off-outline"
                    }
                    size={19}
                    color="#888"
                  />
                </TouchableOpacity>
              </View>

              {confirmError ? (
                <Text style={styles.errorText}>
                  {confirmError}
                </Text>
              ) : null}
            </View>

            {/* TERMS */}
            <TouchableOpacity
              style={styles.termsRow}
              onPress={() => {
                setAgree(!agree);
                setAgreeError("");
              }}
            >
              <View
                style={[
                  styles.checkbox,
                  agree && styles.checked,
                ]}
              >
                {agree && (
                  <Ionicons
                    name="checkmark"
                    size={15}
                    color="#FFFFFF"
                  />
                )}
              </View>

              <Text style={styles.termsText}>
                I agree to the Terms & Conditions
              </Text>
            </TouchableOpacity>

            {agreeError ? (
              <Text style={styles.agreeError}>
                {agreeError}
              </Text>
            ) : null}

            {/* SIGN UP */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleSignup}
            >
              <Text style={styles.buttonText}>
                Create Account
              </Text>
            </TouchableOpacity>

            {/* LOGIN */}
            <View style={styles.bottomText}>
              <Text style={styles.gray}>
                Already have an account?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  router.push("/login")
                }
              >
                <Text style={styles.link}>
                  {" "}Sign In
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* SUCCESS POPUP */}
      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setShowSuccess(false)
        }
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>

            <View style={styles.successCircle}>
              <Ionicons
                name="checkmark"
                size={38}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.successTitle}>
              Account Created Successfully
            </Text>

            <Text style={styles.successMessage}>
              Your MediConnect account has been
              created successfully.
            </Text>

            <TouchableOpacity
              style={styles.okButton}
              onPress={continueToLogin}
            >
              <Text style={styles.okText}>
                Continue to Login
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
    paddingBottom: 30,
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
    marginTop: 10,
  },

  heading: {
    fontSize: 25,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
    marginTop: 5,
    marginBottom: 20,
  },

  field: {
    width: "100%",
    marginBottom: 9,
  },

  inputBox: {
    width: "100%",
    height: 50,
    backgroundColor: "#F7F7F7",
    borderWidth: 1,
    borderColor: "#EEEEEE",
    borderRadius: 11,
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
    fontSize: 14,
    color: "#222",
  },

  errorText: {
    color: "#E53935",
    fontSize: 11,
    marginTop: 3,
    marginLeft: 4,
  },

  termsRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
    marginBottom: 3,
  },

  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: "#3478E5",
    justifyContent: "center",
    alignItems: "center",
  },

  checked: {
    backgroundColor: "#3478E5",
  },

  termsText: {
    color: "#555",
    fontSize: 12,
    marginLeft: 8,
  },

  agreeError: {
    width: "100%",
    color: "#E53935",
    fontSize: 11,
    marginTop: 3,
  },

  button: {
    width: "100%",
    height: 50,
    borderRadius: 25,
    backgroundColor: "#3569CF",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 13,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  bottomText: {
    flexDirection: "row",
    marginTop: 18,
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

  /* SUCCESS POPUP */

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  modalBox: {
    width: "100%",
    maxWidth: 370,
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
    marginBottom: 17,
  },

  successTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#172554",
    textAlign: "center",
  },

  successMessage: {
    fontSize: 13,
    lineHeight: 19,
    color: "#777",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 22,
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
    fontSize: 15,
    fontWeight: "700",
  },
});