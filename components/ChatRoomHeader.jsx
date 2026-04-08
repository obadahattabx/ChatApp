import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Stack } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { COLORS, RADIUS } from "../constants/theme";
import { blurhash } from "../utils/common";

const ChatRoomHeader = ({ item, router }) => {
  return (
    <Stack.Screen
      options={{
        title: "",
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: COLORS.white,
        },
        headerLeft: () => (
          <View style={styles.leftRow}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backBtn}
              activeOpacity={0.7}
            >
              <Ionicons
                name="chevron-back"
                size={hp("2.8%")}
                color={COLORS.textPrimary}
              />
            </TouchableOpacity>
            <Image
              source={item?.profileUrl}
              placeholder={blurhash}
              style={styles.avatar}
              contentFit="cover"
              transition={300}
            />
            <View style={styles.nameCol}>
              <Text style={styles.username} numberOfLines={1}>
                {item?.username}
              </Text>
              <Text style={styles.status}>Online</Text>
            </View>
          </View>
        ),
        headerRight: () => (
          <View style={styles.rightRow}>
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.6}>
              <Ionicons
                name="call-outline"
                size={hp("2.3%")}
                color={COLORS.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.6}>
              <Ionicons
                name="videocam-outline"
                size={hp("2.5%")}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>
        ),
      }}
    />
  );
};

export default ChatRoomHeader;

const styles = StyleSheet.create({
  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backBtn: {
    padding: 4,
  },
  avatar: {
    height: hp("4.2%"),
    width: hp("4.2%"),
    borderRadius: RADIUS.full,
  },
  nameCol: {
    justifyContent: "center",
  },
  username: {
    fontSize: hp("1.9%"),
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  status: {
    fontSize: hp("1.3%"),
    color: "#22C55E",
    fontWeight: "500",
  },
  rightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconBtn: {
    width: hp("4%"),
    height: hp("4%"),
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryGhost,
    alignItems: "center",
    justifyContent: "center",
  },
});
