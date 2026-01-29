import {ScrollView, StyleSheet, Text, TextInput, View} from "react-native";
import React from "react";

const ScrollViewComponent = () => {
  return (
    <ScrollView contentContainerStyle={{flex: 1, backgroundColor: "pink"}}>
      <View style={styles.container}>
        <View style={styles.formContainer}>
          <View style={{marginBottom: 10}}>
            <Text>Name : </Text>
            <TextInput placeholder="Enter" style={styles.input} />
          </View>

          <View style={{marginBottom: 10}}>
            <Text>Name : </Text>
            <TextInput placeholder="Enter" style={styles.input} />
          </View>

          <View>
            <Text>Name : </Text>
            <TextInput placeholder="Enter" style={styles.input} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default ScrollViewComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
  },
  input: {
    borderWidth: 2,
    borderColor: "black",
    padding: 5,
    borderRadius: 8,
    width: 200,
  },
  formContainer: {
    borderWidth: 3,
    borderColor: "red",
    padding: 50,
    borderRadius: 10,
  },
});
