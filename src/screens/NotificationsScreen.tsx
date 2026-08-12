import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';

type NotificationItem = {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  iconColor: string;
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    title: 'New lead received',
    body: 'Rahul Sharma submitted a Wedding enquiry from Hyderabad.',
    time: '10m ago',
    unread: true,
    icon: 'person-add-outline',
    iconBg: '#EDE7F6',
    iconColor: '#6A4C93',
  },
  {
    id: '2',
    title: 'Follow-up reminder',
    body: 'Call Priya Singh about Corporate event in Bangalore.',
    time: '1h ago',
    unread: true,
    icon: 'alarm-outline',
    iconBg: '#F8EBD8',
    iconColor: '#C07A2C',
  },
  {
    id: '3',
    title: 'Status updated',
    body: 'Amit Patel was marked as New lead.',
    time: '3h ago',
    unread: true,
    icon: 'checkmark-circle-outline',
    iconBg: '#E4F6EA',
    iconColor: '#1F9D57',
  },
  {
    id: '4',
    title: 'Message from team',
    body: 'Alex shared notes on Rohan Sharma enquiry.',
    time: 'Yesterday',
    unread: false,
    icon: 'chatbubble-outline',
    iconBg: '#EFEFEF',
    iconColor: '#555',
  },
];

type NotificationsScreenProps = {
  navigation: any;
};

export const NotificationsScreen = ({ navigation }: NotificationsScreenProps) => {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const unreadCount = items.filter((item) => item.unread).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F8F8]" edges={['top']}>
      <AppHeader onProfilePress={() => navigation.navigate('Profile')} />

      <View className="px-5 pt-5 pb-2">
        <View className="flex-row items-start justify-between mb-4">
          <View className="flex-1 mr-3">
            <Text className="text-[28px] font-inter-bold text-black mb-1">Notifications</Text>
            <Text className="text-[14px] font-inter text-[#7A7A7A]">
              You have {unreadCount} unread message{unreadCount === 1 ? '' : 's'}
            </Text>
          </View>
          <TouchableOpacity
            className="w-10 h-10 rounded-full bg-[#EFEFEF] items-center justify-center"
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={18} color="#333" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="flex-row items-center justify-end mb-2" onPress={markAllRead}>
          <Ionicons name="checkmark-done" size={16} color="#555" />
          <Text className="text-[13px] font-inter-medium text-[#555] ml-1.5">Mark all as read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerClassName="px-5 pb-6"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              setItems((prev) =>
                prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
              )
            }
            className={`rounded-[20px] p-4 mb-3 flex-row border ${
              item.unread ? 'bg-white border-[#EDE7F6]' : 'bg-[#F3F3F3] border-transparent'
            }`}
          >
            <View
              className="w-11 h-11 rounded-full items-center justify-center mr-3"
              style={{ backgroundColor: item.iconBg }}
            >
              <Ionicons name={item.icon} size={18} color={item.iconColor} />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center justify-between mb-1">
                <Text className="text-[14px] font-inter-semibold text-black flex-1 mr-2">
                  {item.title}
                </Text>
                {item.unread && <View className="w-2 h-2 rounded-full bg-[#6A4C93]" />}
              </View>
              <Text className="text-[13px] font-inter text-[#666] leading-5 mb-2">{item.body}</Text>
              <Text className="text-[11px] font-inter text-[#9A9A9A]">{item.time}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center py-20">
            <Text className="text-[15px] font-inter text-[#8A8A8A]">No notifications yet</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};
