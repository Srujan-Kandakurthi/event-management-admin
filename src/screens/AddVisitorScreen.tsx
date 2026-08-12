import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader } from '../components/ScreenHeader';

type AddVisitorScreenProps = {
  navigation: any;
};

const EVENT_TYPES = ['Wedding', 'Corporate', 'Birthday', 'Other'];
const STATUSES = ['New', 'Interested', 'Pending'];

export const AddVisitorScreen = ({ navigation }: AddVisitorScreenProps) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');
  const [eventType, setEventType] = useState('Wedding');
  const [status, setStatus] = useState('New');

  const Field = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType = 'default' as any,
    multiline = false,
  }: {
    label: string;
    value: string;
    onChangeText: (v: string) => void;
    placeholder: string;
    keyboardType?: any;
    multiline?: boolean;
  }) => (
    <View className="mb-4">
      <Text className="text-[13px] font-inter-medium text-[#555] mb-2 ml-1">{label}</Text>
      <TextInput
        className={`bg-[#F3F3F3] rounded-2xl px-4 text-[15px] font-inter text-black ${
          multiline ? 'py-3.5 min-h-[100px]' : 'py-3.5'
        }`}
        placeholder={placeholder}
        placeholderTextColor="#A8A8A8"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      <ScreenHeader
        title="Add Event"
        onBack={() => navigation.goBack()}
        onProfilePress={() => navigation.navigate('MainTabs', { screen: 'Profile' })}
      />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-5 pt-6 pb-8"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text className="text-[28px] font-inter-bold text-black mb-1">Add New Visitor</Text>
          <Text className="text-[14px] font-inter text-[#7A7A7A] mb-6">
            Enter details to log a new inquiry.
          </Text>

          <Field
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="e.g. Rahul Sharma"
          />
          <Field
            label="Mobile Number"
            value={phone}
            onChangeText={setPhone}
            placeholder="98765 43210"
            keyboardType="phone-pad"
          />
          <Field
            label="City"
            value={city}
            onChangeText={setCity}
            placeholder="Hyderabad"
          />

          <Text className="text-[13px] font-inter-medium text-[#555] mb-2 ml-1">Event Type</Text>
          <View className="flex-row flex-wrap mb-4">
            {EVENT_TYPES.map((type) => {
              const active = eventType === type;
              return (
                <TouchableOpacity
                  key={type}
                  onPress={() => setEventType(type)}
                  className={`rounded-full px-4 py-2 mr-2 mb-2 ${
                    active ? 'bg-[#D4AF37]' : 'bg-[#F3F3F3]'
                  }`}
                >
                  <Text
                    className={`text-[13px] font-inter-medium ${
                      active ? 'text-[#1A1E2E]' : 'text-[#444]'
                    }`}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Field
            label="Event Date"
            value={date}
            onChangeText={setDate}
            placeholder="25 Dec 2026"
          />
          <Field
            label="Guests"
            value={guests}
            onChangeText={setGuests}
            placeholder="500"
            keyboardType="number-pad"
          />
          <Field
            label="Budget"
            value={budget}
            onChangeText={setBudget}
            placeholder="₹5,00,000"
          />

          <Text className="text-[13px] font-inter-medium text-[#555] mb-2 ml-1">Status</Text>
          <View className="flex-row flex-wrap mb-4">
            {STATUSES.map((item) => {
              const active = status === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setStatus(item)}
                  className={`rounded-full px-4 py-2 mr-2 mb-2 ${
                    active ? 'bg-[#D4AF37]' : 'bg-[#F3F3F3]'
                  }`}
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
          </View>

          <Field
            label="Notes"
            value={notes}
            onChangeText={setNotes}
            placeholder="Any additional details..."
            multiline
          />

          <TouchableOpacity
            className="bg-[#D4AF37] rounded-xl py-4 flex-row items-center justify-center mt-2"
            style={{
              shadowColor: '#D4AF37',
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 4,
            }}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="checkmark" size={18} color="#1A1E2E" />
            <Text className="text-[#1A1E2E] text-[15px] font-inter-bold ml-2">Save Visitor</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
