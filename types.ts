
export enum InteriorStyle {
  MODERN = 'Modern',
  MINIMALIST = 'Minimalist',
  LUXURY = 'Luxury',
  BOHO = 'Boho',
  CLASSIC = 'Classic'
}

export interface DesignProject {
  id: string;
  name: string;
  originalImageUrl: string;
  redesignedImageUrl?: string;
  style: InteriorStyle;
  detectedObjects: string[];
  recommendations: Recommendation[];
  createdAt: Date;
}

export interface Recommendation {
  id: string;
  title: string;
  price: string;
  link: string;
  imageUrl: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: 'User' | 'Admin' | 'Designer';
}
