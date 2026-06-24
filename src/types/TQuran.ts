export interface TQuran {
  surah: number;
  name_ar: string;
  name_en: string;
  type?: string;
  ayahs: TAyah[];
}

export interface TAyah {
  number: number;
  text_en: string;
  text_ar: string;
}

export interface AyahSearchMatch {
  surah: number;
  surah_name_en: string;
  surah_name_ar: string;
  ayah_number: number;
  text_en: string;
  text_ar: string;
}
