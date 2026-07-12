import React, { useCallback } from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
  Text,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import { useContentFeed } from '../../hooks/useContentFeed';
import HeroBanner from '../../components/feature/HeroBanner';
import ContentCarousel from '../../components/feature/ContentCarousel';
import { HeroSkeleton, CarouselSkeleton } from '../../components/ui/Skeleton';
import ErrorState from '../../components/ui/ErrorState';
import EmptyState from '../../components/ui/EmptyState';
import { STRINGS } from '../../constants/strings';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { trending, newReleases, allContent, isLoading, isError, refetch } = useContentFeed();
  const [refreshing, setRefreshing] = React.useState(false);

  const handlePress = useCallback(
    (contentId: string) => navigation.navigate('Detail', { contentId }),
    [navigation],
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (isLoading) {
    return (
      <View className="flex-1 bg-bg">
        <HeroSkeleton />
        <CarouselSkeleton />
        <CarouselSkeleton />
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 bg-bg">
        <ErrorState onRetry={refetch} />
      </View>
    );
  }

  if (!allContent.length) {
    return (
      <View className="flex-1 bg-bg">
        <EmptyState />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-bg">
      <StatusBar barStyle="light-content" backgroundColor="#0A0A1A" />
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#00B4D8"
            colors={['#00B4D8']}
          />
        }
      >
        <SafeAreaView edges={['top']}>
          <View className="flex-row items-center justify-between px-4 pt-2 pb-3">
            <Text className="text-accent text-2xl font-black tracking-tight">
              HOC<Text className="text-white"> Stream</Text>
            </Text>
            <View className="flex-row gap-4">
              <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
              <Ionicons name="search-outline" size={22} color="#FFFFFF" />
            </View>
          </View>
        </SafeAreaView>

        <HeroBanner items={trending.slice(0, 5)} onPress={handlePress} />

        <View className="pt-4">
          <ContentCarousel
            title={STRINGS.home.trending}
            items={trending}
            onItemPress={handlePress}
          />
          <ContentCarousel
            title={STRINGS.home.newReleases}
            items={newReleases}
            onItemPress={handlePress}
          />
          <ContentCarousel
            title={STRINGS.home.topPicks}
            items={allContent.slice(0, 8)}
            onItemPress={handlePress}
          />
          <ContentCarousel
            title={STRINGS.home.action}
            items={allContent.filter((c) => c.genre.includes('Action'))}
            onItemPress={handlePress}
          />
          <ContentCarousel
            title={STRINGS.home.scifi}
            items={allContent.filter((c) => c.genre.includes('Sci-Fi'))}
            onItemPress={handlePress}
          />
        </View>

        <View className="h-28" />
      </ScrollView>
    </View>
  );
}
