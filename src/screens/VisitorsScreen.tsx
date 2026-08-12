import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { VISITORS, Visitor, VisitorStatus, statusStyles } from '../data/visitors';

const FILTERS: Array<'All Visitors' | VisitorStatus> = [
  'All Visitors',
  'New',
  'Interested',
  'Pending',
];

type VisitorsScreenProps = {
  navigation: any;
};

export const VisitorsScreen = ({ navigation }: VisitorsScreenProps) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All Visitors');

  const data = useMemo(() => {
    return VISITORS.filter((visitor) => {
      const matchesFilter = filter === 'All Visitors' || visitor.status === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        visitor.name.toLowerCase().includes(q) ||
        visitor.phone.toLowerCase().includes(q) ||
        visitor.city.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const openCall = (phone: string) => {
    Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);
  };

  const openWhatsApp = (phone: string) => {
    const digits = phone.replace(/\D/g, '');
    Linking.openURL(`https://wa.me/${digits}`);
  };

  const renderCard = ({ item }: { item: Visitor }) => {
    const styles = statusStyles[item.status];
    const isWedding = item.eventType === 'Wedding';

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => navigation.navigate('VisitorProfile', { visitorId: item.id })}
        className="bg-white rounded-[22px] p-4 mb-4 border border-[#F0F0F0]"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 2,
        }}
      >
        <View className="flex-row items-center mb-3">
          <View className="relative mr-3">
            <View className="w-12 h-12 rounded-full bg-[#E8E8E8] items-center justify-center">
              <Text className="text-[18px] font-inter-bold text-[#555]">{item.initial}</Text>
            </View>
            <View
              className="absolute right-0 bottom-0 w-3 h-3 rounded-full border-2 border-white"
              style={{ backgroundColor: styles.dot }}
            />
          </View>

          <View className="flex-1">
            <Text className="text-[16px] font-inter-bold text-black">{item.name}</Text>
            <Text className="text-[11px] font-inter-medium text-[#8A8A8A] mt-0.5">
              • {item.source}
            </Text>
          </View>

          <Text className="text-[12px] font-inter text-[#B0B0B0]">{item.time}</Text>
        </View>

        <View className="bg-[#F5F5F5] rounded-[18px] p-3.5 mb-3">
          <View className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center flex-1 mr-2">
              <View
                className={`w-9 h-9 rounded-full items-center justify-center mr-2.5 ${
                  isWedding ? 'bg-[#EDE7F6]' : 'bg-[#E8E8E8]'
                }`}
              >
                <Ionicons
                  name={isWedding ? 'heart' : 'business'}
                  size={16}
                  color={isWedding ? '#6A4C93' : '#555'}
                />
              </View>
              <Text className="text-[14px] font-inter-semibold text-black">
                {item.eventType} Event
              </Text>
            </View>

            <View className="rounded-full px-3 py-1" style={{ backgroundColor: styles.pillBg }}>
              <Text className="text-[11px] font-inter-semibold" style={{ color: styles.pillText }}>
                {item.status === 'New' ? 'New Lead' : item.status}
              </Text>
            </View>
          </View>

          <View className="flex-row">
            <View className="flex-1 flex-row items-center">
              <Ionicons name="location-outline" size={14} color="#8A8A8A" />
              <Text className="text-[12px] font-inter text-[#666] ml-1">{item.city}</Text>
            </View>
            <View className="flex-1 flex-row items-center">
              <Ionicons name="calendar-outline" size={14} color="#8A8A8A" />
              <Text className="text-[12px] font-inter text-[#666] ml-1">{item.date}</Text>
            </View>
          </View>
        </View>

        <View className="flex-row gap-3">
          <TouchableOpacity
            className="flex-1 bg-[#D4AF37] rounded-full py-3.5 flex-row items-center justify-center"
            onPress={() => openCall(item.phone)}
          >
            <Ionicons name="call" size={15} color="#1A1E2E" />
            <Text className="text-[#1A1E2E] text-[13px] font-inter-semibold ml-2">Call Now</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-1 bg-[#E8EEF4] rounded-full py-3.5 flex-row items-center justify-center"
            onPress={() => openWhatsApp(item.phone)}
          >
            <Ionicons name="logo-whatsapp" size={16} color="#111" />
            <Text className="text-black text-[13px] font-inter-semibold ml-2">WhatsApp</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F8F8]" edges={['top']}>
      <AppHeader onProfilePress={() => navigation.navigate('Profile')} />

      <View className="px-5 pt-4 pb-2">
        <View className="flex-row items-center bg-[#EFEFEF] rounded-full px-4 py-3 mb-3">
          <Ionicons name="search" size={18} color="#8A8A8A" />
          <TextInput
            className="flex-1 ml-2 text-[14px] font-inter text-black"
            placeholder="Search by name, phone..."
            placeholderTextColor="#A0A0A0"
            value={query}
            onChangeText={setQuery}
          />
          <Ionicons name="options-outline" size={18} color="#555" />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-1">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <TouchableOpacity
                key={item}
                onPress={() => setFilter(item)}
                className={`rounded-full px-4 py-2 mr-2 ${active ? 'bg-[#D4AF37]' : 'bg-[#EFEFEF]'}`}
              >
                <Text
                  className={`text-[13px] font-inter-medium ${
                    active ? 'text-[#1A1E2E]' : 'text-[#444]'
                  }`}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerClassName="px-5 pt-2 pb-6"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center py-16">
            <Text className="text-[15px] font-inter text-[#8A8A8A]">No visitors found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};
