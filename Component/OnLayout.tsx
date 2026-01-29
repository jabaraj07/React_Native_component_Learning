import {Button, LayoutChangeEvent, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React, {useState} from "react";

interface LayoutType {
  x: number;
  y: number;
  width: number;
  height: number;
}
const OnLayout = () => {
  const [LayoutInfo, setLayoutInfo] = useState<LayoutType | null>(null);

  function handlelayout(event: LayoutChangeEvent) {
    const {x, y, width, height} = event.nativeEvent.layout;
    setLayoutInfo({x, y, width, height});
  }
  return (
    <View style={styles.container}>
      <View style={{borderWidth: 3, borderColor: "green", padding: 10}}>
        <View
          style={{marginRight: 20, marginTop: 25, marginLeft: 20, marginBottom: 20}}
          onLayout={handlelayout}
          pointerEvents={"box-only"}
        >
          <TouchableOpacity
            style={{
              borderColor: "red",
              borderWidth: 3,
              padding: 10,
              // marginTop: 100,
              // marginLeft: 20,
            }}
          >
            <Text>Click</Text>
          </TouchableOpacity>
        </View>
      </View>
      {LayoutInfo && (
        <View>
          <Text>OnLayout</Text>
          <Text>{"Width Value : " + LayoutInfo?.width}</Text>
          <Text>{"Y Value : " + LayoutInfo?.y}</Text>
          <Text>{"Height value : " + LayoutInfo?.height}</Text>
          <Text>{"X value : " + LayoutInfo?.x}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "pink",
    height: "100%",
  },
});

export default OnLayout;
