import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  Timestamp,
} from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import ChatRoomHeader from "../../components/ChatRoomHeader";
import CustomKeyboardView from "../../components/CustomKeyboardView";
import MessageList from "../../components/MessageList";
import { COLORS, RADIUS } from "../../constants/theme";
import { useAuth } from "../../contexts/authContext";
import { db } from "../../firebaseConfig";
import { getRoomId } from "../../utils/common";

const ChatRoom = () => {
  const item = useLocalSearchParams();
  const { user } = useAuth();
  const router = useRouter();
  const [inputMes, setInputMes] = useState("");
  const [message, setMessage] = useState([]);
  const scrollViewRef = useRef();

  useEffect(() => {
    createRoomIfNotExist();
    let roomId = getRoomId(user?.userId, item?.userId);
    const docRef = doc(db, "rooms", roomId);
    const messageRef = collection(docRef, "messages");
    const q = query(messageRef, orderBy("createdAt", "asc"));
    let unsub = onSnapshot(q, (snapshot) => {
      let allMessage = snapshot.docs.map((doc) => {
        return doc.data();
      });
      setMessage([...allMessage]);
    });
    const KeyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      updateScrollView,
    );
    return () => {
      unsub();
      KeyboardDidShowListener.remove();
    };
  }, [user]);

  const createRoomIfNotExist = async () => {
    let roomId = getRoomId(user?.userId, item?.userId);
    await setDoc(doc(db, "rooms", roomId), {
      roomId,
      createdAt: Timestamp.fromDate(new Date()),
    });
  };

  const handleSendMessage = async () => {
    if (inputMes.trim() === "") return;
    try {
      let roomId = getRoomId(user?.userId, item?.userId);
      const docRef = doc(db, "rooms", roomId);
      const messageRef = collection(docRef, "messages");
      setInputMes("");
      const newDoc = await addDoc(messageRef, {
        text: inputMes,
        userId: user?.userId,
        profileUrl: user?.profileUrl,
        senderName: user?.username,
        createdAt: Timestamp.fromDate(new Date()),
      });
      console.log("Message sent with ID: ", newDoc.id);
    } catch (error) {
      Alert.alert("Message", "Failed to send message. Please try again.");
    }
  };

  const updateScrollView = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    updateScrollView();
  }, [message]);

  const hasText = inputMes.trim().length > 0;

  return (
    <CustomKeyboardView type="chat">
      <View style={styles.container}>
        <ChatRoomHeader item={item} router={router} />
        <View style={styles.chatArea}>
          <View style={styles.messageArea}>
            <MessageList
              messages={message}
              currentUser={user}
              scrollViewRef={scrollViewRef}
            />
          </View>
          <View style={styles.inputSection}>
            <View style={styles.inputRow}>
              <TextInput
                value={inputMes}
                onChangeText={setInputMes}
                placeholder="Type a message..."
                placeholderTextColor={COLORS.textMuted}
                style={styles.textInput}
                multiline
              />
              <TouchableOpacity
                onPress={handleSendMessage}
                activeOpacity={0.7}
                style={[styles.sendBtn, hasText && styles.sendBtnActive]}
              >
                <Ionicons
                  name="send"
                  size={hp("2.2%")}
                  color={hasText ? COLORS.white : COLORS.textMuted}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  );
};

export default ChatRoom;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  chatArea: {
    flex: 1,
    backgroundColor: COLORS.chatBg,
  },
  messageArea: {
    flex: 1,
  },
  inputSection: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: hp("2.5%"),
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    minHeight: hp("5.5%"),
  },
  textInput: {
    flex: 1,
    fontSize: hp("1.8%"),
    color: COLORS.textPrimary,
    maxHeight: hp("12%"),
    paddingTop: 8,
    paddingBottom: 8,
  },
  sendBtn: {
    width: hp("4.5%"),
    height: hp("4.5%"),
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.divider,
    marginLeft: 6,
  },
  sendBtnActive: {
    backgroundColor: COLORS.primary,
  },
});
