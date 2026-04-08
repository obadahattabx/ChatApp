import { Ionicons } from "@expo/vector-icons";
import { getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import ChatList from "../../components/ChatList";
import { COLORS } from "../../constants/theme";
import { useAuth } from "../../contexts/authContext";
import { userRef } from "../../firebaseConfig";

const Home = () => {
  const { logout, user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.userId) {
      getUsers();
    }
  }, [user?.userId]);

  const getUsers = async () => {
    const q = query(userRef, where("userId", "!=", user?.userId));
    const querySnapshot = await getDocs(q);
    let data = [];
    querySnapshot.forEach((doc) => {
      data.push(doc.data());
    });
    setUsers(data);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      {loading ? (
        <View style={styles.emptyState}>
          <Animated.View
            entering={FadeIn.duration(500)}
            style={styles.loaderDots}
          >
            {[0, 1, 2].map((i) => (
              <View key={i} style={[styles.dot, { opacity: 0.3 + i * 0.3 }]} />
            ))}
          </Animated.View>
          <Text style={styles.emptyText}>Loading conversations...</Text>
        </View>
      ) : users.length > 0 ? (
        <ChatList users={users} />
      ) : (
        <View style={styles.emptyState}>
          <Animated.View entering={FadeIn.duration(600)}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={hp("8%")}
              color={COLORS.border}
            />
          </Animated.View>
          <Text style={styles.emptyTitle}>No conversations yet</Text>
          <Text style={styles.emptyText}>
            When users join, they'll appear here
          </Text>
        </View>
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: hp("10%"),
  },
  loaderDots: {
    flexDirection: "row",
    gap: 6,
    marginBottom: hp("1.5%"),
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  emptyTitle: {
    fontSize: hp("2.2%"),
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginTop: hp("1.5%"),
  },
  emptyText: {
    fontSize: hp("1.6%"),
    color: COLORS.textMuted,
    marginTop: 4,
  },
});
