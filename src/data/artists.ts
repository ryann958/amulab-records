export type ArtistPortraitTone =
  | "clay"
  | "blue"
  | "lilac"
  | "gold"
  | "green"
  | "rose";

export type FeaturedArtist = {
  id: string;
  imageSrc?: string;
  name: string;
  genre: string;
  portraitTone: ArtistPortraitTone;
};

export const artistSpotlight: FeaturedArtist = {
  id: "likin-breat",
  imageSrc: "/images/artists/likin-breat.jpg",
  name: "Likin Breat",
  genre: "DJ",
  portraitTone: "blue",
};

export const featuredArtists: FeaturedArtist[] = [
  {
    id: "dj-komang",
    imageSrc: "/images/artists/dj-komang.jpg",
    name: "DJ Komang",
    genre: "DJ",
    portraitTone: "blue",
  },
  {
    id: "dimssdewa",
    imageSrc: "/images/artists/dimssdewa.jpg",
    name: "Dimssdewa",
    genre: "Artis",
    portraitTone: "rose",
  },
  {
    id: "akbar-chalay",
    imageSrc: "/images/artists/akbar-chalay.jpg",
    name: "Akbar Chalay",
    genre: "Artis",
    portraitTone: "clay",
  },
];