import React from 'react';
import { Badge as GluestackBadge, BadgeText } from '@gluestack-ui/themed';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'accent' | 'gold' | 'success';
}

const variantClass: Record<string, string> = {
  default: 'bg-white/10 border-white/20',
  accent: 'bg-accent/20 border-accent/40',
  gold: 'bg-yellow-500/20 border-yellow-500/40',
  success: 'bg-green-500/20 border-green-500/40',
};

const textClass: Record<string, string> = {
  default: 'text-secondary',
  accent: 'text-accent',
  gold: 'text-yellow-400',
  success: 'text-green-400',
};

export default function Badge({ label, variant = 'default' }: BadgeProps) {
  return (
    <GluestackBadge
      style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2, borderWidth: 1 }}
      className={variantClass[variant]}
    >
      <BadgeText className={`text-xs font-semibold ${textClass[variant]}`}>{label}</BadgeText>
    </GluestackBadge>
  );
}
