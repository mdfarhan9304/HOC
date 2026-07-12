import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import type { Content } from '../../services/types';
import { STRINGS } from '../../constants/strings';

const CARD_W = 140;
const CARD_H = 210;

interface ContentCardProps {
  item: Content;
  onPress: (contentId: string) => void;
}

function ContentCard({ item, onPress }: ContentCardProps) {
  const handlePress = useCallback(() => onPress(item.id), [onPress, item.id]);

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      className="mr-3"
      style={{ width: CARD_W }}
    >
      {/* Image Container */}
      <View className="relative w-full aspect-[2/3] rounded-xl overflow-hidden mb-2 bg-surface" style={{ width: CARD_W, height: CARD_H }}>
        <Image
          source={{ uri: item.posterUrl, headers: { 'User-Agent': 'HOCApp/1.0' } }}
          style={{ width: '100%', height: '100%' }}
          placeholder={{ blurhash: item.blurhash }}
          contentFit="cover"
          transition={200}
        />
        {/* dim overlay */}
        <View className="absolute inset-0 bg-black/15" />

        {/* Type badge — top left */}
        <View className="absolute top-2 left-2 bg-black/70 px-1.5 py-0.5 rounded border border-white/15">
          <Text className="text-white text-[10px] font-bold">
            {item.type === 'series' ? `S${item.seasons ?? 1}` : STRINGS.content.film}
          </Text>
        </View>

        {/* Rating — bottom right */}
        <View className="absolute bottom-2 right-2 bg-black/75 px-1.5 py-0.5 rounded flex-row items-center">
          <Ionicons name="star" size={9} color="#FBBF24" style={{ marginRight: 3 }} />
          <Text className="text-rating text-[10px] font-bold">{item.rating}</Text>
        </View>
      </View>

      {/* Info */}
      <View className="pt-2 px-0.5">
        <Text className="text-white text-[13px] font-semibold leading-[18px] mb-0.5" numberOfLines={2}>
          {item.title}
        </Text>
        <Text className="text-muted text-[11px]" numberOfLines={1}>
          {item.year} · {item.genre[0]}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default React.memo(ContentCard);
