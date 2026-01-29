import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React, {useState} from "react";

const TextComponent = () => {
  return (
    <View style={styles.container}>
      <Text
        style={styles.text}
        onTextLayout={e => {
          console.log(e.nativeEvent.lines);
        }}
        selectable={true}
      >
        TextComponent
      </Text>
      <TouchableOpacity></TouchableOpacity>
    </View>
  );
};

export default TextComponent;

const styles = StyleSheet.create({
  container: {
    height: "100%",
    backgroundColor: "pink",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
    // backgroundColor: "yellow",
    padding: 20,
    borderRadius: 15,
    borderColor: "red",
    borderWidth: 2,
    borderStyle: "dashed",
    textDecorationLine: "underline",
    textDecorationColor: "green",
    textTransform: "uppercase",
  },
});
