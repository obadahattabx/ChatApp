import { Image } from "expo-image";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { COLORS, RADIUS } from "../constants/theme";
import { useAuth } from "../contexts/authContext";
import { db } from "../firebaseConfig";
import { blurhash, getRoomId } from "../utils/common";

const ChatItem = ({ item, border, router }) => {
  const { user } = useAuth();
  const openChatRoom = () => {
    router.push({ pathname: "/chatRoom", params: item });
  };

  const [lastMessage, setLastMessage] = useState(undefined);
  useEffect(() => {
    let roomId = getRoomId(user?.userId, item?.userId);
    const docRef = doc(db, "rooms", roomId);
    const messageRef = collection(docRef, "messages");
    const q = query(messageRef, orderBy("createdAt", "desc"));
    let unsub = onSnapshot(q, (snapshot) => {
      let allMessage = snapshot.docs.map((doc) => {
        return doc.data();
      });
      setLastMessage(allMessage[0] ? allMessage[0] : null);
    });
    return unsub;
  }, []);

  const renderLastMessage = () => {
    if (typeof lastMessage == "undefined") {
      return "loading...";
    }
    if (lastMessage) {
      if (user?.userId === lastMessage?.userId) {
        if (lastMessage?.text?.length > 30) {
          return "You: " + lastMessage?.text.substring(0, 30) + "...";
        }
        return "You: " + lastMessage?.text;
      }
      if (lastMessage?.text?.length > 30) {
        return lastMessage?.text.substring(0, 30) + "...";
      }
      return lastMessage?.text;
    } else {
      return "Say hi! 👋";
    }
  };

  const renderTime = () => {
    if (lastMessage?.createdAt) {
      return lastMessage?.createdAt?.toDate().toLocaleDateString([], {
        month: "short",
        day: "2-digit",
      });
    } else {
      return "";
    }
  };

  return (
    <TouchableOpacity
      onPress={openChatRoom}
      activeOpacity={0.7}
      style={[styles.row, border && styles.border]}
    >
      <View style={styles.avatarWrapper}>
        <Image
          source={item?.profileUrl}
          style={styles.avatar}
          placeholder={blurhash}
          transition={500}
          contentFit="cover"
        />
        <View style={styles.onlineDot} />
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.username} numberOfLines={1}>
            {item?.username}
          </Text>
          <Text style={styles.time}>{renderTime()}</Text>
        </View>
        <Text style={styles.preview} numberOfLines={1}>
          {renderLastMessage()}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ChatItem;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: COLORS.white,
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    height: hp("6.5%"),
    width: hp("6.5%"),
    borderRadius: RADIUS.full,
  },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  content: {
    flex: 1,
    marginLeft: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  username: {
    fontSize: hp("1.9%"),
    fontWeight: "600",
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  time: {
    fontSize: hp("1.4%"),
    color: COLORS.textMuted,
    fontWeight: "500",
  },
  preview: {
    fontSize: hp("1.6%"),
    color: COLORS.textSecondary,
    lineHeight: hp("2.2%"),
  },
});
