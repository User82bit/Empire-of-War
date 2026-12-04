import React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import PrimaryLayout from "../components/PrimaryLayout";
import LoadingScreen from "../components/LoadingScreen";
import Menu from "../components/Menu";
import { SymbolView } from "expo-symbols";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";

export function WorldUI() {
  const [isReady, setIsReady] = React.useState(false);
  const [isMenu, setIsMenu] = React.useState(false);
  const [isOpenFooterBar, setIsOpenFooterBar] = React.useState(false);

  return (
    <View
      pointerEvents="box-none"
      style={stylesUI.container}
      onLayout={() => setIsReady(true)}
    >
      <PrimaryLayout
        mainStyle={{ backgroundColor: "transparent" }}
        headerContent={
          <>
            <Pressable
              onPress={() => setIsMenu(!isMenu)}
              style={({ pressed }) => [
                stylesUI.buttonExtra,
                { right: 20, top: 5 },
                { opacity: pressed ? 0.6 : 1 },
              ]}
            >
              <SymbolView
                style={{ left: 2, top: 2 }}
                name={{
                  android: "menu",
                  web: "menu",
                }}
                tintColor="#464646"
                size={20}
              />
            </Pressable>
          </>
        }
        bodyContent={<View pointerEvents="none" />}
        footerContent={
          <>
            <Pressable
              onPress={() => setIsOpenFooterBar(!isOpenFooterBar)}
              style={({ pressed }) => [
                stylesUI.buttonExtra,
                { left: 15, bottom: 5, zIndex: 1 },
                { opacity: pressed ? 0.6 : 1 },
              ]}
            >
              <Text>Construcões</Text>
            </Pressable>
            {isOpenFooterBar && (
              <View style={[stylesUI.row, stylesUI.footerBar]}>
                <Text>Exemplo</Text>
              </View>
            )}
          </>
        }
        footerStyle={{ flex: 0.4 }}
      />
      {isMenu && (
        <View style={stylesUI.Overlay}>
          <Animated.View
            entering={SlideInDown.duration(200)}
            exiting={SlideOutDown.duration(200)}
          >
            <Menu />
          </Animated.View>
        </View>
      )}
      {!isReady && (
        <View style={stylesUI.loadingOverlay}>
          <LoadingScreen />
        </View>
      )}
    </View>
  );
}

const stylesUI = StyleSheet.create({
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
  buttonExtra: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    textAlign: "center",
    position: "absolute",
  },
  footerBar: {
    backgroundColor: "#eebd52",
    minHeight: 100,
    minWidth: "100%",
    borderWidth: 10,
    borderColor: "#ce9e36",
  },
});
