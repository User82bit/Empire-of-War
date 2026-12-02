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
    <View style={[styles.main, mainStyle]}>
      <View style={[styles.header]}>{headerContent}</View>
      <View style={[styles.body]}>{bodyContent}</View>
      <View style={[styles.footer]}>
        {footerContent}
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    backgroundColor: "#fff",
    flexDirection: "column",
    flex: 1,
    width: "100dvw",
    height: "100dvh",
  },
  header: {
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
    justifyContent: "space-between",
    width: "100dvw",
    height: "10dvh",
    backgroundColor: "#dad7d21c",
  },
  body: {
    flexDirection: "row",
    width: "100dvw",
    height: "80dvh",
    gap: 2,
  },
  footer: {
    width: "100dvw",
    height: "10dvh",
    backgroundColor: "#dad7d21c",
    alignItems: "center",
  },
});
