import { useQuery } from '@tanstack/react-query';
import { fetchContentFeed, fetchCategories } from '../services/mockApi';
import type { Content, Category } from '../services/types';

export function useContentFeed() {
  const contentsQuery = useQuery({
    queryKey: ['contentFeed'],
    queryFn: fetchContentFeed,
    select: (res) => res.data,
  });

  const categoriesQuery = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    select: (res) => res.data,
  });

  const trending: Content[] = contentsQuery.data?.filter((c: Content) => c.isTrending) ?? [];
  const newReleases: Content[] = contentsQuery.data?.filter((c: Content) => c.isNewRelease) ?? [];
  const categories: Category[] = categoriesQuery.data ?? [];
  const allContent: Content[] = contentsQuery.data ?? [];

  return {
    trending,
    newReleases,
    categories,
    allContent,
    isLoading: contentsQuery.isLoading || categoriesQuery.isLoading,
    isError: contentsQuery.isError || categoriesQuery.isError,
    error: contentsQuery.error ?? categoriesQuery.error,
    refetch: () => {
      contentsQuery.refetch();
      categoriesQuery.refetch();
    },
  };
}
