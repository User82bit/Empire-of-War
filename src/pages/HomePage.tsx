import React from "react";
import { StyleSheet, Text, View, Pressable, Alert } from "react-native";
import { router } from "expo-router";
import * as FaIcons from "react-icons/fa";

export default function HomePage() {
  const [isSettings, setIsSettings] = React.useState(false);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => setIsSettings(!isSettings)}
        style={(styles.button, styles.row)}
      >
        <FaIcons.FaCog size={20} color="#464646" />
        <Text>Settings</Text>
      </Pressable>
      <Text>Home Page</Text>
      <View>
        <Pressable
          onPress={() => router.replace("/chapter1")}
          style={styles.button}
        >
          <Text>Go to Chapter 1</Text>
        </Pressable>
        <Pressable
            onPress={() =>
                Alert.alert("Modo de gameplay livre ainda não lançada")
            }
            style={[styles.button, styles.buttonDisabled]}>
          <Text style={styles.textDisabled}>Go to Free Mode</Text>
        </Pressable>
      </View>
      {isSettings && (
        <View style={styles.settings}>
            <Pressable onPress={() => setIsSettings(false)} style={[styles.button, {position: "absolute", top: 10, right: 10}]}>
                <Text>X</Text>
            </Pressable>
            <Text>Settings Menu</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  column: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  button: {
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#e0e0e0",
    opacity: 0.6,
  },
  textDisabled: {
    color: "#888",
  },
  settings: {
    position: "absolute",
    backgroundColor: "#949494",
    width: "80dvw",
    height: "80dvh",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#818181",
  },
});
