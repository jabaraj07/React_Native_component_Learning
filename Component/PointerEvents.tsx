import {Button, Pressable, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React, {useState} from "react";

const PointerEvents = () => {
  type LayoutType = {
    x: Number;
    y: Number;
    width: Number;
    height: Number;
  };
  const [pointer, setpointer] = useState<"box-only" | "box-none">("box-only");
  const [layoutInfo, setlayoutInfo] = useState<LayoutType | null>(null);
  return (
    <View style={styles.MainContainer}>
      <Text
        onLayout={event => {
          const {x, y, width, height} = event.nativeEvent.layout;
          setlayoutInfo({x, y, width, height});
          console.log(x + " " + y + " " + width + " " + height);
        }}
        numberOfLines={3}
        // onPress={() => {
        //   alert(
        //     layoutInfo?.x +
        //       " " +
        //       layoutInfo?.y +
        //       " " +
        //       layoutInfo?.width +
        //       " " +
        //       layoutInfo?.height,
        //   );
        // }}
        onTextLayout={e => {
          // e.nativeEvent.lines.forEach((line, index) => {
          //   console.log(line);
          // });
          console.log(e.nativeEvent.lines);

          console.log("No.of Lines Available " + " " + e.nativeEvent.lines.length);
        }}
        selectable={true}
        style={styles.pointerStatus}
      >
        PointerEvents : {pointer}
      </Text>

      <View style={styles.pressablecomponent}>
        {/* <Pressable style={styles.pressablecomponent}> */}
        <View
          style={styles.parentBox}
          pointerEvents={pointer}
          onStartShouldSetResponder={() => {
            alert("Outer View Clicked");
            return true;
          }}
        >
          <TouchableOpacity
            style={{borderWidth: 3, borderColor: "black", padding: 5}}
            onPress={() => alert("button clicked")}
          >
            <Text>Click</Text>
          </TouchableOpacity>
        </View>
        {/* </Pressable> */}
      </View>

      <View style={styles.ButtonContainer}>
        <TouchableOpacity
          style={[pointer == "box-only" && styles.setbackground, styles.button]}
          onPress={() => setpointer("box-only")}
        >
          <Text style={[styles.buttonText]}>Box-only</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[pointer == "box-none" && styles.setbackground, styles.button]}
          onPress={() => setpointer("box-none")}
        >
          <Text style={styles.buttonText}>Box-none</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PointerEvents;

const styles = StyleSheet.create({
  MainContainer: {
    // flex: 1,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  ButtonContainer: {
    flexDirection: "row",
  },
  button: {
    borderWidth: 3,
    borderColor: "black",
    padding: 10,
    marginRight: 10,
    borderRadius: 8,
    marginTop: 10,
    width: 150,
  },
  buttonText: {
    textAlign: "center",
  },
  pointerStatus: {
    fontWeight: "bold",
    fontSize: 25,
    // position: "absolute",
    // top: 0,
    // left: 0,
  },
  setbackground: {
    backgroundColor: "pink",
  },
  parentBox: {
    backgroundColor: "red",
    borderColor: "red",
    padding: 50,
    width: "100%",
    marginTop: 20,
    marginBottom: 20,
  },
  pressablecomponent: {
    padding: 50,
    backgroundColor: "blue",
  },
});
