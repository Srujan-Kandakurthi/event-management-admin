import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_600SemiBold,
  Roboto_700Bold,
} from '@expo-google-fonts/roboto';
import './global.css';

import { SplashScreen } from './src/screens/SplashScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { OtpScreen } from './src/screens/OtpScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { VisitorsScreen } from './src/screens/VisitorsScreen';
import { VisitorProfileScreen } from './src/screens/VisitorProfileScreen';
import { AddVisitorScreen } from './src/screens/AddVisitorScreen';
import { NotificationsScreen } from './src/screens/NotificationsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AddPlaceholder = () => <View className="flex-1 bg-[#F8F8F8]" />;

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#D4AF37',
        tabBarInactiveTintColor: '#9A9A9A',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#EAEAEA',
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontFamily: 'Roboto_500Medium',
          fontSize: 11,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            Dashboard: focused ? 'grid' : 'grid-outline',
            Visitors: focused ? 'people' : 'people-outline',
            Add: 'add-circle',
            Notifications: focused ? 'notifications' : 'notifications-outline',
            Profile: focused ? 'person' : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Visitors" component={VisitorsScreen} />
      <Tab.Screen
        name="Add"
        component={AddPlaceholder}
        options={{
          title: 'Add',
          tabBarActiveTintColor: '#D4AF37',
        }}
        listeners={({ navigation }) => ({
          tabPress: (event) => {
            event.preventDefault();
            navigation.getParent()?.navigate('AddVisitor');
          },
        })}
      />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_600SemiBold,
    Roboto_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootStack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            animationDuration: 280,
            gestureEnabled: true,
            fullScreenGestureEnabled: true,
            animationTypeForReplace: 'push',
          }}
        >
          <RootStack.Screen
            name="Splash"
            component={SplashScreen}
            options={{ animation: 'fade', gestureEnabled: false }}
          />
          <RootStack.Screen
            name="Login"
            component={LoginScreen}
            options={{ animation: 'fade', gestureEnabled: false }}
          />
          <RootStack.Screen name="Otp" component={OtpScreen} />
          <RootStack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{ animation: 'fade', gestureEnabled: false }}
          />
          <RootStack.Screen name="VisitorProfile" component={VisitorProfileScreen} />
          <RootStack.Screen
            name="AddVisitor"
            component={AddVisitorScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
          <RootStack.Screen name="Settings" component={SettingsScreen} />
        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
