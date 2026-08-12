import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const logoSource = require('../../assets/images/mega-events-logo.jpg');

type AppHeaderProps = {
  onProfilePress?: () => void;
};

export const AppHeader = ({ onProfilePress }: AppHeaderProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <Image source={logoSource} style={styles.logo} resizeMode="contain" />
        <Text style={styles.brand}>MEGA EVENTS</Text>
      </View>
      <TouchableOpacity style={styles.profileBtn} activeOpacity={0.8} onPress={onProfilePress}>
        <Ionicons name="person" size={16} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    backgroundColor: '#F8F8F8',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  brand: {
    fontSize: 15,
    fontFamily: 'Roboto_700Bold',
    color: '#1A1E2E',
    letterSpacing: 1.2,
  },
  profileBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1A1E2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
