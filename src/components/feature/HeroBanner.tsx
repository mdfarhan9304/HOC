import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolation,
  runOnJS,
} from 'react-native-reanimated';
import type { Content } from '../../services/types';
import { STRINGS } from '../../constants/strings';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ITEM_WIDTH = SCREEN_WIDTH * 0.74;
const ACTIVE_OFFSET = SCREEN_WIDTH * 0.08;

interface HeroBannerProps {
  items: Content[];
  onPress: (contentId: string) => void;
}

function HeroBanner({ items, onPress }: HeroBannerProps) {
  const activeIndex = useSharedValue(0);
  const scrollX = useSharedValue(0);
  const isInteracting = useSharedValue(false);

  useEffect(() => {
    if (items.length <= 1) return;
    const interval = setInterval(() => {
      if (!isInteracting.value) {
        const nextIndex = activeIndex.value + 1;
        activeIndex.value = nextIndex;
        scrollX.value = withSpring(nextIndex, { damping: 22, stiffness: 160 });
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [items.length, activeIndex, scrollX, isInteracting]);

  if (!items.length) return null;

  const pan = Gesture.Pan()
    .onBegin(() => {
      isInteracting.value = true;
    })
    .onUpdate((event) => {
      scrollX.value = activeIndex.value - event.translationX / SCREEN_WIDTH;
    })
    .onEnd((event) => {
      isInteracting.value = false;
      const velocityAdjustment = event.velocityX / 2000; // less sensitive velocity
      const projectedIndex = scrollX.value - velocityAdjustment;
      const nextIndex = Math.round(projectedIndex);

      activeIndex.value = nextIndex;
      scrollX.value = withSpring(nextIndex, { damping: 26, stiffness: 120 });
    });

  const renderItems = [...items].reverse();

  return (
    <View className="h-[500px] mb-8 justify-center">
      <GestureDetector gesture={pan}>
        <View style={{ width: SCREEN_WIDTH, height: '100%' }}>
          {renderItems.map((item) => {
            const index = items.findIndex((i) => i.id === item.id);
            const animatedStyle = useAnimatedStyle(() => {
              const len = items.length;
              let dist = ((index - scrollX.value) % len + len) % len;
              if (dist > len - 1.5) {
                dist -= len;
              }

              let scale = 1;
              if (dist <= 0) {
                scale = 1;
              } else {
                scale = interpolate(dist, [0, 1, 2, 3, 4], [1, 0.92, 0.84, 0.76, 0.68], Extrapolation.CLAMP);
              }

              let translateX = 0;
              if (dist <= 0) {
                translateX = dist * SCREEN_WIDTH + ACTIVE_OFFSET;
              } else {
                const peekOffset = dist * (SCREEN_WIDTH * 0.045);
                const scaleAdjustment = (ITEM_WIDTH * (1 - scale)) / 2;
                translateX = ACTIVE_OFFSET + peekOffset + scaleAdjustment;
              }

              const translateY = interpolate(dist, [0, 1, 2, 3], [0, 12, 24, 36], Extrapolation.CLAMP);

              const zIndex = interpolate(
                dist,
                [-1, 0, 1, 2, 3],
                [20, 10, 8, 6, 4],
                Extrapolation.CLAMP
              );

              let opacity = 1;
              if (dist <= 0) {
                opacity = interpolate(dist, [-1, -0.5, 0], [0, 1, 1], Extrapolation.CLAMP);
              } else {
                opacity = interpolate(dist, [0, 1, 2, 3, 4], [1, 0.9, 0.7, 0.3, 0], Extrapolation.CLAMP);
              }

              return {
                position: 'absolute',
                left: 0,
                width: ITEM_WIDTH,
                height: '100%',
                transform: [
                  { translateX },
                  { translateY },
                  { scale },
                ],
                zIndex: Math.round(zIndex),
                opacity,
              };
            }, [scrollX]);

            return (
              <Animated.View
                key={item.id}
                style={[
                  animatedStyle,
                  {
                    backgroundColor: '#000000',
                    borderRadius: 32,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 28 },
                    shadowOpacity: 1,
                    shadowRadius: 40,
                    elevation: 32,
                  },
                ]}
              >
                <View style={StyleSheet.absoluteFill} className="rounded-[32px] overflow-hidden bg-surface">
                  <Image
                    source={{ uri: item.backdropUrl, headers: { 'User-Agent': 'HOCApp/1.0' } }}
                    style={{ width: '100%', height: '100%' }}
                    placeholder={{ blurhash: item.blurhash }}
                    contentFit="cover"
                    transition={300}
                  />
                  <View className="absolute inset-0 bg-black/20" />
                  <View className="absolute left-0 right-0 bottom-0 h-[220px] bg-bg opacity-95" />

                  <View className="absolute bottom-6 left-4 right-4 items-center">
                    <View className="flex-row gap-2 mb-3 justify-center">
                      {item.isTrending && (
                        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(234,179,8,0.5)', backgroundColor: 'rgba(234,179,8,0.15)' }}>
                          <MaterialCommunityIcons name="fire" size={12} color="#FCD34D" style={{ marginRight: 4 }} />
                          <Text style={{ color: '#FCD34D', fontSize: 11, fontWeight: '700' }}>{STRINGS.detail.badgeTrending}</Text>
                        </View>
                      )}
                      {item.isNewRelease && (
                        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(0,180,216,0.5)', backgroundColor: 'rgba(0,180,216,0.15)' }}>
                          <MaterialCommunityIcons name="star-four-points" size={11} color="#00B4D8" style={{ marginRight: 4 }} />
                          <Text style={{ color: '#00B4D8', fontSize: 11, fontWeight: '700' }}>{STRINGS.detail.badgeNew}</Text>
                        </View>
                      )}
                    </View>

                    <Text
                      className="text-white text-3xl font-black tracking-tight mb-2 leading-9 text-center"
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {item.title}
                    </Text>

                    <View className="flex-row items-center justify-center mb-2">
                      <Ionicons name="star" size={14} color="#FBBF24" style={{ marginRight: 4 }} />
                      <Text className="text-secondary text-sm font-medium">{item.rating}</Text>
                      <Text className="text-muted mx-2">·</Text>
                      <Text className="text-secondary text-sm font-medium">{item.year}</Text>
                      <Text className="text-muted mx-2">·</Text>
                      <Text className="text-secondary text-sm font-medium">{item.duration}</Text>
                    </View>

                    <Text className="text-accent text-sm font-semibold tracking-wide mb-5 text-center">
                      {item.genre.join(' · ')}
                    </Text>

                    <View className="flex-row gap-3 w-full">
                      <TouchableOpacity
                        className="bg-accent px-6 py-3.5 rounded-xl flex-row items-center justify-center flex-1"
                        onPress={() => onPress(item.id)}
                        activeOpacity={0.85}
                      >
                        <Ionicons name="play" size={16} color="#FFFFFF" style={{ marginRight: 8 }} />
                        <Text className="text-white font-bold text-base">{STRINGS.detail.watchNow}</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity activeOpacity={0.8} style={{
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 6 },
                        shadowOpacity: 0.6,
                        shadowRadius: 8,
                        elevation: 10,
                        width: 50,
                        height: 50,
                        borderRadius: 25,
                      }}>
                        <LinearGradient
                          colors={['rgba(0,0,0,0.95)', 'rgba(255,255,255,0.2)']}
                          style={{
                            width: 50, height: 50, borderRadius: 25,
                            alignItems: 'center', justifyContent: 'center',
                          }}
                        >
                          <LinearGradient
                            colors={['rgba(255,255,255,0.6)', 'rgba(0,0,0,0.8)']}
                            style={{
                              width: 47, height: 47, borderRadius: 23.5,
                              alignItems: 'center', justifyContent: 'center',
                            }}
                          >
                            <LinearGradient
                              colors={['#4A4A4A', '#9E9E9E', '#FAFAFA']}
                              locations={[0, 0.4, 1]}
                              style={{ 
                                width: 44, height: 44, borderRadius: 22,
                                alignItems: 'center', justifyContent: 'center',
                              }}
                            >
                              <Ionicons 
                                name="add" 
                                size={26} 
                                color="#111111" 
                                style={{ 
                                  opacity: 0.95,
                                  textShadowColor: 'rgba(255,255,255,0.9)', 
                                  textShadowOffset: { width: 0, height: 1.5 }, 
                                  textShadowRadius: 1 
                                }} 
                              />
                            </LinearGradient>
                          </LinearGradient>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Animated.View>
            );
          })}
        </View>
      </GestureDetector>
    </View>
  );
}

export default React.memo(HeroBanner);
