// Single releases — ordered newest first.
// Every single's streaming links point at the full DOS album (see album.ts) —
// the goal is to drive listeners to the record, not to one track.
// Cover images live in src/assets/covers/ and are referenced by basename
// so the consumer can resolve them with import.meta.glob() at build time.

import { album } from './album';

export type Single = {
  title: string;
  year: string;
  cover?: string;
  youtubeId?: string;
  links?: {
    spotify?: string;
    apple?: string;
    youtube?: string;
  };
};

export const singles: Single[] = [
  {
    title: 'Talk to Me',
    year: '2026',
    cover: 'midnight-calls_talk-to-me.png',
    links: album.links,
  },
  {
    title: 'Winter Song',
    year: '2026',
    cover: 'midnight-calls_winter-song.png',
    links: album.links,
  },
  {
    title: 'Take the Money',
    year: '2026',
    cover: 'midnight-calls_take-the-money.png',
    links: album.links,
  },
  {
    title: "When I'm Young",
    year: '2026',
    cover: 'midnight-calls_when-im-young.png',
    links: album.links,
  },
  {
    title: 'Objectophilia',
    year: '2025',
    cover: 'objectophilia-cover-fade_the-midnight-calls.jpg',
    youtubeId: 'LdWKxYnJZL4',
    links: album.links,
  },
  {
    title: "Since I've Been Thinking",
    year: '2024',
    cover: 'since_single_cover-final.jpeg',
    youtubeId: 'tpHGded-Ung',
    links: album.links,
  },
  {
    title: 'So Cold',
    year: '2024',
    cover: 'so-cold_single-cover.png',
    youtubeId: '0EN_QF5trtU',
    links: album.links,
  },
  {
    title: 'Coming Up Roses',
    year: '2023',
    cover: 'roses-single-cover-v4-3.jpg',
    youtubeId: 'ba9kWpoC9_U',
    links: album.links,
  },
  {
    title: 'Whaddya',
    year: '2023',
    cover: 'whaddya_single-cover.jpg',
    youtubeId: '8p8w0IqR1kg',
    links: album.links,
  },
];
