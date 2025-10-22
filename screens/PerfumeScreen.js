import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PerfumeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Perfumes</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('MenPerfume')}>
        <Text style={styles.btnText}>Men</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('WomenPerfume')}>
        <Text style={styles.btnText}>Women</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fce4ec', justifyContent: 'center', alignItems: 'center' },
  heading: { fontSize: 22, fontWeight: 'bold', color: '#ad1457', marginBottom: 20 },
  btn: {
    backgroundColor: '#ec407a',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginVertical: 10,
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '500' },
});
