import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';

type SettingsScreenProps = {
  navigation: any;
};

export const SettingsScreen = ({ navigation }: SettingsScreenProps) => {
  const [leadAlerts, setLeadAlerts] = useState(true);
  const [followUps, setFollowUps] = useState(true);
  const [statusUpdates, setStatusUpdates] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const Section = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <View className="mb-5">
      <Text className="text-[12px] font-inter-bold text-[#8A8A8A] tracking-[1px] mb-2 ml-1">
        {title}
      </Text>
      <View className="bg-white rounded-[22px] px-4 border border-[#F0F0F0]">{children}</View>
    </View>
  );

  const ToggleRow = ({
    icon,
    title,
    description,
    value,
    onValueChange,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
    value: boolean;
    onValueChange: (v: boolean) => void;
  }) => (
    <View className="flex-row items-center py-3.5 border-b border-[#F5F5F5]">
      <View className="w-10 h-10 rounded-full bg-[#EFEFEF] items-center justify-center mr-3">
        <Ionicons name={icon} size={18} color="#555" />
      </View>
      <View className="flex-1 mr-3">
        <Text className="text-[15px] font-inter-medium text-black mb-0.5">{title}</Text>
        <Text className="text-[12px] font-inter text-[#8A8A8A]">{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#E0E0E0', true: '#111' }}
        thumbColor="#fff"
      />
    </View>
  );

  const LinkRow = ({
    icon,
    title,
    value,
    danger = false,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    value?: string;
    danger?: boolean;
  }) => (
    <TouchableOpacity className="flex-row items-center py-3.5 border-b border-[#F5F5F5]">
      <View
        className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
          danger ? 'bg-[#FDECEC]' : 'bg-[#EFEFEF]'
        }`}
      >
        <Ionicons name={icon} size={18} color={danger ? '#C0392B' : '#555'} />
      </View>
      <Text
        className={`flex-1 text-[15px] font-inter-medium ${
          danger ? 'text-[#C0392B]' : 'text-black'
        }`}
      >
        {title}
      </Text>
      {value ? (
        <View className="bg-[#EFEFEF] rounded-full px-2.5 py-1 mr-2">
          <Text className="text-[11px] font-inter-medium text-[#666]">{value}</Text>
        </View>
      ) : null}
      {!danger && <Ionicons name="chevron-forward" size={18} color="#B0B0B0" />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F8F8F8]" edges={['top', 'bottom']}>
      <AppHeader onProfilePress={() => navigation.navigate('MainTabs', { screen: 'Profile' })} />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-[28px] font-inter-bold text-black mb-1">Settings</Text>
        <Text className="text-[14px] font-inter text-[#7A7A7A] mb-6">
          Manage your preferences.
        </Text>

        <Section title="NOTIFICATIONS">
          <ToggleRow
            icon="flash-outline"
            title="New Lead Alerts"
            description="Get notified for every new enquiry"
            value={leadAlerts}
            onValueChange={setLeadAlerts}
          />
          <ToggleRow
            icon="alarm-outline"
            title="Follow-up Reminders"
            description="Reminders for scheduled calls"
            value={followUps}
            onValueChange={setFollowUps}
          />
          <ToggleRow
            icon="sync-outline"
            title="Status Updates"
            description="When a lead status changes"
            value={statusUpdates}
            onValueChange={setStatusUpdates}
          />
        </Section>

        <Section title="SECURITY">
          <LinkRow icon="lock-closed-outline" title="Change Password" />
          <LinkRow icon="shield-checkmark-outline" title="Two-Factor Auth" value="Off" />
        </Section>

        <Section title="DISPLAY">
          <ToggleRow
            icon="moon-outline"
            title="Dark Mode"
            description="Use dark appearance"
            value={darkMode}
            onValueChange={setDarkMode}
          />
          <LinkRow icon="language-outline" title="Language" value="English" />
        </Section>

        <Section title="APP INFO">
          <View className="flex-row items-center py-3.5 border-b border-[#F5F5F5]">
            <View className="w-10 h-10 rounded-full bg-[#EFEFEF] items-center justify-center mr-3">
              <Ionicons name="information-circle-outline" size={18} color="#555" />
            </View>
            <Text className="flex-1 text-[15px] font-inter-medium text-black">Version</Text>
            <Text className="text-[13px] font-inter text-[#8A8A8A]">1.0.0</Text>
          </View>
          <LinkRow icon="trash-outline" title="Clear Cache" danger />
        </Section>

        <Text className="text-center text-[12px] font-inter text-[#9A9A9A] mt-2">
          Midnight & Muse Design System
        </Text>
        <Text className="text-center text-[11px] font-inter text-[#B0B0B0] mt-1">
          © 2024 Evently Inc.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};
