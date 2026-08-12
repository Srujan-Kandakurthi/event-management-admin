import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type BottomNavTab = 'dashboard' | 'visitors' | 'add' | 'notifications' | 'profile';

type BottomNavProps = {
  active?: BottomNavTab;
  onPress?: (tab: BottomNavTab) => void;
};

export const BottomNav = ({ active = 'dashboard', onPress }: BottomNavProps) => {
  const iconColor = (tab: BottomNavTab) => (active === tab ? '#111' : '#222');

  return (
    <View className="bg-white border-t border-[#EAEAEA] px-6 pt-3 pb-2">
      <View className="flex-row items-end justify-between">
        <TouchableOpacity
          className="items-center justify-center w-11 h-11"
          onPress={() => onPress?.('dashboard')}
        >
          <Ionicons name="grid-outline" size={22} color={iconColor('dashboard')} />
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center justify-center w-11 h-11"
          onPress={() => onPress?.('visitors')}
        >
          <Ionicons name="people-outline" size={24} color={iconColor('visitors')} />
        </TouchableOpacity>

        <TouchableOpacity
          className="w-[56px] h-[56px] rounded-full bg-[#FFD59A] items-center justify-center -mt-5"
          style={{
            shadowColor: '#E8A84A',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.35,
            shadowRadius: 8,
            elevation: 6,
          }}
          activeOpacity={0.85}
          onPress={() => onPress?.('add')}
        >
          <Ionicons name="add" size={30} color="#1A1208" />
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center justify-center w-11 h-11"
          onPress={() => onPress?.('notifications')}
        >
          <Ionicons
            name={active === 'notifications' ? 'notifications' : 'notifications-outline'}
            size={24}
            color={iconColor('notifications')}
          />
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center justify-center w-11 h-11"
          onPress={() => onPress?.('profile')}
        >
          <View
            className={`w-7 h-7 rounded-full border-[1.5px] items-center justify-center ${
              active === 'profile' ? 'border-black bg-black' : 'border-black'
            }`}
          >
            <Ionicons
              name="person-outline"
              size={16}
              color={active === 'profile' ? '#fff' : '#222'}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
