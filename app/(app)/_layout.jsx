import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import HomeHeader from "../../components/HomeHeader";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen
        name="home"
        options={{ header: () => <HomeHeader />, headerTitle: "Chat" }}
      />
      <StatusBar barStyle="dark-content" />
    </Stack>
  );
}
