 export interface IStrapiResponse<T> {
  data: T[];
  meta: IMeta;
}

 export interface IThumbnail {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}
export interface IFormats {
  thumbnail: IThumbnail;
}



export interface IAnimePoster {
  id: number;
  documentId: string;
  name: string;
  alternativeText: null;
  caption: null;
  focalPoint: null;
  width: number;
  height: number;
  formats: IFormats;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: null;
  provider: string;
  provider_metadata: null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

 export interface   IAnime {
  id: number;
  documentId: string;
  animeTitle: string;
  animeGenre: string;
  animeDescription: string;
  releaseDate: null;
  animeRating: null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  animePoster: IAnimePoster;
}

 export interface IPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

 export interface IMeta {
  pagination: IPagination;
}