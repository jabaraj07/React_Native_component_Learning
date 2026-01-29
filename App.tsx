/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useEffect, useState} from "react";
import {Button, Platform, StyleSheet, Text, View} from "react-native";
import FlatList from "./Component/FlatListComponent";
import FlatListComponent from "./Component/FlatListComponent";
import FlatListScroll from "./Component/FlatListScroll";
import FlatListTesting from "./Component/FlatListTesting";
import OnLayout from "./Component/OnLayout";
import PointerEvents from "./Component/PointerEvents";
import ViewStyleComponent from "./Component/ViewStyleComponent";
import TextComponent from "./Component/TextComponent";
import ButtonComponent from "./Component/ButtonComponent";
import TextInputComponent from "./Component/TextInputComponent";
import TouchableOpacity from "./Component/TouchableOpacityComponent";
import TouchableOpacityComponent from "./Component/TouchableOpacityComponent";
import PressableComponent from "./Component/PressableComponent";
import ScrollViewComponent from "./Component/ScrollViewComponent";
import RecyclerListComponent from "./Component/RecyclerListComponent";
import ImageComponent from "./Component/ImageComponent";

function App(): JSX.Element {
  function handlepress(): void {
    console.log("Clicked");
  }
  const [data, setData] = useState<object[]>([
    {id: 1, name: "john"},
    {id: 2, name: "Alice"},
    {id: 3, name: "saran"},
    {id: 4, name: "karthi"},
  ]);

  const [count, setCount] = useState<number>(0);

  const [selectedUserId, setselectedUserId] = useState<number | null>(null);

  const handleRandomSelect = () => {
    const ids = [1, 2, 3];
    const randomId = ids[Math.floor(Math.random() * ids.length)];
    setselectedUserId(randomId);
  };

  return (
    <View style={{flex: 1}}>
      {/* <FlatListComponent /> */}
      {/* <FlatListScroll /> */}

      {/* <FlatListTesting data={data} selectedUserId={selectedUserId} />
      <Button title="Select Random User" onPress={handleRandomSelect} /> */}
      {/* <OnLayout /> */}
      {/* <PointerEvents /> */}
      {/* <ViewStyleComponent /> */}
      {/* <TextComponent /> */}
      {/* <ButtonComponent /> */}
      {/* <TextInputComponent /> */}
      {/* <TouchableOpacityComponent /> */}
      {/* <PressableComponent /> */}
      {/* <ScrollViewComponent /> */}
      {/* <RecyclerListComponent /> */}
      <ImageComponent/>
    </View>
  );
}

const styles = StyleSheet.create({});

export default App;
