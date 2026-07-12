import React, { useState } from 'react';
import {
  Alert,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfile } from '../../hooks/useProfile';
import ErrorState from '../../components/ui/ErrorState';
import { SkeletonBox } from '../../components/ui/Skeleton';
import { STRINGS } from '../../constants/strings';
import type { Preference } from '../../services/types';

function ProfileSkeleton() {
  return (
    <View className="flex-1 bg-bg px-4 pt-20">
      <View className="items-center mb-8">
        <SkeletonBox className="w-24 h-24 rounded-full mb-3" />
        <SkeletonBox className="h-6 w-40 mb-2" />
        <SkeletonBox className="h-4 w-52 mb-2" />
        <SkeletonBox className="h-5 w-24 rounded-full" />
      </View>
      {[...Array(4)].map((_, i) => (
        <SkeletonBox key={i} className="h-14 w-full rounded-xl mb-3" />
      ))}
    </View>
  );
}

export default function ProfileScreen() {
  const { data: profile, isLoading, isError, refetch } = useProfile();
  const [darkMode, setDarkMode] = useState(true);

  const handleOpenLogoutDialog = () => {
    Alert.alert(
      STRINGS.profile.logoutTitle,
      STRINGS.profile.logoutMessage,
      [
        {
          text: STRINGS.profile.cancel,
          style: 'cancel',
        },
        {
          text: STRINGS.profile.confirmLogout,
          style: 'destructive',
        },
      ],
      { cancelable: true },
    );
  };

  if (isLoading) return <ProfileSkeleton />;
  if (isError || !profile) return <View className="flex-1 bg-bg"><ErrorState onRetry={refetch} /></View>;

  return (
    <View className="flex-1 bg-bg">
      <StatusBar barStyle="light-content" backgroundColor="#0A0A1A" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <SafeAreaView edges={['top']}>
          <View className="px-4 pt-2 pb-4">
            <Text className="text-white text-xl font-bold">{STRINGS.profile.title}</Text>
          </View>
        </SafeAreaView>

        <View className="items-center px-4 pb-8">
          <View className="relative mb-4">
            <View style={{ width: 96, height: 96, borderRadius: 48, borderWidth: 4, borderColor: '#00B4D8', backgroundColor: '#1C1C27', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="person" size={48} color="#00B4D8" />
            </View>
            <View className="absolute bottom-0 right-0 bg-accent rounded-full w-7 h-7 items-center justify-center border-2 border-bg">
              <Ionicons name="pencil" size={12} color="#FFFFFF" />
            </View>
          </View>
          <Text className="text-white text-2xl font-black mb-1">{profile.name}</Text>
          <Text className="text-muted text-sm mb-3">{profile.email}</Text>
          <View className="flex-row items-center gap-2 bg-accent/15 border border-accent/30 px-4 py-1.5 rounded-full">
            <View className="flex-row items-center">
              <MaterialCommunityIcons name="crown" size={14} color="#00B4D8" style={{ marginRight: 4 }} />
              <Text className="text-accent text-xs font-bold">{profile.plan}</Text>
            </View>
            <Text className="text-muted text-xs">· Since {profile.memberSince}</Text>
          </View>
        </View>

        <View className="flex-row mx-4 mb-6 bg-surface rounded-xl overflow-hidden border border-border">
          {[
            { label: STRINGS.profile.myList, value: String(profile.myListIds.length), icon: 'clipboard-outline' },
            { label: STRINGS.profile.downloads, value: '12', icon: 'download-outline' },
            { label: STRINGS.profile.watched, value: '47', icon: 'checkmark-circle-outline' },
          ].map((stat, i) => (
            <View
              key={stat.label}
              className={`flex-1 items-center py-4 ${i < 2 ? 'border-r border-border' : ''}`}
            >
              <Ionicons name={stat.icon as any} size={24} color="#FFFFFF" style={{ marginBottom: 4 }} />
              <Text className="text-white text-lg font-bold">{stat.value}</Text>
              <Text className="text-muted text-xs">{stat.label}</Text>
            </View>
          ))}
        </View>

        <View className="px-4 mb-2">
          <Text className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
            {STRINGS.profile.appearance}
          </Text>
        </View>

        <SettingRow
          icon="moon-outline"
          label={STRINGS.profile.darkMode}
          right={
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#2A2A4A', true: '#00B4D8' }}
              thumbColor="#FFFFFF"
            />
          }
        />

        <View className="px-4 mt-4 mb-2">
          <Text className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
            {STRINGS.profile.preferences}
          </Text>
        </View>

        {profile.preferences.filter((p: Preference) => p.type === 'toggle').map((pref: Preference) => (
          <PreferenceToggleRow key={pref.key} pref={pref} />
        ))}

        {profile.preferences.filter((p: Preference) => p.type === 'select').map((pref: Preference) => (
          <PreferenceSelectRow key={pref.key} pref={pref} />
        ))}

        <View className="px-4 mt-4 mb-2">
          <Text className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
            {STRINGS.profile.account}
          </Text>
        </View>

        {[
          { icon: 'notifications-outline', label: STRINGS.profile.notifications },
          { icon: 'download-outline', label: STRINGS.profile.downloads },
          { icon: 'shield-checkmark-outline', label: STRINGS.profile.privacy },
          { icon: 'help-circle-outline', label: STRINGS.profile.help },
        ].map((item) => (
          <SettingRow key={item.label} icon={item.icon} label={item.label} right={<Ionicons name="chevron-forward" size={18} color="#6B6B8A" />} />
        ))}

        <TouchableOpacity
          className="mx-4 mt-6 mb-2 py-4 rounded-xl border border-red-500/30 bg-red-500/10 items-center"
          activeOpacity={0.8}
          onPress={handleOpenLogoutDialog}
        >
          <Text className="text-red-400 font-semibold">{STRINGS.profile.logout}</Text>
        </TouchableOpacity>

        <Text className="text-muted text-xs text-center mb-6">
          {STRINGS.profile.version} 1.0.0 · SDK 56
        </Text>

        <View className="h-24" />
      </ScrollView>
    </View>
  );
}

function SettingRow({
  icon,
  label,
  right,
}: {
  icon: string;
  label: string;
  right?: React.ReactNode;
}) {
  return (
    <View className="flex-row items-center mx-4 mb-2 bg-surface rounded-xl px-4 py-3.5 border border-border">
      <Ionicons name={icon as any} size={20} color="#FFFFFF" style={{ marginRight: 12 }} />
      <Text className="flex-1 text-white text-sm font-medium">{label}</Text>
      {right}
    </View>
  );
}

function PreferenceToggleRow({ pref }: { pref: Preference }) {
  const [val, setVal] = useState(typeof pref.value === 'boolean' ? pref.value : false);
  return (
    <SettingRow
      icon="settings-outline"
      label={pref.label}
      right={
        <Switch
          value={val}
          onValueChange={setVal}
          trackColor={{ false: '#2A2A4A', true: '#00B4D8' }}
          thumbColor="#FFFFFF"
        />
      }
    />
  );
}

function PreferenceSelectRow({ pref }: { pref: Preference }) {
  return (
    <View className="flex-row items-center mx-4 mb-2 bg-surface rounded-xl px-4 py-3.5 border border-border">
      <Ionicons name="settings-outline" size={20} color="#FFFFFF" style={{ marginRight: 12 }} />
      <Text className="flex-1 text-white text-sm font-medium">{pref.label}</Text>
      <Text className="text-muted text-sm mr-1">{String(pref.value)}</Text>
      <Ionicons name="chevron-forward" size={18} color="#6B6B8A" />
    </View>
  );
}
