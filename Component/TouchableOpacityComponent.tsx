import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, {useEffect, useState} from "react";

interface LayoutInfo {
  x: number;
  y: number;
  width: number;
  height: number;
}
const TouchableOpacityComponent = () => {
  const [layout, setlayout] = useState<LayoutInfo | null>(null);

  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback
        onLayout={(event: LayoutChangeEvent) => {
          const {x, y, width, height} = event.nativeEvent.layout;
          setlayout({x, y, width, height});
          console.log(x + " " + y + " " + width + " " + height);
        }}
      >
        <View
          style={{
            // backgroundColor: "red",
            padding: 30,
            position: "absolute",
            top: 100,
            left: 0,
            width: "100%",
          }}
        >
          <TouchableOpacity
            style={styles.Button}
            activeOpacity={0.5}
            onPressIn={() => alert("clicked....")}
          >
            <Text style={styles.ButtonText}>Click</Text>
          </TouchableOpacity>

          <Pressable
            style={styles.press}
            onPress={() => console.log("Hello World")}
            // disabled={true}
          >
            <Text>Hello</Text>
          </Pressable>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default TouchableOpacityComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "pink",
    position: "relative",

    // height: "100%",
  },
  ButtonText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  Button: {
    borderWidth: 2,
    // borderColor: "black",
    padding: 10,
    borderRadius: 10,
    outlineColor: "blue",
  },
  press: {
    borderWidth: 2,
    borderColor: "red",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
});
