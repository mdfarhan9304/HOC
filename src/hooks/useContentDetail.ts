import { useQuery } from '@tanstack/react-query';
import { fetchContentDetail } from '../services/mockApi';

export function useContentDetail(contentId: string) {
  return useQuery({
    queryKey: ['contentDetail', contentId],
    queryFn: () => fetchContentDetail(contentId),
    select: (res) => res.data,
    enabled: Boolean(contentId),
  });
}
