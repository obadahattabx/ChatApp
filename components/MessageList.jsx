import { ScrollView, StyleSheet } from "react-native";
import MessageItem from "./MessageItem";

const MessageList = ({ messages, currentUser, scrollViewRef }) => {
  return (
    <ScrollView
      ref={scrollViewRef}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {messages.map((message, index) => (
        <MessageItem key={index} message={message} currentUser={currentUser} />
      ))}
    </ScrollView>
  );
};

export default MessageList;

const styles = StyleSheet.create({
  content: {
    paddingTop: 12,
    paddingBottom: 6,
  },
});
