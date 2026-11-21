// DOS — streaming links. Single source of truth: every "stream" button on the
// site (hero, music section, singles, press page, promo banner) reads from here.
// Released to streaming Friday, November 20, 2026.

export const album = {
  title: 'DOS',
  releaseDate: '2026-11-20',
  links: {
    spotify: 'https://open.spotify.com/album/3ssrrocvbQlXK2bYDn9Rs3?si=88hlDaHzSECH9lIc-CiZUw',
    apple: 'https://music.apple.com/us/album/dos/6824722864',
    youtube: 'https://music.youtube.com/playlist?list=OLAK5uy_lNrVcRitbWNOjUkfhSVOwBJtIc-9OkqwA&si=pl3et_YY71DIaZdW',
  },
} as const;

export type StreamChip = { label: string; href: string };

export const albumChips: StreamChip[] = [
  { label: 'Spotify',       href: album.links.spotify },
  { label: 'Apple Music',   href: album.links.apple },
  { label: 'YouTube Music', href: album.links.youtube },
];
