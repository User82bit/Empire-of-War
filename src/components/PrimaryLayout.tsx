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
  footerStyle?: StyleProp<ViewStyle>;
  headerContent: React.ReactNode;
  bodyContent: React.ReactNode;
  footerContent: React.ReactNode;
}

export default function PrimaryLayout({
  mainStyle,
  footerStyle,
  headerContent,
  bodyContent,
  footerContent,
}: PrimaryLayoutProps) {
  return (
    <View style={[styles.main, mainStyle]}>
      <View style={[styles.header]}>{headerContent}</View>
      <View style={[styles.body]}>{bodyContent}</View>
      <View style={[styles.footer, footerStyle]}>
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
  },
  header: {
    flex: 0.11,
    minWidth: 100,
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#dad7d21c",
  },
  body: {
    flex: 1,
    flexDirection: "row",
    gap: 2,
    minWidth: 100,
  },
  footer: {
    flex: 0.1,
    backgroundColor: "#dad7d21c",
    alignItems: "center",
    minWidth: 100,
  },
});
