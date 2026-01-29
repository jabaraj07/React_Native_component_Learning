import {useState} from "react";
import {FlatList, Platform, Pressable, StyleSheet, Text, View} from "react-native";

const FlatListScroll = () => {
  const data = Array.from({length: 100}, (_, i) => {
    return {
      id: i.toString(),
      title: `Item No : ${i}`,
    };
  });
  const [index, setindex] = useState<String | null>(null);

  function render({item}: {item: {id: string; title: string}}) {
    return (
      <Pressable
        onHoverIn={() => setindex(item.id)}
        onHoverOut={() => setindex(null)}
        style={styles.press}
      >
        <View
          style={[
            {backgroundColor: "yellow", margin: 10, padding: 10, borderRadius: 8},
            index === item.id && Platform.OS === "web" && styles.hover,
          ]}
        >
          <Text style={{textAlign: "center"}}>{item.title}</Text>
        </View>
      </Pressable>
    );
  }
  return (
    <View>
      <FlatList
        data={data}
        renderItem={render}
        initialScrollIndex={50}
        initialNumToRender={15}
        // numColumns={3}
        // columnWrapperStyle={{marginBottom: 5, justifyContent: "center"}}
        getItemLayout={(data, index) => ({
          length: 60,
          offset: 60 * index,
          index,
        })}
        horizontal
      />
    </View>
  );
};

const styles = StyleSheet.create({
  press: {flex: 1},
  hover: {
    backgroundColor: "purple",
    transform: [{scale: 0.9}],
    transition: "all 0.3s ease-in-out",
  },
});

export default FlatListScroll;
