import {useState} from "react";
import {
  View,
  Text,
  Button,
  TouchableOpacity,
  StyleSheet,
  TouchableNativeFeedback,
} from "react-native";

export default function ButtonComponent() {
  const [Color, setColor] = useState<boolean>(false);
  function handlepress() {
    console.log("Hello...");
  }
  return (
    <View style={{alignItems: "center"}}>
      <Text style={{textAlign: "center", margin: 20}}>Button for Test Disabled Function</Text>

      <View style={{width: 300, backgroundColor: "black", padding: 10, borderRadius: 10}}>
        <Button title="click" onPress={handlepress} color="red" />
      </View>

      <View style={styles.touchableContainer}>
        <TouchableOpacity
          style={[styles.touchable, Color && {backgroundColor: "yellow", borderColor: "red"}]}
          onPressIn={() => setColor(true)}
          onPressOut={() => setColor(false)}
          activeOpacity={1}
        >
          <Text style={styles.touchableText}>Click</Text>
        </TouchableOpacity>

        {/* <TouchableOpacity
          style={[styles.touchable, Color && {backgroundColor: "yellow"}]}
          onPressIn={() => setColor(true)}
          onPressOut={() => setColor(false)}
          activeOpacity={1}
        >
          <Text style={styles.touchableText}>Click</Text>
        </TouchableOpacity> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  touchable: {
    borderWidth: 3,
    borderColor: "yellow",
    padding: 10,
    margin: 20,
    borderRadius: 10,
    width: 250,
    // backgroundColor: "pink",
  },
  touchableText: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "bold",
  },
  touchableContainer: {
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    flexDirection: "row",
    // backgroundColor: "blue",
    marginTop: 20,
    padding: 20,
  },
});
