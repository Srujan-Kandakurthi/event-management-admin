import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Globe, Phone, MessageCircle, UserPlus, ChevronRight } from 'lucide-react-native';
import { AppHeader } from '../components/AppHeader';
import { brand, fonts } from '../theme/brand';

const STATUS_CARDS = [
  { label: 'New', value: '32', color: '#F5A623' },
  { label: 'Interested', value: '18', color: '#2ECC71' },
  { label: 'Pending', value: '27', color: '#F1C40F' },
  { label: 'Not Interested', value: '5', color: '#E74C3C' },
];

const BAR_HEIGHTS = [28, 46, 34, 58, 40, 52, 36];

type VisitorSource = 'website' | 'manual' | 'phone' | 'whatsapp';

const SOURCE_META: Record<
  VisitorSource,
  { label: string; color: string; bg: string; Icon: typeof Globe }
> = {
  website: { label: 'Website', color: '#1F6FEB', bg: 'rgba(234,242,255,0.85)', Icon: Globe },
  manual: { label: 'Manual', color: brand.heading, bg: 'rgba(238,238,238,0.85)', Icon: UserPlus },
  phone: { label: 'Phone', color: '#B8860B', bg: 'rgba(248,244,234,0.9)', Icon: Phone },
  whatsapp: {
    label: 'WhatsApp',
    color: '#128C7E',
    bg: 'rgba(231,247,242,0.9)',
    Icon: MessageCircle,
  },
};

const RECENT_VISITORS = [
  {
    id: '1',
    initial: 'R',
    name: 'Rahul Sharma',
    eventType: 'Wedding',
    city: 'Hyderabad',
    time: '10m ago',
    status: 'Interested',
    statusBg: 'rgba(232,248,239,0.9)',
    statusText: '#1F9D57',
    source: 'website' as VisitorSource,
    accent: '#D4AF37',
  },
  {
    id: '2',
    initial: 'P',
    name: 'Priya Singh',
    eventType: 'Corporate',
    city: 'Bangalore',
    time: '1h ago',
    status: 'Pending',
    statusBg: 'rgba(248,240,228,0.9)',
    statusText: '#C07A2C',
    source: 'whatsapp' as VisitorSource,
    accent: '#128C7E',
  },
  {
    id: '3',
    initial: 'A',
    name: 'Ananya Reddy',
    eventType: 'Wedding',
    city: 'Chennai',
    time: '3h ago',
    status: 'New',
    statusBg: 'rgba(255,244,229,0.9)',
    statusText: '#D97706',
    source: 'phone' as VisitorSource,
    accent: '#B8860B',
  },
];

type DashboardScreenProps = {
  navigation?: any;
};

const GlassCard = ({
  children,
  onPress,
}: {
  children: React.ReactNode;
  onPress?: () => void;
}) => (
  <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.cardShadow}>
    <View style={styles.cardClip}>
      <BlurView
        intensity={Platform.OS === 'ios' ? 55 : 40}
        tint="light"
        experimentalBlurMethod="dimezisBlurView"
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(255,255,255,0.72)', 'rgba(255,255,255,0.38)', 'rgba(255,249,235,0.28)']}
        locations={[0, 0.55, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.cardHighlight} />
      <View style={styles.cardContent}>{children}</View>
    </View>
  </TouchableOpacity>
);

