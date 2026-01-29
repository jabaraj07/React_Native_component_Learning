import {Pressable, StyleSheet, Text, View} from "react-native";
import React from "react";

const PressableComponent = () => {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.press}
        android_disableSound={true}
        android_ripple={{color: "pink", borderless: false}}
        onLongPress={() => alert("clicked")}
        delayLongPress={2000}
        // hitSlop={{top: 50, bottom: 50, right: 50, left: 50}}
        pressRetentionOffset={{top: 50, bottom: 50, right: 50, left: 50}}
        onPress={() => alert("hello")}
      >
        <Text style={styles.text}>Click</Text>
      </Pressable>
    </View>
  );
};

export default PressableComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  press: {
    borderWidth: 1,
    borderColor: "red",
    padding: 10,
    borderRadius: 10,
    backgroundColor: "black",
    paddingHorizontal: 30,
  },
  text: {
    color: "white",
  },
});
