import { Slot, Stack } from "expo-router";
import "../global.css";
import { View } from "react-native";
import { AuthContextProvider } from "../contexts/authContext";
import UserProtected from "../auth/UserProtected";
import { MenuProvider } from "react-native-popup-menu";
const RootLayout = () => {
  return (
    <MenuProvider>
      <AuthContextProvider>
        <UserProtected>
          <Slot />
        </UserProtected>
      </AuthContextProvider>
    </MenuProvider>
  );
};

export default RootLayout;
