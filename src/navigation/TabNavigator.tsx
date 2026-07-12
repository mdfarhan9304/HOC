import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Platform, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop, RadialGradient, Circle } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
import HomeScreen from '../screens/Home/HomeScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

type IconName = keyof TabParamList;
const ICONS: Record<IconName, { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
};

function TabIcon({ name, focused, color }: { name: IconName; focused: boolean; color: string }) {
  return (
    <View style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
      {/* Micro-detailing: Radial Neon Glow */}
      {focused && (
        <View style={{ position: 'absolute', top: -10, left: -6 }}>
          <Svg width="60" height="60" viewBox="0 0 60 60">
            <Defs>
              <RadialGradient id="iconGlow" cx="50%" cy="50%" rx="50%" ry="50%">
                <Stop offset="0%" stopColor="#00B4D8" stopOpacity="0.45" />
                <Stop offset="40%" stopColor="#00B4D8" stopOpacity="0.15" />
                <Stop offset="100%" stopColor="#00B4D8" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Circle cx="30" cy="30" r="30" fill="url(#iconGlow)" />
          </Svg>
        </View>
      )}
      
      <Ionicons
        name={focused ? ICONS[name].active : ICONS[name].inactive}
        size={24}
        color={color}
        style={
          focused
            ? {
                shadowColor: '#00B4D8',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.8,
                shadowRadius: 10,
              }
            : undefined
        }
      />
    </View>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => (
          <TabIcon name={route.name as IconName} focused={focused} color={color} />
        ),
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingTop: 20,
          paddingBottom: Platform.OS === 'ios' ? 24 : 10,
          height: Platform.OS === 'ios' ? 105 : 100,
          borderTopWidth: 0,
          elevation: 0,
          backgroundColor: 'transparent',
        },
        tabBarBackground: () => (
          <View style={{ flex: 1 }}>
            {/* Custom SVG Curved Background */}
            <Svg width={SCREEN_WIDTH} height={Platform.OS === 'ios' ? 105 : 100} viewBox={`0 0 ${SCREEN_WIDTH} ${Platform.OS === 'ios' ? 105 : 100}`}>
              <Defs>
                <SvgLinearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <Stop offset="0%" stopColor="rgba(18,18,42,1)" />
                  <Stop offset="30%" stopColor="#00B4D8" />
                  <Stop offset="100%" stopColor="rgba(18,18,42,1)" />
                </SvgLinearGradient>
              </Defs>
              <Path
                // Gentler curve: starts at y=15, peaks gently near y=5
                d={`M -5 15 Q ${SCREEN_WIDTH / 2} -5 ${SCREEN_WIDTH + 5} 15 L ${SCREEN_WIDTH + 5} 130 L -5 130 Z`}
                fill="rgba(18, 18, 42, 0.98)"
                stroke="url(#glowGrad)"
                strokeWidth={3}
              />
            </Svg>
          </View>
        ),
        tabBarActiveTintColor: '#00B4D8',
        tabBarInactiveTintColor: '#6B6B8A',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          letterSpacing: 0.3,
          marginBottom: Platform.OS === 'ios' ? 0 : 4,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
