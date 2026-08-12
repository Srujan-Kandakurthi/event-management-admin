import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { brand, fonts } from '../theme/brand';

const logoSource = require('../../assets/images/mega-events-logo.jpg');

export const SplashScreen = ({ navigation }: any) => {
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(18)).current;
  const scale = useRef(new Animated.Value(0.92)).current;
  const line = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(line, {
      toValue: 1,
      duration: 1800,
      delay: 280,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2400);

    return () => clearTimeout(timer);
  }, [navigation, fade, rise, scale, line]);

  const lineWidth = line.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#FFF9EB', '#F8F4EA', '#FAF9F5', '#FFFFFF']}
        locations={[0, 0.35, 0.7, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.blobOne} />
      <View style={styles.blobTwo} />
      <View style={styles.blobThree} />
      <View style={styles.blobRing} />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fade,
            transform: [{ translateY: rise }, { scale }],
          },
        ]}
      >
        <View style={styles.logoWrap}>
          <Image source={logoSource} style={styles.logo} resizeMode="contain" />
        </View>

        <Text style={styles.brand}>MEGA EVENTS</Text>
        <Text style={styles.tagline}>Luxury events, managed simply</Text>

        <View style={styles.lineTrack}>
          <Animated.View style={[styles.lineFill, { width: lineWidth }]} />
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: brand.background,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  blobOne: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(212, 175, 55, 0.16)',
  },
  blobTwo: {
    position: 'absolute',
    bottom: -40,
    left: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(233, 195, 73, 0.14)',
  },
  blobThree: {
    position: 'absolute',
    top: '38%',
    left: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  blobRing: {
    position: 'absolute',
    bottom: '22%',
    right: -20,
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 18,
    borderColor: 'rgba(212, 175, 55, 0.1)',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logoWrap: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: brand.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
    shadowColor: '#20242F',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
    overflow: 'hidden',
  },
  logo: {
    width: 108,
    height: 108,
  },
  brand: {
    fontFamily: fonts.bold,
    fontSize: 26,
    letterSpacing: 3.2,
    color: brand.heading,
    marginBottom: 8,
  },
  tagline: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: brand.body,
    letterSpacing: 0.2,
    marginBottom: 36,
  },
  lineTrack: {
    width: 88,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.22)',
    overflow: 'hidden',
  },
  lineFill: {
    height: '100%',
    borderRadius: 1,
    backgroundColor: brand.gold,
  },
});
