import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  StyleSheet,
  Dimensions,
  ScrollView,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Smartphone, Lock, ArrowRight, CircleX } from 'lucide-react-native';
import { brand, fonts } from '../theme/brand';

const logoSource = require('../../assets/images/mega-events-logo.jpg');
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const webInputReset = {
  outlineWidth: 0,
  outline: 'none',
  boxShadow: 'none',
} as const;

export const LoginScreen = ({ navigation }: any) => {
  const [phone, setPhone] = useState('');
  const [focused, setFocused] = useState(false);

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 5) return digits;
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  };

  const handleSendOtp = () => {
    Keyboard.dismiss();
    const digits = phone.replace(/\D/g, '');
    navigation.navigate('Otp', {
      phone: digits.length === 10 ? formatPhone(digits) : '98765 43210',
    });
  };

  const Sheet = Platform.OS === 'ios' ? KeyboardAvoidingView : View;

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#FFF9EB', '#F8F4EA', '#FAF9F5']}
        locations={[0, 0.45, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.blobOne} />
        <View style={styles.blobTwo} />
        <View style={styles.blobThree} />
        <View style={styles.blobRing} />
        <View style={styles.blobSoft} />

        <SafeAreaView edges={['top']} style={styles.heroSafe}>
          <View style={styles.heroBrandRow}>
            <Image source={logoSource} style={styles.heroLogo} resizeMode="contain" />
            <Text style={styles.heroBrand}>MEGA EVENTS</Text>
          </View>

          <View style={styles.heroCopy}>
            <Text style={styles.hello}>Hello! 👋</Text>
            <Text style={styles.helloSub}>
              Securely log in with your mobile number to manage events.
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <Sheet
        style={styles.sheetWrap}
        {...(Platform.OS === 'ios' ? { behavior: 'padding' as const } : {})}
      >
        <View style={styles.sheet}>
          <SafeAreaView style={styles.sheetInner} edges={['bottom']}>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
              showsVerticalScrollIndicator={false}
              bounces={false}
              contentContainerStyle={styles.sheetScroll}
            >
              <View style={styles.sheetContent}>
                <Text style={styles.signIn}>Sign in</Text>
                <Text style={styles.signInSub}>Manage your bookings, leads & events.</Text>

                <View style={[styles.inputWrap, focused && styles.inputWrapFocused]}>
                  <View style={styles.inputPrefix}>
                    <View style={styles.inputIcon}>
                      <Smartphone size={18} color={brand.body} strokeWidth={2} />
                    </View>
                    <View style={styles.countryBlock}>
                      <Text style={styles.flag}>🇮🇳</Text>
                      <Text style={styles.countryCode}>+91</Text>
                    </View>
                    <View style={styles.divider} />
                  </View>
                  <TextInput
                    style={[styles.input, webInputReset]}
                    placeholder="00000 00000"
                    placeholderTextColor="#B0ADA5"
                    value={phone}
                    onChangeText={(text) => setPhone(formatPhone(text))}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    keyboardType="phone-pad"
                    maxLength={11}
                    underlineColorAndroid="transparent"
                    textAlignVertical="center"
                  />
                  <View style={[styles.clearBtn, phone.length === 0 && styles.clearBtnHidden]}>
                    <TouchableOpacity
                      onPress={() => setPhone('')}
                      hitSlop={8}
                      disabled={phone.length === 0}
                    >
                      <CircleX size={17} color="#A8A096" />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.hintRow}>
                  <Lock size={12} color={brand.body} strokeWidth={2} />
                  <Text style={styles.hint}>We'll send a secure 4-digit OTP</Text>
                </View>

                <View style={styles.flexGrow} />

                <TouchableOpacity style={styles.cta} activeOpacity={0.88} onPress={handleSendOtp}>
                  <Text style={styles.ctaText}>Send OTP</Text>
                  <ArrowRight size={18} color={brand.onGold} strokeWidth={2.25} />
                </TouchableOpacity>
              </View>
            </ScrollView>
          </SafeAreaView>
        </View>
      </Sheet>
    </View>
  );
};

const HERO_HEIGHT = Math.max(240, SCREEN_HEIGHT * 0.34);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: brand.white,
  },
  hero: {
    height: HERO_HEIGHT,
    paddingHorizontal: 24,
    overflow: 'hidden',
  },
  heroSafe: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 48,
  },
  blobOne: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(212, 175, 55, 0.18)',
    top: -70,
    right: -50,
  },
  blobTwo: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(233, 195, 73, 0.16)',
    bottom: 10,
    left: -45,
  },
  blobThree: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    top: 90,
    left: 70,
  },
  blobRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 16,
    borderColor: 'rgba(212, 175, 55, 0.12)',
    top: 30,
    right: 40,
  },
  blobSoft: {
    position: 'absolute',
    width: 200,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    bottom: 50,
    right: -20,
    transform: [{ rotate: '-12deg' }],
  },
  heroBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  heroLogo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 12,
  },
  heroBrand: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: brand.heading,
    letterSpacing: 1.1,
  },
  heroCopy: {
    marginBottom: 8,
  },
  hello: {
    fontSize: 34,
    fontFamily: fonts.bold,
    color: brand.heading,
    marginBottom: 8,
  },
  helloSub: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: brand.body,
    lineHeight: 20,
    maxWidth: 280,
  },
  sheetWrap: {
    flex: 1,
    marginTop: -28,
  },
  sheet: {
    flex: 1,
    backgroundColor: brand.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 28,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
      default: {
        boxShadow: '0 -8px 24px rgba(0,0,0,0.06)',
      },
    }),
  },
  sheetInner: {
    flex: 1,
  },
  sheetScroll: {
    flexGrow: 1,
  },
  sheetContent: {
    flexGrow: 1,
  },
  signIn: {
    fontSize: 26,
    fontFamily: fonts.bold,
    color: brand.heading,
    marginBottom: 6,
  },
  signInSub: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: brand.body,
    marginBottom: 28,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F6F6',
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: '#EFEFEF',
    height: 54,
  },
  inputWrapFocused: {
    backgroundColor: brand.white,
    borderColor: brand.gold,
  },
  inputPrefix: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  inputIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countryBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingRight: 10,
    height: 22,
  },
  flag: {
    fontSize: 15,
    lineHeight: 18,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  countryCode: {
    fontSize: 15,
    lineHeight: 18,
    fontFamily: fonts.medium,
    color: brand.heading,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  divider: {
    width: 1,
    height: 18,
    backgroundColor: '#E4E4E4',
    marginRight: 12,
    alignSelf: 'center',
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    lineHeight: 18,
    fontFamily: fonts.medium,
    color: brand.heading,
    paddingVertical: 0,
    margin: 0,
    borderWidth: 0,
    backgroundColor: 'transparent',
    ...Platform.select({
      android: { includeFontPadding: false },
      web: { lineHeight: '18px' as unknown as number },
      default: {},
    }),
  },
  clearBtn: {
    height: 22,
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtnHidden: {
    opacity: 0,
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  hint: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: brand.body,
  },
  flexGrow: {
    flex: 1,
    minHeight: 24,
  },
  cta: {
    backgroundColor: brand.gold,
    borderRadius: 999,
    minHeight: 54,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    gap: 8,
  },
  ctaText: {
    color: brand.onGold,
    fontSize: 15,
    fontFamily: fonts.bold,
  },
});
