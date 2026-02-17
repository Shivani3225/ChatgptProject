import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* Text Section */}
      <View style={styles.textSection}>
        <Text style={styles.title}>Aimi</Text>
        <Text style={styles.subtitle}>
          the future is here, powered by AI
        </Text>
      </View>

      {/* Image Section */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/ChatGPT.png')} // change path if needed
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Button Section */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default WelcomeScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  textSection: {
    marginTop: 40,
  },

  title: {
    fontSize: 40,
    fontWeight: '700',
    color: '#4B5563', // gray-700
    justifyContent:"center",
    alignSelf:"center",

  },

  subtitle: {
    fontSize: 18,
    color: '#9CA3AF', // gray-400
    marginTop: 8,
      justifyContent:"center",
    alignSelf:"center",
  },

  imageContainer: {
    alignItems: 'center',
   // marginTop:40,
  },

  image: {
    width: 300,
    height: 300,
  },

  button: {
    backgroundColor: '#078a37ff', // green-500
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 90,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
