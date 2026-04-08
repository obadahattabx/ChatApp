import { StyleSheet, Text, View } from "react-native";
import { MenuOption } from "react-native-popup-menu";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { COLORS } from "../constants/theme";

const MenuItems = ({ action, value, text, icon }) => {
  return (
    <MenuOption onSelect={() => action(value)}>
      <View style={styles.row}>
        <Text style={styles.text}>{text}</Text>
        {icon}
      </View>
    </MenuOption>
  );
};

export default MenuItems;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  text: {
    fontSize: hp("1.7%"),
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
});
