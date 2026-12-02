import React from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

interface PrimaryLayoutProps {
  mainStyle?: StyleProp<ViewStyle>;
  headerContent: React.ReactNode;
  bodyContent: React.ReactNode;
  footerContent: React.ReactNode;
}

export default function PrimaryLayout({
  mainStyle,
  headerContent,
  bodyContent,
  footerContent,
}: PrimaryLayoutProps) {
  return (
    <View style={(styles.container, styles.main, mainStyle)}>
      <View style={(styles.container, styles.header)}>{headerContent}</View>
      <View style={(styles.container, styles.body)}>{bodyContent}</View>
      <View style={(styles.container, styles.footer)}>
        {footerContent}
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  main: {
    flexDirection: "column",
    flex: 1,
    width: "100vw",
    height: "100vh",
  },
  header: {
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
    justifyContent: "space-between",
    width: "100vw",
    height: "10vh",
    backgroundColor: "#dad7d21c",
  },
  body: {
    flexDirection: "row",
    width: "100vw",
    height: "80vh",
    gap: 2,
  },
  footer: {
    width: "100vw",
    height: "10vh",
    backgroundColor: "#dad7d21c",
    alignItems: "center",
  },
});
