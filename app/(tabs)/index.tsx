import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const characters = ['A wizard', 'A robot', 'A pirate', 'A dinosaur', 'A cat'];
const settings = ['in Paris', 'on the moon', 'under the sea', 'in a jungle', 'at a coding bootcamp'];
const actions = ['found a magic book', 'stole a rainbow', 'built a spaceship', 'learned to dance', 'solved a mystery'];
const morals = [
  'Always believe in yourself.',
  'Curiosity leads to adventure.',
  'Teamwork makes the dream work.',
  'Never stop learning.',
  'Be kind — it’s powerful.'
];

export default function App() {
  const [story, setStory] = useState('');

  const generateStory = () => {
    const randomCharacter = characters[Math.floor(Math.random() * characters.length)];
    const randomSetting = settings[Math.floor(Math.random() * settings.length)];
    const randomAction = actions[Math.floor(Math.random() * actions.length)];
    const randomMoral = morals[Math.floor(Math.random() * morals.length)];

    const newStory = `${randomCharacter} ${randomSetting} ${randomAction}. \n\nMoral: ${randomMoral}`;
    setStory(newStory);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📖 Random Story Generator</Text>
      
      <Button title="Generate Story" onPress={generateStory} />

      {story !== '' && (
        <Text style={styles.storyText}>{story}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF3E0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  storyText: {
    marginTop: 30,
    fontSize: 18,
    textAlign: 'center',
    color: '#333',
  },
});