export const DashboardScreen = ({ navigation }: DashboardScreenProps) => {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader onProfilePress={() => navigation?.navigate?.('Profile')} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-start justify-between mb-5">
          <View>
            <Text className="text-[15px] font-inter text-[#7A7A7A] mb-0.5">Good morning,</Text>
            <Text className="text-[28px] font-inter-bold text-black">Alex!</Text>
          </View>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
            }}
            className="w-12 h-12 rounded-full bg-[#E5E5E5]"
          />
        </View>

        <LinearGradient
          colors={['#FFFFFF', '#FFF9EB', '#F8F4EA']}
          locations={[0, 0.55, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statsCard}
        >
          <View style={styles.statsTop}>
            <View style={styles.statsLabelRow}>
              <View style={styles.statsIconWrap}>
                <Ionicons name="people" size={16} color={brand.goldDark} />
              </View>
              <Text style={styles.statsLabel}>TOTAL VISITORS</Text>
            </View>
            <View style={styles.statsTrend}>
              <Text style={styles.statsTrendText}>{'\u2191'} 12%</Text>
            </View>
          </View>

          <Text style={styles.statsValue}>12,450</Text>

          <View style={styles.barChart}>
            {BAR_HEIGHTS.map((height, index) => (
              <View key={index} style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      height,
                      backgroundColor: index === BAR_HEIGHTS.length - 1 ? brand.gold : brand.goldLight,
                      opacity: 0.55 + index * 0.06,
                    },
                  ]}
                />
              </View>
            ))}
          </View>
        </LinearGradient>

        <View className="flex-row flex-wrap justify-between mb-6">
          {STATUS_CARDS.map((card) => (
            <View
              key={card.label}
              className="w-[48%] bg-[#EFEFEF] rounded-[18px] px-4 py-4 mb-3"
            >
              <Text className="text-[13px] font-inter-medium text-[#6B6B6B] mb-2">
                {card.label}
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-[28px] font-inter-bold text-black">{card.value}</Text>
                <View
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: card.color }}
                />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.recentHeader}>
          <View>
            <Text style={styles.recentTitle}>Recent Visitors</Text>
            <Text style={styles.recentSub}>Latest leads across all sources</Text>
          </View>
          <TouchableOpacity
            style={styles.viewAllBtn}
            activeOpacity={0.85}
            onPress={() => navigation?.navigate?.('Visitors')}
          >
            <Text style={styles.viewAllText}>View all</Text>
            <ChevronRight size={14} color={brand.goldDark} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        <View style={styles.recentList}>
          {RECENT_VISITORS.map((visitor) => {
            const source = SOURCE_META[visitor.source];
            const SourceIcon = source.Icon;

            return (
              <GlassCard
                key={visitor.id}
                onPress={() =>
                  navigation?.getParent?.()?.navigate?.('VisitorProfile', {
                    visitorId: visitor.id,
                  })
                }
              >
                <View style={[styles.avatarRing, { borderColor: visitor.accent }]}>
                  <View style={styles.avatarInner}>
                    <Text style={styles.avatarText}>{visitor.initial}</Text>
                  </View>
                </View>

                <View style={styles.visitorBody}>
                  <View style={styles.visitorTop}>
                    <Text style={styles.visitorName} numberOfLines={1}>
                      {visitor.name}
                    </Text>
                    <View style={[styles.statusChip, { backgroundColor: visitor.statusBg }]}>
                      <View
                        style={[styles.statusDot, { backgroundColor: visitor.statusText }]}
                      />
                      <Text style={[styles.statusChipText, { color: visitor.statusText }]}>
                        {visitor.status}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.visitorMeta} numberOfLines={1}>
                    {visitor.eventType} · {visitor.city}
                  </Text>

                  <View style={styles.chipRow}>
                    <View style={[styles.sourceChip, { backgroundColor: source.bg }]}>
                      <SourceIcon size={11} color={source.color} strokeWidth={2.25} />
                      <Text style={[styles.sourceChipText, { color: source.color }]}>
                        {source.label}
                      </Text>
                    </View>
                    <Text style={styles.visitorTime}>{visitor.time}</Text>
                  </View>
                </View>
              </GlassCard>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F3EE',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 28,
  },
  statsCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.22)',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#D4AF37',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
      },
      android: { elevation: 3 },
      default: { boxShadow: '0 10px 24px rgba(212,175,55,0.12)' },
    }),
  },
  statsTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statsLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: brand.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  statsLabel: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: brand.body,
    letterSpacing: 1,
  },
  statsTrend: {
    backgroundColor: 'rgba(212, 175, 55, 0.16)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statsTrendText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: brand.goldDark,
  },
  statsValue: {
    fontSize: 36,
    fontFamily: fonts.bold,
    color: brand.heading,
    marginBottom: 18,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 64,
    paddingHorizontal: 2,
  },
  barTrack: {
    width: 28,
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  barFill: {
    width: '100%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  recentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  recentTitle: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: brand.heading,
    letterSpacing: -0.2,
  },
  recentSub: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: brand.body,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: brand.goldMuted,
  },
  viewAllText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: brand.goldDark,
  },
  recentList: {
    gap: 12,
  },
  cardShadow: {
    borderRadius: 22,
    ...Platform.select({
      ios: {
        shadowColor: '#20242F',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.12,
        shadowRadius: 18,
      },
      android: { elevation: 4 },
      default: { boxShadow: '0 12px 28px rgba(32,36,47,0.12)' },
    }),
  },
  cardClip: {
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.55)',
  },
  cardHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  avatarRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  avatarInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(243, 235, 216, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 17,
    fontFamily: fonts.bold,
    color: brand.heading,
  },
  visitorBody: {
    flex: 1,
    minWidth: 0,
  },
  visitorTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 2,
  },
  visitorName: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: brand.heading,
  },
  visitorTime: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: '#8A8578',
    marginLeft: 'auto',
  },
  visitorMeta: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: brand.body,
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  sourceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  sourceChipText: {
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    flexShrink: 0,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusChipText: {
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
});
