import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';

type ProfileScreenProps = {
  navigation: any;
};

const STATS = [
  { label: 'Leads', value: '142', accent: false },
  { label: 'Conversion', value: '68%', accent: false },
  { label: 'Active', value: '12', accent: true },
];

const ACCOUNT_ITEMS = [
  {
    label: 'Business Information',
    icon: 'business-outline' as const,
    bg: '#E4ECF8',
    color: '#3B6EA8',
    route: 'Settings',
  },
  {
    label: 'Team Management',
    icon: 'people-outline' as const,
    bg: '#F8E8DC',
    color: '#C07A2C',
    route: 'Settings',
  },
  {
    label: 'Notification Settings',
    icon: 'notifications-outline' as const,
    bg: '#EFEFEF',
    color: '#555',
    route: 'Settings',
  },
];

const MORE_ITEMS = [
  {
    label: 'Help & Support',
    icon: 'help-circle-outline' as const,
    bg: '#EFEFEF',
    color: '#555',
  },
  {
    label: 'Terms & Privacy',
    icon: 'document-text-outline' as const,
    bg: '#EFEFEF',
    color: '#555',
  },
];

export const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  const renderRow = (
    item: { label: string; icon: keyof typeof Ionicons.glyphMap; bg: string; color: string },
    onPress?: () => void
  ) => (
    <TouchableOpacity
      key={item.label}
      className="flex-row items-center py-3.5"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        className="w-10 h-10 rounded-xl items-center justify-center mr-3"
        style={{ backgroundColor: item.bg }}
      >
        <Ionicons name={item.icon} size={18} color={item.color} />
      </View>
      <Text className="flex-1 text-[15px] font-inter-medium text-black">{item.label}</Text>
      <Ionicons name="chevron-forward" size={18} color="#B0B0B0" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F8F8F8]" edges={['top']}>
      <AppHeader onProfilePress={() => undefined} />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center mb-6">
          <View className="relative mb-3">
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
              }}
              className="w-28 h-28 rounded-full bg-[#E5E5E5]"
            />
            <TouchableOpacity className="absolute right-0 bottom-0 w-8 h-8 rounded-full bg-black items-center justify-center border-2 border-[#F8F8F8]">
              <Ionicons name="pencil" size={13} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text className="text-[24px] font-inter-bold text-black mb-1">Alex Davies</Text>
          <Text className="text-[14px] font-inter text-[#7A7A7A]">Senior Event Manager</Text>
        </View>

        <View className="flex-row bg-[#EFEFEF] rounded-[20px] p-2 mb-6">
          {STATS.map((stat) => (
            <View key={stat.label} className="flex-1 bg-white rounded-[16px] py-3 mx-1 items-center">
              <Text
                className={`text-[20px] font-inter-bold mb-0.5 ${
                  stat.accent ? 'text-[#D4A017]' : 'text-black'
                }`}
              >
                {stat.value}
              </Text>
              <Text className="text-[12px] font-inter text-[#7A7A7A]">{stat.label}</Text>
            </View>
          ))}
        </View>

        <Text className="text-[12px] font-inter-bold text-[#8A8A8A] tracking-[1px] mb-2 ml-1">
          ACCOUNT
        </Text>
        <View className="bg-white rounded-[22px] px-4 mb-5 border border-[#F0F0F0]">
          {ACCOUNT_ITEMS.map((item) =>
            renderRow(item, () => navigation.navigate(item.route))
          )}
        </View>

        <Text className="text-[12px] font-inter-bold text-[#8A8A8A] tracking-[1px] mb-2 ml-1">
          MORE
        </Text>
        <View className="bg-white rounded-[22px] px-4 mb-6 border border-[#F0F0F0]">
          {MORE_ITEMS.map((item) => renderRow(item))}
        </View>

        <TouchableOpacity
          className="bg-[#FDECEC] rounded-2xl py-4 flex-row items-center justify-center"
          onPress={() => navigation.getParent()?.replace('Login')}
        >
          <Ionicons name="log-out-outline" size={18} color="#C0392B" />
          <Text className="text-[15px] font-inter-semibold text-[#C0392B] ml-2">Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
