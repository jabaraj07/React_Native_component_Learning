import {StyleSheet, Text, View} from "react-native";
import React from "react";

const ViewStyleComponent = () => {
  return (
    <View style={styles.container}>
      <View style={[styles.box, {borderStyle: "solid"}]} />
      <View style={[styles.box, {borderStyle: "dashed"}]} />
      <View style={[styles.box, {borderStyle: "dotted"}]} />
    </View>
  );
};

export default ViewStyleComponent;

const styles = StyleSheet.create({
  container: {
    height: "100%",
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 40,
  },
  box: {
    width: 150,
    height: 100,
    borderWidth: 2,
    borderColor: "blue",
    backgroundColor: "#e0f7fa",
    // borderStartColor: "red",
    elevation: 10, //shadow in Android
    borderTopEndRadius: 20,
    borderStartStartRadius: 200, //Not Working
  },
});
