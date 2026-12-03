import {
  StyleSheet,
  View,
  Text,
  Pressable,
  useWindowDimensions,
} from "react-native";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

export default function Menu() {
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.conteiner, { width: width * 0.9 }]}>
      <Text>Menu</Text>
      <Pressable
        onPress={() => router.replace("/home")}
        style={[styles.button]}
      >
        <SymbolView
          style={{ left: 1, top: 1 }}
          name={{ android: "home", web: "home" }}
          tintColor="#464646"
          size={20}
        />
        <Text>Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  conteiner: {
    flex: 1,
    position: "static",
    flexDirection: "column",
    backgroundColor: "#383838ef",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    backgroundColor: "#ccccccd7",
    borderColor: "#464646",
    padding: 10,
    borderRadius: 12,
  },
});
