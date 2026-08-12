import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type ScreenHeaderProps = {
  title: string;
  onBack?: () => void;
  onProfilePress?: () => void;
  showBack?: boolean;
};

export const ScreenHeader = ({
  title,
  onBack,
  onProfilePress,
  showBack = true,
}: ScreenHeaderProps) => {
  return (
    <View className="flex-row items-center justify-between px-5 pt-2 pb-4 border-b border-[#EAEAEA] bg-white">
      {showBack ? (
        <TouchableOpacity
          className="w-9 h-9 items-center justify-center"
          onPress={onBack}
          hitSlop={8}
        >
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
      ) : (
        <View className="w-9" />
      )}

      <Text className="text-[17px] font-inter-semibold text-black">{title}</Text>

      <TouchableOpacity
        className="w-9 h-9 rounded-full bg-black items-center justify-center"
        activeOpacity={0.8}
        onPress={onProfilePress}
      >
        <Ionicons name="person" size={16} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};
