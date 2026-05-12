import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import SONGS from '../data/songs';
import styles from '../style/AppStyle'; 

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎵 รายการเพลง</Text>

      {SONGS.map((song) => (
        <TouchableOpacity
          key={song.id}
          style={[styles.item, { borderLeftColor: song.color }]}
          onPress={() => navigation.navigate('Player', { id: song.id })}
        >
          {/* แสดง Emoji ของเพลง */}
          <Text style={styles.emoji}>{song.emoji}</Text>
          
          <View style={styles.info}>
            {/* แสดงชื่อเพลง และ ชื่อศิลปิน จากข้อมูลจริง */}
            <Text style={styles.songTitle}>{song.title}</Text>
            <Text style={styles.artist}>{song.artist}</Text>
          </View>

          {/* ปุ่มลูกศรหรือไอคอนเล่นเพลงด้านขวา */}
          <Text style={styles.playIcon}>▶</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}