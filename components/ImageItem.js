import React from 'react';
import { Pressable, Image, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';

export default function ImageItem({ item, onPress, onLongPress }) {
  return (
    <Pressable
      onPress={() => onPress(item)}
      onLongPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onLongPress(item);
      }}
      delayLongPress={800}
      style={styles.imageContainer}
    >
      <Image source={{ uri: item.uri }} style={styles.image} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
    margin: 5,
    borderRadius: 10,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
  },
});
