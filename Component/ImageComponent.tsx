import "react-native-gesture-handler"; // must be FIRST
import "react-native-reanimated"; // also needed before any Reanimated usage


import {Dimensions, Image, ImageBackground, StyleSheet, Text, useWindowDimensions, View} from "react-native";
import React, {useEffect, useState} from "react";
import Slider from "@react-native-community/slider";
import Carousel from "react-native-reanimated-carousel";
import Animated from "react-native-reanimated";
import { loop } from "react-native-reanimated/lib/types/lib/reanimated2/animation/repeat";
import SafeImage from "./safeImage";



const ImageComponent = () => {
  const [blur, setblur] = useState(0);
  const {width} = useWindowDimensions();
// const [containerWidth, setContainerWidth] = useState(width);

  const [key, setKey] = useState(0);

useEffect(() => {
  const subscription = Dimensions.addEventListener('change', () => {
    setKey(prevKey => prevKey + 1); // Force re-render
  });
  return () => subscription?.remove();
}, []);

const localImage = require('../src/assets/placeholders/193.png');

const Images =
  // Platform.OS === "web"
  //   ? [
  //       {uri: "/images/191.jpg"},
  //       {uri: "/images/192.jpg"},
  //       {uri: "/images/195.jpg"},
  //       {uri: "/images/194.jpg"},
  //     ]
  //   : 
    [
        require("../src/assets/placeholders/191.jpg"),
        require("../src/assets/placeholders/194.jpg"),
        require("../src/assets/placeholders/196.jpg"),
      ];

  return (
    <View style={styles.container}
>
      <ImageBackground style={{flex:1,width:width}} resizeMode="cover" source={require("../src/assets/placeholders/195.jpg")}>
        {/* <Text>ImageComponent</Text> */}
      <Carousel 
      width={width}
      key={key}
      height={200}
      data={Images}
      snapEnabled={true}
      renderItem={({item})=>(
        <Animated.Image 
        
        source={typeof item === "string" ? {uri: item} : item}
        style={styles.image}
        blurRadius={blur}
        defaultSource={require('../src/assets/placeholders/fallBack.png')}
        resizeMode="cover"
        />
      //  <SafeImage Imageuri={item.uri} delay={2000}/>
      )}
      autoPlay
      scrollAnimationDuration={1800}
    //   loop
      />
      <Slider
        style={{width: 400, marginTop: 20}}
        minimumValue={0} //start value of slide
        maximumValue={10} // end value of slide
        step={2} // How drag slide move(how much distance cover)
        value={blur} // to blur the image
        onValueChange={setblur}
        minimumTrackTintColor="#1EB1FC"
        maximumTrackTintColor="black" //Track color
        thumbTintColor="red" //thumb color
      />
      </ImageBackground>
    </View>
  );
};

export default ImageComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius:10
  },
  imageContainer: {
    width: "100%",
    height: 200,
    borderWidth: 2,
    // borderColor: "red",
  },
});


// import "react-native-gesture-handler";
// import "react-native-reanimated";
// import { Dimensions, Image, StyleSheet, Text, useWindowDimensions, View, ActivityIndicator } from "react-native";
// import React, { useEffect, useState } from "react";
// import Slider from "@react-native-community/slider";
// import Carousel from "react-native-reanimated-carousel";
// import Animated from "react-native-reanimated";

// const Images = [
//   { id: "1", uri: "https://source.unsplash.com/random/800x600?1" },
//   { id: "2", uri: "https://source.unsplash.com/random/800x600?2" },
//   { id: "3", uri: "https://source.unsplash.com/random/800x600?3" }
// ];

// const ImageComponent = () => {
//   const [blur, setBlur] = useState(0);
//   const { width } = useWindowDimensions();
//   const [key, setKey] = useState(0);
//   const [loadingStates, setLoadingStates] = useState({});
//   const [delaysCompleted, setDelaysCompleted] = useState({});

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener("change", () => {
//       setKey(prevKey => prevKey + 1);
//     });
//     return () => subscription?.remove();
//   }, []);

//   useEffect(() => {
//     Images.forEach(item => {
//       const timer = setTimeout(() => {
//         setDelaysCompleted(prev => ({ ...prev, [item.id]: true }));
//       }, 2000 * parseInt(item.id)); // Staggered delays (2s, 4s, 6s)
//       return () => clearTimeout(timer);
//     });
//   }, [delaysCompleted]); // Added dependency

//   const handleImageLoadStart = id => {
//     console.log(`Loading started for image ${id}`);
//     setLoadingStates(prev => ({ ...prev, [id]: true }));
//   };

//   const handleImageLoadEnd = id => {
//     console.log(`Loading completed for image ${id}`);
//     setLoadingStates(prev => ({ ...prev, [id]: false }));
//   };

//   const handleImageError = id => {
//     console.log(`Error loading image ${id}`);
//     setLoadingStates(prev => ({ ...prev, [id]: "error" }));
//   };

//   return (
//     <View style={styles.container}>
//       <Text>ImageComponent (With Artificial 2s Delay)</Text>
//       <Carousel
//         width={width}
//         key={key}
//         height={200}
//         data={Images}
//         snapEnabled={true}
//         renderItem={({ item }) => (
//           <View style={styles.imageContainer}>
//             {(!delaysCompleted[item.id] || loadingStates[item.id] === true) && (
//               <View style={styles.placeholderContainer}>
//                 <Image source={require("../src/assets/placeholders/fallBack.png")} style={styles.placeholderImage} />
//                 <ActivityIndicator style={styles.loadingIndicator} />
//               </View>
//             )}
            
//             {loadingStates[item.id] === "error" && (
//               <Image source={require("../src/assets/placeholders/fallBack.png")} style={styles.image} />
//             )}

//             {delaysCompleted[item.id] && loadingStates[item.id] !== "error" && (
//               <Animated.Image
//                 source={{ uri: item.uri }}
//                 style={styles.image}
//                 blurRadius={blur}
//                 onLoadStart={() => handleImageLoadStart(item.id)}
//                 onLoadEnd={() => handleImageLoadEnd(item.id)}
//                 onError={() => handleImageError(item.id)}
//               />
//             )}
//           </View>
//         )}
//         autoPlay
//         scrollAnimationDuration={1800}
//       />
//       <Slider
//         style={{ width: "80%", marginTop: 20 }}
//         minimumValue={0}
//         maximumValue={10}
//         step={0.2}
//         value={blur}
//         onValueChange={setBlur}
//         minimumTrackTintColor="#1EB1FC"
//         maximumTrackTintColor="green"
//         thumbTintColor="red"
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingTop: 20
//   },
//   imageContainer: {
//     width: "100%",
//     height: "100%",
//     position: "relative"
//   },
//   image: {
//     width: "100%",
//     height: "100%",
//     resizeMode: "cover"
//   },
//   placeholderContainer: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f0f0f0"
//   },
//   placeholderImage: {
//     width: "50%",
//     height: "50%",
//     resizeMode: "contain",
//     opacity: 0.5
//   },
//   loadingIndicator: {
//     position: "absolute"
//   }
// });

// export default ImageComponent;
