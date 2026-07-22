export interface GalleryAlbum {
  id: number;
  slug: string;
  images: string[];
  caption: string;
  titlePrefix: string;
  titleHighlight: string;
  eventDay: string;
  aspect: string;
}

const albums: GalleryAlbum[] = [
  {
    id: 1,
    slug: "orientation-program-2026",
    images: ["/1.jpg", "/4.jpg", "/8.jpg"],
    caption: "Orientation Program - 2026",
    titlePrefix: "Orientation",
    titleHighlight: "Program 2026",
    eventDay: "25 November 2026 - 26 November 2026",
    aspect: "aspect-[7/5]",
  },
  {
    id: 2,
    slug: "boys-basketball-tournament-2026",
    images: ["/18.jpg"],
    caption: "Boys Basketball Tournament 2026",
    titlePrefix: "Boys Basketball",
    titleHighlight: "Tournament 2026",
    eventDay: "12 October 2026",
    aspect: "aspect-[4/3]",
  },
  {
    id: 3,
    slug: "typing-competition-2026",
    images: ["/9.JPG"],
    caption: "Typing Competition 2026",
    titlePrefix: "Typing",
    titleHighlight: "Competition 2026",
    eventDay: "3 September 2026",
    aspect: "aspect-[3/4]",
  },
  {
    id: 4,
    slug: "debate-competition-2026",
    images: ["/17.jpg"],
    caption: "Debate Competition - 2026",
    titlePrefix: "Debate",
    titleHighlight: "Competition 2026",
    eventDay: "18 August 2026",
    aspect: "aspect-square",
  },
  {
    id: 5,
    slug: "electrical-engineering-training",
    images: ["/19.jpg"],
    caption: "Electrical Engineering Training",
    titlePrefix: "Electrical Engineering",
    titleHighlight: "Training",
    eventDay: "5 July 2026 - 7 July 2026",
    aspect: "aspect-[4/3]",
  },
  {
    id: 6,
    slug: "chess-tournament-2025",
    images: ["/11.jpg"],
    caption: "Chess Tournament 2025",
    titlePrefix: "Chess",
    titleHighlight: "Tournament 2025",
    eventDay: "14 December 2025",
    aspect: "aspect-[3/4]",
  },
  {
    id: 7,
    slug: "knowledge-sharing-session-ui-ux-design",
    images: ["/16.jpg"],
    caption: "Knowledge Sharing Session on UI/UX Design",
    titlePrefix: "Knowledge Sharing Session on",
    titleHighlight: "UI/UX Design",
    eventDay: "22 November 2025",
    aspect: "aspect-square",
  },
  {
    id: 8,
    slug: "orientation-program-2025",
    images: ["/4.jpg"],
    caption: "Orientation Program 2025",
    titlePrefix: "Orientation",
    titleHighlight: "Program 2025",
    eventDay: "20 November 2025 - 21 November 2025",
    aspect: "aspect-[4/3]",
  },
  {
    id: 9,
    slug: "girls-basketball-tournament-2025",
    images: ["/8.jpg"],
    caption: "Girls Basketball Tournament 2025",
    titlePrefix: "Girls Basketball",
    titleHighlight: "Tournament 2025",
    eventDay: "9 October 2025",
    aspect: "aspect-square",
  },
];

export const useGalleryAlbums = () => {
  const getAlbumBySlug = (slug: string) => albums.find((a) => a.slug === slug);

  return { albums, getAlbumBySlug };
};
