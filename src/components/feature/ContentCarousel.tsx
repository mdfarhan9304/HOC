import React, { useCallback } from 'react';
import { FlatList, View, ListRenderItem } from 'react-native';
import ContentCard from './ContentCard';
import SectionHeader from './SectionHeader';
import type { Content } from '../../services/types';

const CARD_W = 140;
const CARD_GAP = 12;
const ITEM_STRIDE = CARD_W + CARD_GAP;

interface ContentCarouselProps {
  title: string;
  items: Content[];
  onItemPress: (contentId: string) => void;
  onSeeAll?: () => void;
}

function ContentCarousel({ title, items, onItemPress, onSeeAll }: ContentCarouselProps) {
  const renderItem: ListRenderItem<Content> = useCallback(
    ({ item }) => <ContentCard item={item} onPress={onItemPress} />,
    [onItemPress],
  );

  const keyExtractor = useCallback((item: Content) => item.id, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<Content> | null | undefined, index: number) => ({
      length: ITEM_STRIDE,
      offset: ITEM_STRIDE * index,
      index,
    }),
    [],
  );

  if (!items.length) return null;

  return (
    <View className="mb-6">
      <SectionHeader title={title} onSeeAll={onSeeAll} />
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
        initialNumToRender={5}
        maxToRenderPerBatch={8}
        windowSize={5}
        getItemLayout={getItemLayout}
        removeClippedSubviews
      />
    </View>
  );
}

export default React.memo(ContentCarousel);
