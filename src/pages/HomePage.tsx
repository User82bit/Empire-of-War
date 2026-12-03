import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
  useWindowDimensions,
} from "react-native";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

export default function HomePage() {
  const { width, height } = useWindowDimensions();
  const [isSettings, setIsSettings] = React.useState(false);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => setIsSettings(!isSettings)}
        style={({ pressed }) => [
          styles.buttonExtra,
          styles.row,
          {
            bottom: 10,
            right: 20,
            zIndex: 1,
          },
          { opacity: pressed ? 0.6 : 1 },
        ]}
      >
        <SymbolView
          style={{ left: 2, top: 2 }}
          name={{ android: "settings", web: "settings" }}
          tintColor="#464646"
          size={20}
        />
        <Text>Settings</Text>
      </Pressable>
      <Pressable
        // onPress={() => setIsSettings(!isSettings)}
        style={({ pressed }) => [
          styles.buttonExtra,
          styles.row,
          {
            bottom: 10,
            right: 140,
          },
          { opacity: pressed ? 0.6 : 1 },
        ]}
      >
        <SymbolView
          style={{ left: 2, top: 2 }}
          name={{ android: "translate", web: "translate" }}
          tintColor="#464646"
          size={20}
        />
        <Text>Language</Text>
      </Pressable>
      <Text>Empire of War</Text>
      <View>
        <Pressable
          onPress={() => router.replace("/chapter1")}
          style={({ pressed }) => [
            styles.buttonPrimary,
            { opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <Text>Go to Chapter 1</Text>
        </Pressable>
        <Pressable
          onPress={() =>
            Alert.alert("Modo de gameplay livre ainda não lançada")
          }
          style={({ pressed }) => [
            styles.buttonPrimary,
            styles.buttonDisabled,
            { opacity: pressed ? 0.4 : 0.6 },
          ]}
        >
          <Text style={styles.textDisabled}>Go to Free Mode</Text>
        </Pressable>
      </View>
      {isSettings && (
        <Animated.View entering={FadeIn} exiting={FadeOut}>
          <View
            style={[
              styles.settings,
              {
                width: width * 0.9,
                height: height * 0.8,
                top: -height * 0.55,
                left: -width * 0.45,
              },
            ]}
          >
            <Text>Settings Menu</Text>
          </View>
        </Animated.View>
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
  buttonPrimary: {
    backgroundColor: "#ccc",
    padding: 10,
    borderTopEndRadius: 12,
    borderBottomStartRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  buttonExtra: {
    position: "absolute",
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 12,
    marginTop: 20,
    minWidth: 110,
    alignItems: "center",
    justifyContent: "center",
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
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#818181",
  },
});
