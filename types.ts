
export type Shape = 'Oval' | 'Almond' | 'Square' | 'Squoval' | 'Stiletto' | 'Coffin';
export type Length = 'Short' | 'Medium' | 'Long' | 'Extra Long';
export type BaseColor = 'Solid' | 'Glitter' | 'Metallic' | 'Holographic' | 'Shimmer';
export type Design = 'French Tip' | 'Ombre' | 'Marble' | 'Abstract' | 'Geometric' | 'Minimalist' | 'Chrome' | 'Animal Print';
export type Finish = 'Glossy' | 'Matte' | 'Velvet' | 'Gel 3D';
export type MetaOption = 'Manual' | 'Best Match' | 'Random';
export type Language = 'VN' | 'EN';
export type Quality = 'Full HD' | '2K' | '4K' | '8K';
export type ImageCount = 1 | 2 | 4;

export interface NailParameters {
  shape: Shape;
  length: Length;
  baseColor: BaseColor;
  design: Design;
  finish: Finish;
}

export interface NailOptions {
  shape: Shape[];
  length: Length[];
  baseColor: BaseColor[];
  design: Design[];
  finish: Finish[];
  metaOption: MetaOption[];
  quality: Quality[];
  imageCount: ImageCount[];
}

export interface ImageFile {
  base64: string;
  mimeType: string;
}

export interface DesignState extends NailParameters {
  faceImage: ImageFile | null;
  handImage: ImageFile | null;
  contextPrompt: string;
  metaOption: MetaOption;
  quality: Quality;
  imageCount: ImageCount;
}

export interface Theme {
  id: string;
  name: string; // English name for reference/fallback
  colors: {
    '--color-primary': string;
    '--color-secondary': string;
    '--color-accent': string;
    '--color-highlight': string;
    '--color-card-bg': string;
  };
}
