import React, {useCallback, useState} from "react";
import {
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ListItem = ({
  item,
  selectedUserId,
}: {
  item: {id: number; name: string};
  selectedUserId: number | null;
}) => {
  console.log("Rendered:", item.id); // 👈 You'll see this for ALL items when selectedUserId changes

  const isSelected = item.id === selectedUserId;

  return (
    <View style={{backgroundColor: isSelected ? "lightgreen" : "white", padding: 15}}>
      <Text>{item.name}</Text>
    </View>
  );
};
const FlatListTesting = ({data, selectedUserId}: any) => {
  const renderItem = ({item}: any) => {
    return <ListItem item={item} selectedUserId={selectedUserId} />;
  };

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      //   extraData={selectedUserId} // ✅ Still needed to notify FlatList to re-render items
    />
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    borderColor: "red",
    backgroundColor: "pink",
    borderWidth: 2,
    width: 150,
    margin: 10,
    padding: 5,
  },
  color: {
    backgroundColor: "pink",
    color: "white",
  },
  ButtonContainer: {
    flexDirection: "row",
  },
  InputField: {
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 8,
    width: "50%",
    marginRight: 10,
    marginLeft: 10,
  },
  InputContainer: {
    flexDirection: "row",
  },
  render: {
    backgroundColor: "pink",
    padding: 5,
    borderRadius: 8,
    borderWidth: 2,
    marginBottom: 10,
    marginTop: 10,
  },
});

export default FlatListTesting;
