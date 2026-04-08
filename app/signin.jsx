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

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const Signin = () => {
  const { login } = useAuth();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!user.email || !user.password) {
      Alert.alert("Sign In", "Please fill in all fields");
      return;
    }
    setIsLoading(true);
    const response = await login(user.email, user.password);
    setIsLoading(false);
    if (response.success) {
      Alert.alert("Sign In", "User logged in successfully");
    } else {
      Alert.alert("Sign In", response.error);
    }
  };

  const insets = useSafeAreaInsets();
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

        {/* Top section with icon + welcome text */}
        <View
          style={[styles.topSection, { paddingTop: insets.top + hp("3%") }]}
        >
          <Animated.View entering={FadeInDown.duration(600).springify()}>
            <View style={styles.iconCircle}>
              <Ionicons
                name="chatbubbles"
                size={hp("6%")}
                color={COLORS.white}
              />
            </View>
          </Animated.View>
          <Animated.Text
            entering={FadeInDown.duration(600).delay(100).springify()}
            style={styles.welcomeTitle}
          >
            Welcome Back
          </Animated.Text>
          <Animated.Text
            entering={FadeInDown.duration(600).delay(200).springify()}
            style={styles.welcomeSubtitle}
          >
            Sign in to continue chatting
          </Animated.Text>
        </View>

        {/* Bottom card with inputs */}
        <Animated.View
          entering={FadeInUp.duration(700).delay(300).springify()}
          style={styles.card}
        >
          <Text style={styles.cardTitle}>Sign In</Text>

          {/* Email field */}
          <View
            style={[
              styles.inputWrapper,
              focusedField === "email" && styles.inputFocused,
            ]}
          >
            <Ionicons
              name="mail-outline"
              size={hp("2.4%")}
              color={
                focusedField === "email" ? COLORS.primary : COLORS.textMuted
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Email address"
              keyboardType="email-address"
              placeholderTextColor={COLORS.textMuted}
              autoCapitalize="none"
              value={user.email}
              onChangeText={(text) => setUser({ ...user, email: text })}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Password field */}
          <View
            style={[
              styles.inputWrapper,
              focusedField === "password" && styles.inputFocused,
            ]}
          >
            <Ionicons
              name="lock-closed-outline"
              size={hp("2.4%")}
              color={
                focusedField === "password" ? COLORS.primary : COLORS.textMuted
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              value={user.password}
              onChangeText={(text) => setUser({ ...user, password: text })}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={hp("2.4%")}
                color={COLORS.textMuted}
              />
            </Pressable>
          </View>

          <TouchableOpacity style={styles.forgotRow}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          {/* Sign In button */}
          <TouchableOpacity
            onPress={handleLogin}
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
                <Text style={styles.btnText}>Sign In</Text>
              ) : (
                <ActivityIndicator size="small" color={COLORS.white} />
              )}
            </LinearGradient>
          </TouchableOpacity>

          {/* Footer link */}
          <View style={styles.footer}>
            <Text style={styles.footerLabel}>Don't have an account?</Text>
            <Link href="/signup" style={styles.footerLink}>
              Sign Up
            </Link>
          </View>
        </Animated.View>
      </View>
    </CustomKeyboardView>
  );
};

export default Signin;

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
    height: hp("42%"),
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  topSection: {
    alignItems: "center",
    paddingBottom: hp("4%"),
  },
  iconCircle: {
    width: hp("10%"),
    height: hp("10%"),
    borderRadius: hp("5%"),
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hp("1.5%"),
  },
  welcomeTitle: {
    fontSize: hp("3.2%"),
    fontWeight: "700",
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  welcomeSubtitle: {
    fontSize: hp("1.7%"),
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.white,
    marginHorizontal: wp("5%"),
    borderRadius: RADIUS.lg,
    paddingHorizontal: wp("6%"),
    paddingTop: hp("3.5%"),
    paddingBottom: hp("3%"),
    ...SHADOWS.lg,
  },
  cardTitle: {
    fontSize: hp("2.8%"),
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: hp("2.5%"),
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.md,
    paddingHorizontal: wp("4%"),
    height: hp("6.5%"),
    marginBottom: hp("1.8%"),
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
  forgotRow: {
    alignSelf: "flex-end",
    marginBottom: hp("2.5%"),
  },
  forgotText: {
    fontSize: hp("1.5%"),
    color: COLORS.primary,
    fontWeight: "600",
  },
  btnOuter: {
    borderRadius: RADIUS.md,
    overflow: "hidden",
    ...SHADOWS.md,
    marginBottom: hp("2.5%"),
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
