import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, {useState} from "react";

import {Dimensions} from "react-native";
const screenWidth = Dimensions.get("window").width;

const TextInputComponent = () => {
  const [user, setuser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleForm = (field: any, value: any) => {
    setuser(pre => ({
      ...pre,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (user.name != "" && user.email != "" && user.password != "") {
      console.log(user.name + " " + user.email + " " + user.password);
    } else {
      alert("Enter All Field...");
    }
    setuser({
      name: "",
      email: "",
      password: "",
    });
  };
  return (
    <View style={styles.FullContainer}>
      <ScrollView
        style={{width: "100%"}}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.FormContainer}>
          <Text style={styles.label}>Name </Text>
          <TextInput
            placeholder="Enter Name"
            style={styles.input}
            autoCapitalize="characters"
            value={user.name}
            onChangeText={e => handleForm("name", e)}
            placeholderTextColor={"red"}
            autoFocus={true}
            cursorColor={"blue"}
            contextMenuHidden={true}
            // disableFullscreenUI={true}
          />

          <Text style={styles.label}>Email </Text>
          <TextInput
            placeholder="Enter Email"
            style={styles.input}
            autoComplete="email"
            keyboardType="email-address"
            value={user.email}
            onChangeText={e => handleForm("email", e)}
            // disableFullscreenUI={true}
          />

          <Text style={styles.label}>Password </Text>
          <TextInput
            placeholder="Enter Password"
            style={styles.input}
            secureTextEntry
            value={user.password}
            onChangeText={e => handleForm("password", e)}
            maxLength={4}
            keyboardType="numeric"
            inputMode="numeric"
            // disableFullscreenUI={true}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} activeOpacity={0.5} onPress={handleSubmit}>
              <Text style={{textAlign: "center", fontWeight: "bold"}}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default TextInputComponent;

const styles = StyleSheet.create({
  FullContainer: {
    // justifyContent: "center",
    alignItems: "center",
    height: "100%",
    flex: 1,
    // width: "100%",
  },
  input: {
    borderWidth: 3,
    borderColor: "black",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  label: {
    fontSize: 20,
    marginBottom: 5,
  },
  FormContainer: {
    // flex: 1,
    borderWidth: 2,
    borderColor: "black",
    padding: 30,
    margin: 20,
    borderRadius: 10,
    width: 350,
    // marginLeft: 20,
  },
  button: {
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 8,
    padding: 8,
    width: "60%",
  },
  buttonContainer: {
    justifyContent: "center",
    // alignItems: "center",
    marginTop: 10,
  },
});
