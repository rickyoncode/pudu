export interface SeasonalData {
  image: string;
  text: string;
  video?: string;
}

export interface Product {
  id: string;
  name: string;
  origin: string;
  audioUrl: string;
  description: string;
  facts: string[];
  seasonalContent: {
    summer: SeasonalData;
    autumn: SeasonalData;
    winter: SeasonalData;
    spring: SeasonalData;
  };
}

export interface ScanRecord {
  productId: string;
  timestamp: any;
  location?: {
    city: string;
    country: string;
  };
  device: string;
}
