import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';

const STATUS_CARDS = [
  { label: 'New', value: '32', color: '#F5A623' },
  { label: 'Interested', value: '18', color: '#2ECC71' },
  { label: 'Pending', value: '27', color: '#F1C40F' },
  { label: 'Not Interested', value: '5', color: '#E74C3C' },
];

const BAR_HEIGHTS = [28, 46, 34, 58, 40, 52, 36];

const RECENT_VISITORS = [
  {
    id: '1',
    initial: 'R',
    name: 'Rahul Sharma',
    meta: 'Wedding • Hyderabad',
    time: '10m ago',
    status: 'Interested',
    statusBg: '#E8F8EF',
    statusText: '#1F9D57',
  },
  {
    id: '2',
    initial: 'P',
    name: 'Priya Singh',
    meta: 'Corporate • Bangalore',
    time: '1h ago',
    status: 'Pending',
    statusBg: '#F8F0E4',
    statusText: '#C07A2C',
  },
];

type DashboardScreenProps = {
  navigation?: any;
};

export const DashboardScreen = ({ navigation }: DashboardScreenProps) => {
  return (
    <SafeAreaView className="flex-1 bg-[#F8F8F8]" edges={['top']}>
      <AppHeader onProfilePress={() => navigation?.navigate?.('Profile')} />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-5 pb-6"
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

        {/* Total visitors card */}
        <View
          className="bg-[#1A1E2E] rounded-[24px] p-5 mb-4 overflow-hidden"
          style={{
            shadowColor: '#1A1E2E',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.25,
            shadowRadius: 16,
            elevation: 6,
          }}
        >
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <Ionicons name="people" size={18} color="#F5F0E8" />
              <Text className="text-[12px] font-inter-semibold text-white tracking-[1px] ml-2">
                TOTAL VISITORS
              </Text>
            </View>
            <Text className="text-[13px] font-inter-semibold text-[#C9B6F2]">{'\u2191'} 12%</Text>
          </View>

          <Text className="text-[36px] font-inter-bold text-white mb-5">12,450</Text>

          <View className="flex-row items-end justify-between h-16 px-1">
            {BAR_HEIGHTS.map((height, index) => (
              <View
                key={index}
                className="w-7 rounded-t-md bg-[#C9B6F2]"
                style={{ height, opacity: 0.55 + index * 0.05 }}
              />
            ))}
          </View>
        </View>

        {/* Status grid */}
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

        {/* Recent visitors */}
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-[18px] font-inter-semibold text-black">Recent Visitors</Text>
          <TouchableOpacity
            className="flex-row items-center"
            onPress={() => navigation?.navigate?.('Visitors')}
          >
            <Text className="text-[12px] font-inter-semibold text-[#7A7A7A] tracking-[0.5px]">
              VIEW ALL
            </Text>
            <Ionicons name="arrow-forward" size={14} color="#7A7A7A" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>

        {RECENT_VISITORS.map((visitor) => (
          <TouchableOpacity
            key={visitor.id}
            activeOpacity={0.9}
            onPress={() =>
              navigation?.getParent?.()?.navigate?.('VisitorProfile', {
                visitorId: visitor.id,
              })
            }
            className="bg-white rounded-[20px] px-4 py-4 mb-3 flex-row items-center border border-[#F0F0F0]"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.04,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <View className="w-12 h-12 rounded-full bg-[#E8E8E8] items-center justify-center mr-3">
              <Text className="text-[18px] font-inter-bold text-[#555]">{visitor.initial}</Text>
            </View>

            <View className="flex-1 mr-2">
              <Text className="text-[15px] font-inter-semibold text-black mb-0.5">
                {visitor.name}
              </Text>
              <Text className="text-[12px] font-inter text-[#8A8A8A]">{visitor.meta}</Text>
              <Text className="text-[11px] font-inter text-[#B0B0B0] mt-1">{visitor.time}</Text>
            </View>

            <View
              className="rounded-full px-3 py-1.5"
              style={{ backgroundColor: visitor.statusBg }}
            >
              <Text
                className="text-[11px] font-inter-semibold"
                style={{ color: visitor.statusText }}
              >
                {visitor.status}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
