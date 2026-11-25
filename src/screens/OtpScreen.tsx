import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
  Keyboard,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Pencil, ArrowRight, RefreshCw } from 'lucide-react-native';
import { brand, fonts } from '../theme/brand';

const logoSource = require('../../assets/images/mega-events-logo.jpg');
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const OTP_LENGTH = 4;
const RESEND_SECONDS = 42;

const webInputReset = {
  outlineWidth: 0,
  outline: 'none',
  boxShadow: 'none',
} as const;

type OtpScreenProps = {
  navigation: any;
  route: {
    params?: {
      phone?: string;
    };
  };
};

export const OtpScreen = ({ navigation, route }: OtpScreenProps) => {
  const phone = route.params?.phone || '98765 43210';
  const [otp, setOtp] = useState('');
  const [focused, setFocused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputRef = useRef<TextInput>(null);

  const isComplete = otp.length === OTP_LENGTH;
  const isExpired = secondsLeft <= 0;
  const digits = Array.from({ length: OTP_LENGTH }, (_, i) => otp[i] ?? '');

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const formattedTimer = `00:${String(secondsLeft).padStart(2, '0')}`;

  const handleChange = (value: string) => {
    setOtp(value.replace(/\D/g, '').slice(0, OTP_LENGTH));
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setOtp('');
    setSecondsLeft(RESEND_SECONDS);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleVerify = () => {
    if (!isComplete) return;
    Keyboard.dismiss();
    navigation.replace('MainTabs');
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const Sheet = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  const activeIndex = Math.min(otp.length, OTP_LENGTH - 1);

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

        <SafeAreaView edges={['top']} style={styles.heroSafe}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            hitSlop={12}
          >
            <ArrowLeft size={24} color={brand.heading} strokeWidth={2.25} />
          </TouchableOpacity>

          <View style={styles.heroCopy}>
            <Text style={styles.hello}>Verify Code</Text>
            <Text style={styles.helloSub}>Enter the 4-digit code we just sent you.</Text>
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
              showsVerticalScrollIndicator={false}
              bounces={false}
              contentContainerStyle={styles.sheetScroll}
            >
              <View style={styles.sheetContent}>
                <View style={styles.sheetBrand}>
                  <Image source={logoSource} style={styles.sheetLogo} resizeMode="contain" />
                  <Text style={styles.sheetBrandText}>MEGA EVENTS</Text>
                </View>

                <Text style={styles.sectionTitle}>Enter OTP</Text>

                <View style={styles.phoneRow}>
                  <Text style={styles.phoneLabel}>Sent to </Text>
                  <Text style={styles.phone}>+91 {phone}</Text>
                  <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    hitSlop={8}
                    style={styles.editBtn}
                  >
                    <Pencil size={14} color={brand.body} />
                  </TouchableOpacity>
                </View>

                <Pressable style={styles.otpRow} onPress={focusInput}>
                  {digits.map((digit, index) => {
                    const isActive = focused && index === activeIndex;
                    return (
                      <View
                        key={index}
                        style={[
                          styles.otpBox,
                          isActive && styles.otpBoxActive,
                          !!digit && !isActive && styles.otpBoxFilled,
                        ]}
                      >
                        <Text style={styles.otpDigit}>{digit}</Text>
                      </View>
                    );
                  })}

                  <TextInput
                    ref={inputRef}
                    style={[styles.hiddenInput, webInputReset]}
                    value={otp}
                    onChangeText={handleChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    keyboardType="number-pad"
                    maxLength={OTP_LENGTH}
                    textContentType="oneTimeCode"
                    autoComplete="sms-otp"
                    caretHidden
                    underlineColorAndroid="transparent"
                    importantForAutofill="yes"
                  />
                </Pressable>

                <View style={styles.resendBlock}>
                  {isExpired ? (
                    <Text style={styles.resendHint}>
                      OTP expired. Request a new code to continue.
                    </Text>
                  ) : (
                    <>
                      <Text style={styles.resendHint}>Didn't get OTP?</Text>
                      <Text style={[styles.resendAction, styles.resendDisabled]}>
                        Resend code in {formattedTimer}
                      </Text>
                    </>
                  )}
                </View>

                <View style={styles.flexGrow} />

                {isExpired ? (
                  <TouchableOpacity style={styles.cta} activeOpacity={0.88} onPress={handleResend}>
                    <RefreshCw size={18} color={brand.onGold} strokeWidth={2.25} />
                    <Text style={styles.ctaText}>Resend OTP</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={[styles.cta, !isComplete && styles.ctaDisabled]}
                    activeOpacity={0.88}
                    onPress={handleVerify}
                    disabled={!isComplete}
                  >
                    <Text style={styles.ctaText}>Verify</Text>
                    <ArrowRight size={18} color={brand.onGold} strokeWidth={2.25} />
                  </TouchableOpacity>
                )}
              </View>
            </ScrollView>
          </SafeAreaView>
        </View>
      </Sheet>
    </View>
  );
};

const HERO_HEIGHT = Math.max(170, SCREEN_HEIGHT * 0.24);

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
    justifyContent: 'flex-start',
    paddingTop: 4,
    paddingBottom: 28,
    gap: 18,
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
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(233, 195, 73, 0.14)',
    bottom: 8,
    left: -40,
  },
  blobThree: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    top: 95,
    left: 80,
  },
  blobRing: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 14,
    borderColor: 'rgba(212, 175, 55, 0.12)',
    top: 28,
    right: 36,
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingRight: 8,
  },
  heroCopy: {
    alignItems: 'flex-start',
  },
  hello: {
    fontSize: 28,
    fontFamily: fonts.bold,
    color: brand.heading,
    marginBottom: 4,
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
    marginTop: -20,
  },
  sheet: {
    flex: 1,
    backgroundColor: brand.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
      default: { boxShadow: '0 -8px 24px rgba(0,0,0,0.06)' },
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
  sheetBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetLogo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  sheetBrandText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: brand.heading,
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: brand.heading,
    marginBottom: 10,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  phoneLabel: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: brand.body,
  },
  phone: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: brand.heading,
  },
  editBtn: {
    marginLeft: 8,
    padding: 4,
  },
  otpRow: {
    position: 'relative',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    gap: 12,
    marginBottom: 22,
  },
  otpBox: {
    flexGrow: 1,
    flexBasis: 0,
    flexShrink: 1,
    minWidth: 0,
    height: 58,
    borderRadius: 14,
    backgroundColor: '#F6F6F6',
    borderWidth: 1.5,
    borderColor: '#EFEFEF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    backgroundColor: brand.white,
    borderColor: brand.gold,
  },
  otpBoxFilled: {
    backgroundColor: brand.white,
    borderColor: brand.border,
  },
  otpDigit: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: brand.heading,
  },
  hiddenInput: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.02,
    color: 'transparent',
  },
  resendBlock: {
    alignItems: 'flex-start',
    gap: 4,
  },
  resendHint: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: brand.body,
  },
  resendAction: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: brand.goldDark,
    textDecorationLine: 'underline',
  },
  resendDisabled: {
    color: '#A8A096',
    textDecorationLine: 'none',
  },
  flexGrow: {
    flex: 1,
    minHeight: 20,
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
  ctaDisabled: {
    opacity: 0.45,
  },
  ctaText: {
    color: brand.onGold,
    fontSize: 15,
    fontFamily: fonts.bold,
  },
});
