import React, { useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '../../navigation/types';
import { useContentDetail } from '../../hooks/useContentDetail';
import StatsStrip from '../../components/feature/StatsStrip';
import Badge from '../../components/ui/Badge';
import ErrorState from '../../components/ui/ErrorState';
import { SkeletonBox } from '../../components/ui/Skeleton';
import { STRINGS } from '../../constants/strings';

const { width: SCREEN_W } = Dimensions.get('window');
const BACKDROP_H = 480;

type Props = RootStackScreenProps<'Detail'>;

function DetailSkeleton() {
  return (
    <View className="flex-1 bg-bg">
      <SkeletonBox className="w-full rounded-none" style={{ height: BACKDROP_H }} />
      <View className="px-4 pt-5">
        <SkeletonBox className="h-8 w-3/4 mb-3" />
        <SkeletonBox className="h-4 w-1/2 mb-4" />
        <View className="flex-row gap-3 mb-6">
          <SkeletonBox className="h-12 w-36 rounded-xl" />
          <SkeletonBox className="h-12 w-28 rounded-xl" />
        </View>
        <SkeletonBox className="h-4 w-full mb-2" />
        <SkeletonBox className="h-4 w-full mb-2" />
        <SkeletonBox className="h-4 w-2/3 mb-6" />
      </View>
    </View>
  );
}

export default function DetailScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const { contentId } = route.params;

  const { data, isLoading, isError, refetch } = useContentDetail(contentId);

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  if (isLoading) return <DetailSkeleton />;
  if (isError || !data) {
    return (
      <View className="flex-1 bg-bg">
        <TouchableOpacity
          className="absolute top-14 left-4 z-10 bg-black/50 rounded-full w-10 h-10 items-center justify-center"
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <ErrorState onRetry={refetch} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-bg">
      <StatusBar barStyle="light-content" backgroundColor="#0A0A1A" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View style={{ height: BACKDROP_H }}>
          <Image
            source={{ uri: data.backdropUrl, headers: { 'User-Agent': 'HOCApp/1.0' } }}
            style={{ width: SCREEN_W, height: BACKDROP_H }}
            placeholder={{ blurhash: data.blurhash }}
            contentFit="cover"
            transition={300}
          />
          <View className="absolute inset-0 bg-black/20" />
          <LinearGradient
            colors={['transparent', '#0A0A1A', '#0A0A1A']}
            locations={[0, 0.65, 1]}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 350 }}
          />

          <TouchableOpacity
            className="absolute top-14 left-4 bg-black/60 rounded-full w-10 h-10 items-center justify-center border border-white/20"
            onPress={handleBack}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <View className="absolute top-14 right-4">
            <Badge
              label={data.type === 'series' ? `${data.seasons} ${STRINGS.detail.seasonSuffix}` : STRINGS.detail.movie}
              variant="accent"
            />
          </View>

          {/* ─── Cinematic Floating Info ─── */}
          <View className="absolute bottom-6 left-4 right-4">
            {/* Tags row */}
            <View className="flex-row flex-wrap gap-2 mb-3">
              {data.isTrending && (
                <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(234,179,8,0.4)', backgroundColor: 'rgba(234,179,8,0.2)' }}>
                  <MaterialCommunityIcons name="fire" size={14} color="#FBBF24" style={{ marginRight: 4 }} />
                  <Text style={{ color: '#FBBF24', fontSize: 12, fontWeight: '600' }}>{STRINGS.detail.badgeTrending}</Text>
                </View>
              )}
              {data.isNewRelease && (
                <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(0,180,216,0.4)', backgroundColor: 'rgba(0,180,216,0.2)' }}>
                  <MaterialCommunityIcons name="star-four-points" size={12} color="#00B4D8" style={{ marginRight: 4 }} />
                  <Text style={{ color: '#00B4D8', fontSize: 12, fontWeight: '600' }}>{STRINGS.detail.badgeNew}</Text>
                </View>
              )}
              {data.genre.map((g: string) => (
                <Badge key={g} label={g} />
              ))}
            </View>

            {/* Title */}
            <Text className="text-white text-4xl font-black tracking-tight leading-[42px] mb-2" numberOfLines={2}>
              {data.title}
            </Text>

            {/* Meta row */}
            <View className="flex-row items-center flex-wrap gap-x-2 mb-6">
              <Ionicons name="star" size={14} color="#FBBF24" style={{ marginRight: -2 }} />
              <Text className="text-rating font-semibold">{data.rating}</Text>
              <Text className="text-muted">·</Text>
              <Text className="text-secondary text-sm font-medium">{data.year}</Text>
              <Text className="text-muted">·</Text>
              <Text className="text-secondary text-sm font-medium">{data.duration}</Text>
              <Text className="text-muted">·</Text>
              <Text className="text-secondary text-sm font-medium">{data.language}</Text>
            </View>

            {/* Action buttons */}
            <View className="flex-row gap-3">
              {/* Primary Watch Button */}
              <TouchableOpacity
                className="flex-1 rounded-xl overflow-hidden shadow-2xl"
                style={{ shadowColor: '#00B4D8', shadowOpacity: 0.6, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 12 }}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={['#00B4D8', '#0077B6']}
                  style={{ flex: 1, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons name="play" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
                  <Text className="text-white font-bold text-lg tracking-wide">{STRINGS.detail.watchNow}</Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* Premium Add Button */}
              <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: '#000', overflow: 'hidden' }}>
                <TouchableOpacity activeOpacity={0.85} style={{ flex: 1 }}>
                  <LinearGradient colors={['rgba(0,0,0,0.95)', 'rgba(255,255,255,0.2)']} style={{ flex: 1, padding: 1, borderRadius: 16 }}>
                    <LinearGradient colors={['rgba(255,255,255,0.4)', 'rgba(0,0,0,0.8)']} style={{ flex: 1, padding: 1, borderRadius: 15 }}>
                      <LinearGradient colors={['#333', '#111']} locations={[0, 1]} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 14 }}>
                        <Ionicons name="add" size={24} color="#FFFFFF" />
                      </LinearGradient>
                    </LinearGradient>
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              {/* Premium Share Button */}
              <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: '#000', overflow: 'hidden' }}>
                <TouchableOpacity activeOpacity={0.85} style={{ flex: 1 }}>
                  <LinearGradient colors={['rgba(0,0,0,0.95)', 'rgba(255,255,255,0.2)']} style={{ flex: 1, padding: 1, borderRadius: 16 }}>
                    <LinearGradient colors={['rgba(255,255,255,0.4)', 'rgba(0,0,0,0.8)']} style={{ flex: 1, padding: 1, borderRadius: 15 }}>
                      <LinearGradient colors={['#333', '#111']} locations={[0, 1]} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 14 }}>
                        <Ionicons name="share-outline" size={22} color="#FFFFFF" />
                      </LinearGradient>
                    </LinearGradient>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* ─── Content ─── */}
        <View className="px-4 mt-6">
          <View className="mb-5">
            <Text className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-2">
              {STRINGS.detail.about}
            </Text>
            <Text className="text-secondary text-sm leading-6">{data.description}</Text>
          </View>

          <StatsStrip detail={data} />

          <LinearGradient
            colors={['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.2)']}
            className="mb-6 rounded-2xl p-5 border border-white/10"
          >
            <Text className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-4">
              {STRINGS.detail.details}
            </Text>
            <View className="flex-row flex-wrap gap-y-4">
              <MetaRow label={STRINGS.detail.genres} value={data.genre.join(', ')} />
              <MetaRow label={STRINGS.detail.director} value={data.director} />
              <MetaRow label={STRINGS.detail.duration} value={data.duration} />
              <MetaRow label={STRINGS.detail.year} value={String(data.year)} />
              <MetaRow label={STRINGS.detail.language} value={data.language} />
              {data.type === 'series' && (
                <MetaRow label={STRINGS.detail.episodes} value={String(data.episodes ?? '—')} />
              )}
            </View>
          </LinearGradient>

          <View className="mb-8">
            <Text className="text-accent text-xs font-bold uppercase tracking-[0.2em] px-0 mb-4">
              {STRINGS.detail.cast}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-0">
              {data.cast.map((member: { id: string; name: string; role: string; avatarUrl: string }) => (
                <View key={member.id} className="mr-5 items-center" style={{ width: 72 }}>
                  <LinearGradient
                    colors={['#00B4D8', '#48CAE4']}
                    style={{ padding: 2, borderRadius: 999, marginBottom: 8 }}
                  >
                    <Image
                      source={{ uri: member.avatarUrl }}
                      className="w-14 h-14 rounded-full border-[3px] border-bg"
                      contentFit="cover"
                    />
                  </LinearGradient>
                  <Text className="text-white text-[11px] font-bold text-center mb-0.5" numberOfLines={1}>
                    {member.name}
                  </Text>
                  <Text className="text-muted text-[10px] text-center" numberOfLines={1}>
                    {member.role}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>

        <View className="h-10" />
      </ScrollView>
    </View>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="w-1/2 mb-1">
      <Text className="text-muted text-[11px] font-medium mb-0.5">{label}</Text>
      <Text className="text-white text-sm font-semibold" numberOfLines={1}>{value}</Text>
    </View>
  );
}
