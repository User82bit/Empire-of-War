import React from "react";
import { StyleSheet, View } from "react-native";
import { WorldUI } from "../../components/WorldLayout";
import MapaTeste from "../../components/MapaTeste";

export default function LitoniaWorld() {
  return (
    <View style={styles.container}>
      <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        <MapaTeste />
      </View>
      <WorldUI />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
