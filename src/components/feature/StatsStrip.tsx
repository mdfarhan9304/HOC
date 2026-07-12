import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { DetailData } from '../../services/types';
import { STRINGS } from '../../constants/strings';

interface StatChipProps {
  label: string;
  value: string | number;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  iconColor?: string;
  color?: string;
}

function StatChip({ label, value, icon, iconColor = '#FFFFFF', color = 'text-white' }: StatChipProps) {
  return (
    <View className="items-center px-4 py-2.5 bg-elevated rounded-xl border border-border min-w-[70px]">
      <MaterialCommunityIcons name={icon} size={18} color={iconColor} style={{ marginBottom: 2 }} />
      <Text className={`text-sm font-bold ${color}`}>{value}</Text>
      <Text className="text-muted text-[10px] font-medium mt-0.5">{label}</Text>
    </View>
  );
}

interface StatsStripProps {
  detail: DetailData;
}

export default function StatsStrip({ detail }: StatsStripProps) {
  return (
    <View className="mb-5">
      <Text className="text-secondary text-xs font-semibold uppercase tracking-widest px-4 mb-3">
        Stats &amp; Ratings
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      >
        <StatChip
          label={STRINGS.stats.imdb}
          value={`${detail.imdbRating}/10`}
          icon="star-circle"
          iconColor="#FBBF24"
          color="text-rating"
        />
        <StatChip
          label={STRINGS.stats.tmdb}
          value={`${detail.tmdbRating}/10`}
          icon="movie-open"
          iconColor="#00B4D8"
          color="text-accent"
        />
        <StatChip
          label={STRINGS.stats.audience}
          value={`${detail.audienceScore}%`}
          icon="account-group"
          iconColor="#4ADE80"
          color="text-green-400"
        />
        <StatChip
          label={STRINGS.stats.critics}
          value={`${detail.criticsScore}%`}
          icon="pen"
          iconColor="#C084FC"
          color="text-purple-400"
        />
        <StatChip
          label={STRINGS.stats.views}
          value={detail.viewCount}
          icon="eye"
          iconColor="#E2E8F0"
          color="text-white"
        />
        <StatChip
          label={STRINGS.stats.likes}
          value={detail.likeCount}
          icon="heart"
          iconColor="#F87171"
          color="text-red-400"
        />
      </ScrollView>
    </View>
  );
}

