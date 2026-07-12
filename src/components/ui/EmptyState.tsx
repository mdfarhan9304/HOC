import React from 'react';
import { View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button, ButtonText, Heading, Text } from '@gluestack-ui/themed';
import { STRINGS } from '../../constants/strings';

interface EmptyStateProps {
  title?: string;
  subtitle?: string;
  onRetry?: () => void;
}

export default function EmptyState({
  title = STRINGS.states.empty,
  subtitle = STRINGS.states.emptySub,
  onRetry,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <MaterialCommunityIcons name="inbox-remove-outline" size={56} color="#6B6B8A" style={{ marginBottom: 20 }} />
      <Heading style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 8 }}>
        {title}
      </Heading>
      <Text style={{ color: '#C7CAD1', fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 24 }}>
        {subtitle}
      </Text>
      {onRetry && (
        <Button
          onPress={onRetry}
          style={{ borderColor: '#00B4D8', backgroundColor: 'rgba(0,180,216,0.10)', borderRadius: 12, paddingHorizontal: 24, paddingVertical: 12 }}
        >
          <ButtonText style={{ color: '#00B4D8', fontWeight: '600', fontSize: 14 }}>
            {STRINGS.states.retry}
          </ButtonText>
        </Button>
      )}
    </View>
  );
}
