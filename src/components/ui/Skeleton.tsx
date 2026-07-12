import React from 'react';
import { View, Animated, ViewStyle } from 'react-native';

function useShimmer() {
  const anim = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 900, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);
  return anim;
}

interface SkeletonBoxProps {
  className?: string;
  style?: ViewStyle;
  width?: number;
  height?: number;
}

export function SkeletonBox({ className, style, width, height }: SkeletonBoxProps) {
  const shimmer = useShimmer();
  const opacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0.8] });
  return (
    <Animated.View
      className={`bg-elevated rounded-md ${className ?? ''}`}
      style={[{ opacity }, width ? { width } : {}, height ? { height } : {}, style ?? {}]}
    />
  );
}

export function HeroSkeleton() {
  return (
    <View className="h-[480px] bg-surface overflow-hidden">
      <SkeletonBox className="w-full h-full rounded-none" />
      <View className="absolute bottom-14 left-4 right-4">
        <SkeletonBox className="h-4 w-24 mb-3 rounded-full" />
        <SkeletonBox className="h-9 w-64 mb-2" />
        <SkeletonBox className="h-4 w-40 mb-4" />
        <View className="flex-row gap-3">
          <SkeletonBox className="h-12 w-36 rounded-xl" />
          <SkeletonBox className="h-12 w-28 rounded-xl" />
        </View>
      </View>
    </View>
  );
}

export function CardSkeleton() {
  return (
    <View className="mr-3" style={{ width: 140 }}>
      <SkeletonBox style={{ width: 140, height: 210 }} className="rounded-xl" />
      <View className="pt-2">
        <SkeletonBox className="h-3.5 w-32 mb-1" />
        <SkeletonBox className="h-3 w-20" />
      </View>
    </View>
  );
}

export function CarouselSkeleton() {
  return (
    <View className="mb-6">
      <View className="flex-row items-center justify-between px-4 py-3">
        <SkeletonBox className="h-5 w-40" />
        <SkeletonBox className="h-4 w-14" />
      </View>
      <View className="flex-row pl-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </View>
    </View>
  );
}
