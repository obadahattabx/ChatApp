import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { Menu, MenuOptions, MenuTrigger } from "react-native-popup-menu";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, RADIUS, SHADOWS } from "../constants/theme";
import { useAuth } from "../contexts/authContext";
import { blurhash } from "../utils/common";
import MenuItems from "./CustomMenuItems";

const HomeHeader = () => {
  const { user, logout } = useAuth();
  const inset = useSafeAreaInsets();

  const handleprofile = () => {
    console.log("Profile clicked", user?.profileUrl);
  };
  const handlelogout = async () => {
    logout();
  };

  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.header, { paddingTop: inset.top + hp("1%") }]}
    >
      <View style={styles.row}>
        <View>
          {/* <Text style={styles.greeting}>Hello,</Text> */}
          <Text style={styles.title}>Chats</Text>
        </View>

        <Menu>
          <MenuTrigger>
            <View style={styles.avatarRing}>
              <Image
                style={styles.avatar}
                source={user?.profileUrl}
                placeholder={blurhash}
                contentFit="center"
                transition={500}
              />
            </View>
          </MenuTrigger>

          <MenuOptions
            customStyles={{
              optionsContainer: {
                borderRadius: RADIUS.md,
                marginTop: 40,
                marginLeft: -30,
                backgroundColor: COLORS.white,
                ...SHADOWS.lg,
                width: 190,
                paddingVertical: 6,
              },
            }}
          >
            <MenuItems
              text={user?.username}
              action={handleprofile}
              value={null}
              icon={
                <Ionicons
                  name="person-outline"
                  size={hp("2.2%")}
                  color={COLORS.primary}
                />
              }
            />
            <Divider />
            <MenuItems
              text="Logout"
              action={handlelogout}
              value={null}
              icon={
                <Ionicons
                  name="log-out-outline"
                  size={hp("2.2%")}
                  color={COLORS.danger}
                />
              }
            />
          </MenuOptions>
        </Menu>
      </View>
    </LinearGradient>
  );
};

export default HomeHeader;

const Divider = () => <View style={styles.divider} />;

const styles = StyleSheet.create({
  header: {
    paddingBottom: hp("2%"),
    paddingHorizontal: wp("5%"),
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: hp("1.6%"),
    color: "rgba(255,255,255,0.75)",
    fontWeight: "500",
  },
  title: {
    fontSize: hp("3.2%"),
    fontWeight: "700",
    color: COLORS.white,
    letterSpacing: 0.3,
  },
  avatarRing: {
    padding: 2,
    borderRadius: RADIUS.full,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.5)",
  },
  avatar: {
    height: hp("4.5%"),
    aspectRatio: 1,
    borderRadius: RADIUS.full,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
    marginVertical: 4,
  },
});
