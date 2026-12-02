import React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import PrimaryLayout from "../components/PrimaryLayout";
import LoadingScreen from "../components/LoadingScreen";
import Menu from "../components/Menu";

export default function LitoniaWorld() {
    const [isReady, setIsReady] = React.useState(false);
    const [isMenu, setIsMenu] = React.useState(false);

  return (
    <View style={styles.container} onLayout={() => setIsReady(true)}>
      <PrimaryLayout
        headerContent={
            <>
            <Text style={styles.title}>Litonia</Text>
            <Pressable onPress={() => setIsMenu(!isMenu)} style={styles.mapButton}>
                <Text>Menu</Text>
            </Pressable>
            </>
        }
        bodyContent={<Text>Welcome to Litonia!</Text>}
        footerContent={<Text>Footer</Text>}
      />
      {isMenu && (
        <View style={styles.Overlay}>
          <Menu />
        </View>
      )}
      {!isReady && (
        <View style={styles.loadingOverlay}>
          <LoadingScreen />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  Overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  mapButton: {
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
    alignItems: "center",
  },
});
