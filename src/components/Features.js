import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const Features = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Features</Text>

      {/* ChatGPT */}
      <View style={[styles.card, styles.greenCard]}>
        <View style={styles.row}>
          <Image
            source={require('../assets/chatgpticon-removebg-preview.png')} // icon
            style={styles.icon}
          />
          <Text style={styles.title}>ChatGPT</Text>
        </View>
        <Text style={styles.description}>
          ChatGPT can provide you with instant and knowledgeable responses,
          assist you with creative ideas on a wide range of topics.
        </Text>
      </View>

      {/* DALL·E */}
      <View style={[styles.card, styles.purpleCard]}>
        <View style={styles.row}>
          <Image
            source={require('../assets/dalle-removebg-preview.png')}
            style={styles.icon}
          />
          <Text style={styles.title}>DALL·E</Text>
        </View>
        <Text style={styles.description}>
          DALL·E can generate imaginative and diverse images from textual
          descriptions, expanding the boundaries of visual creativity.
        </Text>
      </View>

      {/* Smart AI */}
      <View style={[styles.card, styles.greenCard]}>
        <View style={styles.row}>
          <Image
            source={require('../assets/smart.png')}
            style={styles.icon}
          />
          <Text style={styles.title}>Smart AI</Text>
        </View>
        <Text style={styles.description}>
          A powerful voice assistant with the abilities of ChatGPT and DALL·E,
          providing you the best of both worlds.
        </Text>
      </View>
    </View>
  );
};

export default Features;
const styles = StyleSheet.create({
  container: {
   // padding: 20,
    backgroundColor: '#FFFFFF',
  },

  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    color: '#111827',
    paddingLeft:12,
  },

  card: {
    borderRadius: 16,
    padding: 16,
    // paddingHorizontal:20,
    marginBottom: 14,
  },

  greenCard: {
    backgroundColor: '#D1FAE5', // light green
  },

  purpleCard: {
    backgroundColor: '#E9D5FF', // light purple
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  icon: {
    width: 40,
    height: 40,
    marginRight: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },

  description: {
    fontSize: 14,
    color: '#a3a3a4ff',
    lineHeight: 20,
  },
});
