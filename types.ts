
export interface Bird {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  order: string;
  description: string;
  habitat: string;
  diet: string;
  wingspan: string;
  conservationStatus: string;
  funFacts: string[];
  imageUrl?: string;
}

export interface BirdListItem {
  commonName: string;
  scientificName: string;
  shortDescription: string;
  imageUrl?: string;
}

export enum ViewMode {
  GALLERY = 'GALLERY',
  DETAIL = 'DETAIL',
  LOADING = 'LOADING',
  ERROR = 'ERROR'
}
