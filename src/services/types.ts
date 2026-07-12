export interface Content {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  backdropUrl: string;
  blurhash?: string;
  genre: string[];
  year: number;
  duration: string; // e.g. "2h 15m"
  language: string;
  rating: number; // 0-10
  type: 'movie' | 'series';
  episodes?: number;
  seasons?: number;
  isTrending: boolean;
  isNewRelease: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  contentIds: string[];
}

export interface DetailData extends Content {
  cast: CastMember[];
  director: string;
  trailerUrl?: string;
  imdbRating: number;
  tmdbRating: number;
  audienceScore: number;
  criticsScore: number;
  viewCount: string;  // e.g. "2.4M"
  likeCount: string;  // e.g. "182K"
  similarContentIds: string[];
}

export interface CastMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

export interface ProfileData {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  plan: string;
  memberSince: string;
  preferences: Preference[];
  myListIds: string[];
}

export interface Preference {
  key: string;
  label: string;
  value: string | boolean;
  type: 'toggle' | 'select';
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
  timestamp: number;
}
