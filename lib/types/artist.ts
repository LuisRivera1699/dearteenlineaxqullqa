export type ArtistSocial = {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  linkedin?: string;
};

/** Modelo completo para futuro detalle; el catálogo usa solo nombre, apellido, imagen y slug. */
export type Artist = {
  slug: string;
  firstName: string;
  lastName: string;
  imageUrl?: string | null;
  description?: string | null;
  nationality?: string | null;
  /** ISO date string YYYY-MM-DD */
  birthDate?: string | null;
  web?: string | null;
  social?: ArtistSocial;
};
