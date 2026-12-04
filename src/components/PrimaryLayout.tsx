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
    <View pointerEvents="box-none" style={[styles.main, mainStyle]}>
      <View pointerEvents="box-none" style={styles.header}>
        {headerContent}
      </View>
      <View pointerEvents="box-none" style={styles.body}>
        {bodyContent}
      </View>
      <View pointerEvents="box-none" style={[styles.footer, footerStyle]}>
        {footerContent}
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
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
  },
  body: {
    flex: 1,
    flexDirection: "row",
    gap: 2,
    minWidth: 100,
  },
  footer: {
    flex: 0.1,
    alignItems: "center",
    minWidth: 100,
  },
});
