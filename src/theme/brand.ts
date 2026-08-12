/** Mega Events brand tokens — luxury wedding + modern SaaS */
export const brand = {
  gold: '#D4AF37',
  goldDark: '#B89220',
  goldLight: '#E9C349',
  goldSoft: '#F3EBD8',
  goldMuted: '#F8F4EA',
  black: '#151515',
  heading: '#20242F',
  body: '#737373',
  background: '#FAF9F5',
  input: '#F5F4F0',
  border: '#E8E5DD',
  white: '#FFFFFF',
  onGold: '#151515',
  // aliases used across screens
  navy: '#20242F',
  textMuted: '#737373',
  textHint: '#737373',
  surface: '#FAF9F5',
  inputFill: '#F5F4F0',
} as const;

export const brandGradient = {
  colors: [brand.goldSoft, brand.goldMuted, brand.background, brand.white] as const,
  locations: [0, 0.32, 0.62, 1] as const,
};

export const fonts = {
  regular: 'Roboto_400Regular',
  medium: 'Roboto_500Medium',
  semibold: 'Roboto_600SemiBold',
  bold: 'Roboto_700Bold',
} as const;
