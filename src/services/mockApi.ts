import rawData from '../data/content.json';
import profileData from '../data/profile.json';
import type {
  Content,
  Category,
  DetailData,
  CastMember,
  ProfileData,
  ApiResponse,
} from './types';

export let FORCE_ERROR = false;
export let FORCE_EMPTY = false;

export function setForceError(val: boolean) { FORCE_ERROR = val; }
export function setForceEmpty(val: boolean) { FORCE_EMPTY = val; }

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomDelay(): Promise<void> {
  return delay(300 + Math.random() * 500);
}

function makeResponse<T>(data: T): ApiResponse<T> {
  return { data, success: true, timestamp: Date.now() };
}

type RawMovie = (typeof rawData.movies)[number];

function getProxiedUrl(url: string) {
  if (url.includes('wikimedia.org')) {
    return `https://wsrv.nl/?url=${url.replace('https://', '')}`;
  }
  return url;
}

function adaptMovie(m: RawMovie): Content {
  const genreList = m.genres ?? [];
  return {
    id: m.id,
    title: m.title,
    description: m.description,
    posterUrl: getProxiedUrl(m.posterUrl),
    backdropUrl: getProxiedUrl(m.backdropUrl),
    genre: genreList,
    year: m.releaseYear,
    duration: '2h 00m',
    language: 'English',
    rating: parseFloat((6.5 + Math.random() * 3).toFixed(1)),
    type: 'movie' as const,
    isTrending: m.categoryIds.includes('cat_trending'),
    isNewRelease: m.categoryIds.includes('cat_new'),
    tags: genreList,
  };
}

type RawCategory = (typeof rawData.categories)[number];

function adaptCategory(cat: RawCategory): Category {
  const contentIds = rawData.movies
    .filter((m) => m.categoryIds.includes(cat.id))
    .map((m) => m.id);
  return {
    id: cat.id,
    name: cat.title,
    slug: cat.id.replace('cat_', ''),
    contentIds,
  };
}

const CONTENT: Content[] = rawData.movies.map(adaptMovie);
const CATEGORIES: Category[] = rawData.categories.map(adaptCategory);

export async function fetchContentFeed(): Promise<ApiResponse<Content[]>> {
  await randomDelay();
  if (FORCE_ERROR) throw new Error('Network error: Could not fetch content feed.');
  if (FORCE_EMPTY) return makeResponse<Content[]>([]);
  return makeResponse(CONTENT);
}

export async function fetchContentDetail(id: string): Promise<ApiResponse<DetailData>> {
  await randomDelay();
  if (FORCE_ERROR) throw new Error(`Network error: Could not fetch content ${id}.`);

  const content = CONTENT.find((c) => c.id === id);
  if (!content) throw new Error(`Content not found: ${id}`);

  const rawMovie = rawData.movies.find((m) => m.id === id);
  const castMembers: CastMember[] = (rawMovie?.cast ?? []).map((name, i) => ({
    id: `cast_${id}_${i}`,
    name,
    role: i === 0 ? 'Lead' : i === 1 ? 'Co-Lead' : 'Supporting',
    avatarUrl: `https://picsum.photos/seed/${id}_cast${i}/100/100`,
  }));

  const detail: DetailData = {
    ...content,
    cast: castMembers,
    director: 'Various',
    imdbRating: parseFloat((content.rating - 0.3 + Math.random() * 0.6).toFixed(1)),
    tmdbRating: parseFloat(((content.rating * 10 - 5 + Math.random() * 10) / 10).toFixed(1)),
    audienceScore: Math.floor(70 + Math.random() * 25),
    criticsScore: Math.floor(65 + Math.random() * 30),
    viewCount: `${(Math.random() * 5 + 0.5).toFixed(1)}M`,
    likeCount: `${(Math.random() * 400 + 50).toFixed(0)}K`,
    similarContentIds: CONTENT
      .filter((c) => c.id !== id && c.genre.some((g) => content.genre.includes(g)))
      .slice(0, 5)
      .map((c) => c.id),
  };

  return makeResponse(detail);
}

export async function fetchCategories(): Promise<ApiResponse<Category[]>> {
  await randomDelay();
  if (FORCE_ERROR) throw new Error('Network error: Could not fetch categories.');
  if (FORCE_EMPTY) return makeResponse<Category[]>([]);
  return makeResponse(CATEGORIES);
}

export async function fetchProfile(): Promise<ApiResponse<ProfileData>> {
  await randomDelay();
  if (FORCE_ERROR) throw new Error('Network error: Could not fetch profile.');
  return makeResponse(profileData as ProfileData);
}
