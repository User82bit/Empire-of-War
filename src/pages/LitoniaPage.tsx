import React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { WorldUI } from "../components/WorldLayout";

export default function LitoniaWorld() {
  return (
    <View style={styles.container}>
      <WorldUI />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
