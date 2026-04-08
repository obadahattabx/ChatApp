import { StyleSheet, Text, View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { COLORS, RADIUS } from "../constants/theme";

const MessageItem = ({ message, currentUser }) => {
  const isOwn = message?.userId === currentUser?.userId;

  const formatTime = () => {
    if (!message?.createdAt?.toDate) return "";
    return message.createdAt.toDate().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <View
      style={[styles.wrapper, isOwn ? styles.wrapperOwn : styles.wrapperOther]}
    >
      <View
        style={[styles.bubble, isOwn ? styles.bubbleOwn : styles.bubbleOther]}
      >
        <Text style={[styles.text, isOwn ? styles.textOwn : styles.textOther]}>
          {message?.text}
        </Text>
        <Text style={[styles.time, isOwn ? styles.timeOwn : styles.timeOther]}>
          {formatTime()}
        </Text>
      </View>
    </View>
  );
};

export default MessageItem;

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 14,
    marginVertical: 3,
  },
  wrapperOwn: {
    alignItems: "flex-end",
  },
  wrapperOther: {
    alignItems: "flex-start",
  },
  bubble: {
    maxWidth: "78%",
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 6,
  },
  bubbleOwn: {
    backgroundColor: COLORS.bubbleSent,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    borderBottomLeftRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.xs,
  },
  bubbleOther: {
    backgroundColor: COLORS.bubbleReceived,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.lg,
    borderBottomLeftRadius: RADIUS.xs,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  text: {
    fontSize: hp("1.85%"),
    lineHeight: hp("2.6%"),
  },
  textOwn: {
    color: COLORS.bubbleSentText,
  },
  textOther: {
    color: COLORS.bubbleReceivedText,
  },
  time: {
    fontSize: hp("1.3%"),
    marginTop: 4,
    alignSelf: "flex-end",
  },
  timeOwn: {
    color: COLORS.bubbleTimeSent,
  },
  timeOther: {
    color: COLORS.bubbleTimeReceived,
  },
});
