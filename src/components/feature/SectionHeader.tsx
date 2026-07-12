import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Heading, Text } from '@gluestack-ui/themed';
import { STRINGS } from '../../constants/strings';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
}

function SectionHeader({ title, onSeeAll }: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-4 py-3">
      <View className="flex-row items-center gap-2">
        <View className="w-[3px] h-[18px] rounded-sm bg-accent" />
        <Heading style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '700', letterSpacing: 0.3 }}>
          {title}
        </Heading>
      </View>
      {onSeeAll && (
        <TouchableOpacity onPress={onSeeAll} activeOpacity={0.7}>
          <Text style={{ color: '#00B4D8', fontSize: 14, fontWeight: '600' }}>
            {STRINGS.home.seeAll} →
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default React.memo(SectionHeader);
