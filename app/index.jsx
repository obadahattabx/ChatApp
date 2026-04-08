import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { COLORS } from "../constants/theme";

const StartPage = () => {
  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View entering={FadeIn.duration(800)} style={styles.content}>
        <View style={styles.iconCircle}>
          <Ionicons name="chatbubbles" size={hp("7%")} color={COLORS.white} />
        </View>
        <Animated.Text
          entering={FadeIn.duration(800).delay(300)}
          style={styles.title}
        >
          ChattApp
        </Animated.Text>
      </Animated.View>
    </LinearGradient>
  );
};

export default StartPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
  },
  iconCircle: {
    width: hp("12%"),
    height: hp("12%"),
    borderRadius: hp("6%"),
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hp("2%"),
  },
  title: {
    fontSize: hp("3.5%"),
    fontWeight: "800",
    color: COLORS.white,
    letterSpacing: 1,
  },
});
