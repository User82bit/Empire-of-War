import React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import PrimaryLayout from "../components/PrimaryLayout";
import LoadingScreen from "../components/LoadingScreen";
import { router } from "expo-router";
import * as FaIcons from 'react-icons/fa'

function initContinent(continent: number) {
  switch (continent) {
    case 0:
      router.push("/litonia");
      break;
  }
}

export default function HomePage() {
  const [isReady, setIsReady] = React.useState(false);
  const [isSettings, setIsSettings] = React.useState(false);

  return (
    <View style={styles.container} onLayout={() => setIsReady(true)}>
      <PrimaryLayout
        headerContent={
          <>
            <Text style={styles.title}>Home</Text>
            <Pressable onPress={() => setIsSettings(!isSettings)} style={(styles.mapButton, styles.row)}>
              <FaIcons.FaCog size={20} color="#464646" />
              <Text>Settings</Text>
            </Pressable>
          </>
        }
        bodyContent={
          <View>
            <Pressable onPress={() => initContinent(0)} style={styles.mapButton}>
              <Text>Escolher Lironia</Text>
            </Pressable>
          </View>
        }
        footerContent={<Text>Footer</Text>}
      />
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
