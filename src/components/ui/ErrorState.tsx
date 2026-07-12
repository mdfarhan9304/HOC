import React from 'react';
import { View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button, ButtonText, Heading, Text } from '@gluestack-ui/themed';
import { STRINGS } from '../../constants/strings';

interface ErrorStateProps {
  title?: string;
  subtitle?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  title = STRINGS.states.error,
  subtitle = STRINGS.states.errorSub,
  onRetry,
}: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <MaterialCommunityIcons name="alert-circle-outline" size={56} color="#EF4444" style={{ marginBottom: 20 }} />
      <Heading style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 8 }}>
        {title}
      </Heading>
      <Text style={{ color: '#C7CAD1', fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 24 }}>
        {subtitle}
      </Text>
      {onRetry && (
        <Button
          onPress={onRetry}
          style={{ backgroundColor: '#00B4D8', borderRadius: 12, paddingHorizontal: 24, paddingVertical: 12 }}
        >
          <ButtonText style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 14 }}>
            {STRINGS.states.retry}
          </ButtonText>
        </Button>
      )}
    </View>
  );
}
