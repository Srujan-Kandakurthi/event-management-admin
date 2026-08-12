import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader } from '../components/ScreenHeader';
import { VISITORS, statusStyles } from '../data/visitors';

type VisitorProfileScreenProps = {
  navigation: any;
  route: { params?: { visitorId?: string } };
};

const ACTIVITIES = [
  {
    id: '1',
    time: 'Today, 11:30 AM',
    text: 'Marked as Interested',
    highlight: true,
  },
  {
    id: '2',
    time: 'Today, 11:15 AM',
    text: 'Contacted by Alex.',
    highlight: false,
  },
  {
    id: '3',
    time: 'Today, 10:30 AM',
    text: 'Enquiry submitted via Website.',
    highlight: false,
    icon: 'globe-outline' as const,
  },
];

export const VisitorProfileScreen = ({ navigation, route }: VisitorProfileScreenProps) => {
  const visitor =
    VISITORS.find((item) => item.id === route.params?.visitorId) || VISITORS[0];
  const styles = statusStyles[visitor.status];

  const openCall = () => Linking.openURL(`tel:${visitor.phone.replace(/\s/g, '')}`);
  const openWhatsApp = () =>
    Linking.openURL(`https://wa.me/${visitor.phone.replace(/\D/g, '')}`);
  const openEmail = () =>
    Linking.openURL(`mailto:${visitor.name.split(' ')[0].toLowerCase()}@example.com`);

  const actions = [
    { label: 'Call', icon: 'call' as const, bg: '#E8E4F8', color: '#5B4B8A', onPress: openCall },
    {
      label: 'WhatsApp',
      icon: 'logo-whatsapp' as const,
      bg: '#E4F6EA',
      color: '#1F9D57',
      onPress: openWhatsApp,
    },
    { label: 'Email', icon: 'mail' as const, bg: '#F8EBD8', color: '#C07A2C', onPress: openEmail },
    {
      label: 'Status',
      icon: 'pencil' as const,
      bg: '#EFEFEF',
      color: '#555',
      onPress: () => undefined,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#F8F8F8]" edges={['top', 'bottom']}>
      <ScreenHeader
        title="Visitor Profile"
        onBack={() => navigation.goBack()}
        onProfilePress={() => navigation.navigate('MainTabs', { screen: 'Profile' })}
      />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-5 pb-28"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center mb-5">
          <Image
            source={{
              uri:
                visitor.avatar ||
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
            }}
            className="w-24 h-24 rounded-full bg-[#E5E5E5] mb-3"
          />
          <Text className="text-[22px] font-inter-bold text-black mb-1">{visitor.name}</Text>
          <View className="flex-row items-center mb-3">
            <Ionicons name="call-outline" size={14} color="#8A8A8A" />
            <Text className="text-[13px] font-inter text-[#666] ml-1.5">{visitor.phone}</Text>
          </View>
          <View className="flex-row gap-2">
            <View className="rounded-full px-3 py-1.5" style={{ backgroundColor: styles.bg }}>
              <Text className="text-[12px] font-inter-semibold" style={{ color: styles.text }}>
                {visitor.status}
              </Text>
            </View>
            {visitor.highValue && (
              <View className="rounded-full px-3 py-1.5 bg-[#F8EBD8]">
                <Text className="text-[12px] font-inter-semibold text-[#9A6B1F]">High Value</Text>
              </View>
            )}
          </View>
        </View>

        <View className="bg-white rounded-[22px] px-3 py-4 mb-4 flex-row justify-between border border-[#F0F0F0]">
          {actions.map((action) => (
            <TouchableOpacity key={action.label} className="items-center flex-1" onPress={action.onPress}>
              <View
                className="w-12 h-12 rounded-full items-center justify-center mb-2"
                style={{ backgroundColor: action.bg }}
              >
                <Ionicons name={action.icon} size={18} color={action.color} />
              </View>
              <Text className="text-[11px] font-inter-medium text-[#666]">{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="bg-white rounded-[24px] overflow-hidden mb-5 border border-[#F0F0F0]">
          <View className="relative">
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=400&fit=crop',
              }}
              className="w-full h-40"
              resizeMode="cover"
            />
            <View className="absolute left-4 bottom-4 flex-row items-center">
              <View className="w-9 h-9 rounded-full bg-white items-center justify-center mr-2">
                <Ionicons name="heart" size={16} color="#6A4C93" />
              </View>
              <Text className="text-[15px] font-inter-semibold text-white">
                {visitor.eventType} Enquiry
              </Text>
            </View>
          </View>

          <View className="flex-row flex-wrap p-4">
            {[
              { label: 'Date', value: visitor.date, icon: 'calendar-outline' as const },
              { label: 'Location', value: visitor.city, icon: 'location-outline' as const },
              { label: 'Guests', value: visitor.guests, icon: 'people-outline' as const },
              { label: 'Budget', value: visitor.budget, icon: 'cash-outline' as const },
            ].map((item) => (
              <View key={item.label} className="w-1/2 mb-4">
                <View className="flex-row items-center mb-1">
                  <Ionicons name={item.icon} size={13} color="#8A8A8A" />
                  <Text className="text-[11px] font-inter text-[#8A8A8A] ml-1">{item.label}</Text>
                </View>
                <Text className="text-[15px] font-inter-semibold text-black">{item.value}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-[17px] font-inter-semibold text-black">Activity</Text>
          <TouchableOpacity>
            <Text className="text-[13px] font-inter-semibold text-black">+ Add Note</Text>
          </TouchableOpacity>
        </View>

        <View className="pl-2">
          {ACTIVITIES.map((item, index) => (
            <View key={item.id} className="flex-row mb-4">
              <View className="items-center mr-3">
                <View className="w-2.5 h-2.5 rounded-full bg-[#C8C8C8] mt-1.5" />
                {index < ACTIVITIES.length - 1 && (
                  <View className="w-[1.5px] flex-1 bg-[#E0E0E0] mt-1" />
                )}
              </View>
              <View className="flex-1 pb-1">
                <Text className="text-[11px] font-inter text-[#9A9A9A] mb-1.5">{item.time}</Text>
                <View
                  className={`rounded-2xl px-3.5 py-3 ${
                    item.highlight ? 'bg-[#EDE7F6]' : 'bg-white border border-[#EFEFEF]'
                  }`}
                >
                  <View className="flex-row items-center">
                    {item.icon && (
                      <Ionicons name={item.icon} size={14} color="#666" style={{ marginRight: 6 }} />
                    )}
                    <Text className="text-[13px] font-inter text-[#333] flex-1">{item.text}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View className="absolute left-5 right-5 bottom-6">
        <TouchableOpacity
          className="bg-[#D4AF37] rounded-xl py-4 flex-row items-center justify-center"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.2,
            shadowRadius: 10,
            elevation: 4,
          }}
        >
          <Ionicons name="calendar-outline" size={18} color="#1A1E2E" />
          <Text className="text-[#1A1E2E] text-[15px] font-inter-bold ml-2">Schedule Follow-up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
