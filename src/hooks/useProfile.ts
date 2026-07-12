import { useQuery } from '@tanstack/react-query';
import { fetchProfile } from '../services/mockApi';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: fetchProfile,
    select: (res) => res.data,
  });
}
