import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CustomKeyboardView from "../components/CustomKeyboardView";
import { COLORS, RADIUS, SHADOWS } from "../constants/theme";
import { useAuth } from "../contexts/authContext";

const Signup = () => {
  const { registers } = useAuth();

  const [register, setRegister] = useState({
    email: "",
    password: "",
    username: "",
    profileUrl: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    if (
      !register.email ||
      !register.password ||
      !register.username ||
      !register.profileUrl
    ) {
      Alert.alert("Sign Up", "Please fill in all fields");
      return;
    }
    setIsLoading(true);
    const response = await registers(
      register.email,
      register.username,
      register.password,
      register.profileUrl,
    );
    setIsLoading(false);
    if (response.success) {
      Alert.alert("Sign Up", "User registered successfully");
    } else {
      Alert.alert("Sign Up", response.error);
    }
  };

  const insets = useSafeAreaInsets();

  const fields = [
    {
      key: "username",
      icon: "person-outline",
      placeholder: "Username",
      keyboard: "default",
    },
    {
      key: "email",
      icon: "mail-outline",
      placeholder: "Email address",
      keyboard: "email-address",
    },
    {
      key: "password",
      icon: "lock-closed-outline",
      placeholder: "Password",
      secure: true,
    },
    {
      key: "profileUrl",
      icon: "link-outline",
      placeholder: "Profile image URL",
      keyboard: "url",
    },
  ];

  return (
    <CustomKeyboardView>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientTop}
        />

        {/* Top section */}
        <View
          style={[styles.topSection, { paddingTop: insets.top + hp("2%") }]}
        >
          <Animated.View entering={FadeInDown.duration(600).springify()}>
            <View style={styles.iconCircle}>
              <Ionicons
                name="chatbubbles"
                size={hp("5%")}
                color={COLORS.white}
              />
            </View>
          </Animated.View>
          <Animated.Text
            entering={FadeInDown.duration(600).delay(100).springify()}
            style={styles.welcomeTitle}
          >
            Create Account
          </Animated.Text>
          <Animated.Text
            entering={FadeInDown.duration(600).delay(200).springify()}
            style={styles.welcomeSubtitle}
          >
            Join the conversation today
          </Animated.Text>
        </View>

        {/* Card with inputs */}
        <Animated.View
          entering={FadeInUp.duration(700).delay(300).springify()}
          style={styles.card}
        >
          <Text style={styles.cardTitle}>Sign Up</Text>

          {fields.map((field, index) => (
            <View
              key={field.key}
              style={[
                styles.inputWrapper,
                focusedField === field.key && styles.inputFocused,
              ]}
            >
              <Ionicons
                name={field.icon}
                size={hp("2.4%")}
                color={
                  focusedField === field.key ? COLORS.primary : COLORS.textMuted
                }
              />
              <TextInput
                style={styles.input}
                placeholder={field.placeholder}
                keyboardType={field.keyboard || "default"}
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry={field.secure ? !showPassword : false}
                autoCapitalize="none"
                value={register[field.key]}
                onChangeText={(text) =>
                  setRegister({ ...register, [field.key]: text })
                }
                onFocus={() => setFocusedField(field.key)}
                onBlur={() => setFocusedField(null)}
              />
              {field.secure && (
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={hp("2.4%")}
                    color={COLORS.textMuted}
                  />
                </Pressable>
              )}
            </View>
          ))}

          {/* Sign Up button */}
          <TouchableOpacity
            onPress={handleSignup}
            activeOpacity={0.85}
            disabled={isLoading}
            style={styles.btnOuter}
          >
            <LinearGradient
              colors={[COLORS.gradientStart, COLORS.gradientEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.btnGradient}
            >
              {!isLoading ? (
                <Text style={styles.btnText}>Create Account</Text>
              ) : (
                <ActivityIndicator size="small" color={COLORS.white} />
              )}
            </LinearGradient>
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerLabel}>Already have an account?</Text>
            <Link href="/signin" style={styles.footerLink}>
              Sign In
            </Link>
          </View>
        </Animated.View>
      </View>
    </CustomKeyboardView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  gradientTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: hp("35%"),
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  topSection: {
    alignItems: "center",
    paddingBottom: hp("3%"),
  },
  iconCircle: {
    width: hp("8%"),
    height: hp("8%"),
    borderRadius: hp("4%"),
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hp("1%"),
  },
  welcomeTitle: {
    fontSize: hp("3%"),
    fontWeight: "700",
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  welcomeSubtitle: {
    fontSize: hp("1.6%"),
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.white,
    marginHorizontal: wp("5%"),
    borderRadius: RADIUS.lg,
    paddingHorizontal: wp("6%"),
    paddingTop: hp("3%"),
    paddingBottom: hp("3%"),
    ...SHADOWS.lg,
  },
  cardTitle: {
    fontSize: hp("2.6%"),
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: hp("2%"),
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.md,
    paddingHorizontal: wp("4%"),
    height: hp("6.5%"),
    marginBottom: hp("1.5%"),
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  inputFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryGhost,
  },
  input: {
    flex: 1,
    fontSize: hp("1.8%"),
    color: COLORS.textPrimary,
    marginLeft: wp("2.5%"),
  },
  btnOuter: {
    borderRadius: RADIUS.md,
    overflow: "hidden",
    ...SHADOWS.md,
    marginTop: hp("1%"),
    marginBottom: hp("2%"),
  },
  btnGradient: {
    paddingVertical: hp("2%"),
    alignItems: "center",
    borderRadius: RADIUS.md,
  },
  btnText: {
    fontSize: hp("2%"),
    fontWeight: "700",
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  footerLabel: {
    fontSize: hp("1.6%"),
    color: COLORS.textSecondary,
  },
  footerLink: {
    fontSize: hp("1.6%"),
    color: COLORS.primary,
    fontWeight: "700",
  },
});
