import React, {useState} from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  Platform,
  useWindowDimensions,
  Pressable,
} from "react-native";

const FlatListComponent = () => {
  const images = [
    {
      id: "1",
      src: "https://media.istockphoto.com/id/2163598703/photo/close-up-of-a-beautiful-pink-chrysanthemum-flower-in-the-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=HNrL3JaJzxMYViGWRAfxnR5kh7QpPxrr97cYLMS8sI8=",
    },
    {
      id: "2",
      src: "https://media.istockphoto.com/id/2166282428/photo/a-beautiful-and-lush-green-forest-canopy-illuminated-by-warm-sunlight-streaming-through.webp?a=1&b=1&s=612x612&w=0&k=20&c=pAbM-TaCjxMefRxZBp3uQp27lwlEFFqni5yJnrzpPho=",
    },
    {
      id: "3",
      src: "https://media.istockphoto.com/id/2152515127/photo/southern-lights-over-lake-te-anau.webp?a=1&b=1&s=612x612&w=0&k=20&c=jw-iKB4Beau2CTargKPi6VjZSAj4wTsZ7-5s7bqpX2I=",
    },
    {
      id: "4",
      src: "https://media.istockphoto.com/id/2166282428/photo/a-beautiful-and-lush-green-forest-canopy-illuminated-by-warm-sunlight-streaming-through.webp?a=1&b=1&s=612x612&w=0&k=20&c=pAbM-TaCjxMefRxZBp3uQp27lwlEFFqni5yJnrzpPho=",
    },

    {
      id: "5",
      src: "https://media.istockphoto.com/id/2152515127/photo/southern-lights-over-lake-te-anau.webp?a=1&b=1&s=612x612&w=0&k=20&c=jw-iKB4Beau2CTargKPi6VjZSAj4wTsZ7-5s7bqpX2I=",
    },
    {
      id: "6",
      src: "https://media.istockphoto.com/id/2163598703/photo/close-up-of-a-beautiful-pink-chrysanthemum-flower-in-the-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=HNrL3JaJzxMYViGWRAfxnR5kh7QpPxrr97cYLMS8sI8=",
    },
  ];
  const [hover, sethover] = useState<String | null>(null);

  const {width, height} = useWindowDimensions();

  function render({item}: {item: {id: string; src: string}}) {
    return (
      // <View style={Platform.OS === "web" ? styles.imageContainerWeb : styles.imageContainer}>
      //   <Image style={styles.image} source={{uri: item.src}} />
      // </View>

      <Pressable onHoverIn={() => sethover(item.id)} onHoverOut={() => sethover(null)}>
        <View>
          <View
            style={[
              styles.imageContainer,
              Platform.OS === "web" && styles.imageContainerWeb,
              hover === item.id && Platform.OS === "web" && styles.PressableContainer,
            ]}
          >
            <Image
              style={{
                // width: width * 0.4,
                // height: width * 0.4,
                height: 200,
                width: 200,
                borderRadius: 10,
                marginRight: 20,
                marginLeft: 20,
              }}
              source={{uri: item.src}}
            />
          </View>
        </View>
      </Pressable>
    );
  }
  return (
    // <View style={Platform.OS === "web" ? styles.WebFullContainer : styles.FullContainer}>
    //   <Text style={styles.text}>FlatList Slider :</Text>
    //   <FlatList
    //     data={images}
    //     renderItem={render}
    //     horizontal
    //     showsHorizontalScrollIndicator={false}
    //   />
    // </View>

    <View
      style={[
        styles.FullContainer,
        {backgroundColor: Platform.OS === "web" ? "green" : "pink", height},
      ]}
    >
      <Text style={styles.text}>FlatList Slider :</Text>
      <FlatList
        data={images}
        renderItem={render}
        horizontal
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        initialScrollIndex={3}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
  },
  imageContainer: {
    marginTop: 20,
    marginLeft: 10,
  },
  imageContainerWeb: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "yellow",
    height: "300px",
    marginRight: 40,
    borderRadius: 8,
    transition: "all 0.3s ease-in-out",
  },
  FullContainer: {
    width: "100%",
  },
  PressableContainer: {
    backgroundColor: "pink",
    transform: [{scale: 1.2}],
  },
});

// const styles = StyleSheet.create({
//   image: {
//     width: 150,
//     height: 150,
//     borderRadius: 8,
//     marginRight: 20,
//   },
//   imageContainer: {
//     // flex: 1,
//     marginTop: 20,
//     // justifyContent: "center",
//     // alignItems: "center",
//     marginLeft: 10,
//   },
//   text: {
//     fontWeight: "bold",
//     fontSize: 15,
//     textAlign: "center",
//     marginTop: 10,
//   },
//   FullContainer: {
//     height: "100%",
//     backgroundColor: "pink",
//   },
//   WebFullContainer: {
//     height: "100vh",
//     width: "100%",
//     backgroundColor: "green",
//   },
//   imageContainerWeb: {
//     display: "flex",
//     // justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "yellow",
//     // width: "100px",
//   },
// });

export default FlatListComponent;
