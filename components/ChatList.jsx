import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import ChatItem from "./ChatItem";

const ChatList = ({ users }) => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.userId}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <ChatItem
            item={item}
            border={index !== users.length - 1}
            router={router}
          />
        )}
      />
    </View>
  );
};

export default ChatList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 20,
  },
});
