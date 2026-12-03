import React from "react";
import { StyleSheet, Text, View, Pressable, Image } from "react-native";
import PrimaryLayout from "../components/PrimaryLayout";
import LoadingScreen from "../components/LoadingScreen";
import { router } from "expo-router";

function initContinent(continent: number) {
  switch (continent) {
    case 0:
      router.replace("/litonia");
      break;
  }
}

export default function Chapter1Page() {
  const [isReady, setIsReady] = React.useState(false);

  return (
    <View style={styles.container} onLayout={() => setIsReady(true)}>
      <PrimaryLayout
        headerContent={
          <>
            <Text style={styles.title}>Chapter 1</Text>
          </>
        }
        bodyContent={
          <>
            <View style={styles.mapContinent}>
              <Image
                source={require("../../assets/EoWMap.png")}
                style={{
                  width: 350,
                  height: 350,
                }}
              />
            </View>
            <View>
              <Pressable
                onPress={() => initContinent(0)}
                style={styles.mapButton}
              >
                <Image
                  source={require("../../assets/PlaceIcon.png")}
                  style={{ width: 50, height: 50 }}
                />
                <Text>Escolher Litonia</Text>
              </Pressable>
            </View>
          </>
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
  mapContinent: {
    flex: 1,
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: "center",
    alignItems: "center",
  },
});
