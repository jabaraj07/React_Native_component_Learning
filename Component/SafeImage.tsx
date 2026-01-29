// safeImage.js
const SafeImage = ({ Imageuri, delay = 2000 }) => {
  const [showRealImage, setShowRealImage] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowRealImage(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [Imageuri, delay]);

  return (
    <View style={styles.container}>
      {(!showRealImage || hasError) ? (
        <Image
          source={require('../src/assets/placeholders/fallBack.png')}
          style={styles.fallbackImage}
        />
      ) : (
        <Animated.Image 
          source={{ uri: Imageuri }}
          style={styles.image}
          onError={() => setHasError(true)}
          blurRadius={blur} // If you want to maintain blur effect
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  fallbackImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    backgroundColor: '#f0f0f0' // Light gray background for placeholder
  }
});