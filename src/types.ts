export interface ProductSpecification {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  availability: string;
  image: string;
  specifications?: ProductSpecification[];
  features?: string[];
  applications?: string;
  installationGuide?: string;
  downloads?: string[];
  warranty?: string;
  // Full-featured catalogue fields
  galleryUrls?: string[];
  videoUrl?: string;
  datasheetUrl?: string;
  safetyInfoUrl?: string;
  safetyInfoDocs?: string;
  sizes?: { label: string; priceAdjustment: number }[];
  colors?: { name: string; hex: string; swatchImage?: string }[];
  variants?: string[];
  stockCount?: number;
  reviews?: { id: string; author: string; role: string; rating: number; date: string; content: string; helpfulCount: number }[];
  questions?: { id: string; question: string; author: string; answer?: string; answerAuthor?: string; date: string }[];
}

export interface QuoteItem {
  name: string;
  quantity: number;
  price: number;
  brand: string;
}

export interface QuoteRequest {
  id?: string;
  customerName: string;
  email: string;
  phone: string;
  projectType: string;
  items: QuoteItem[];
  status: string;
  notes: string;
  planFile?: string | null;
  boqFile?: string | null;
  imageFiles?: string[];
  createdAt?: string;
  totalPrice?: number;
}

export interface Inquiry {
  id?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status?: string;
  createdAt?: string;
}

export interface CareerApplication {
  id?: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  status?: string;
  createdAt?: string;
}

export interface Brand {
  name: string;
  logo: string;
  history: string;
  country: string;
  overview: string;
  popularProducts: string[];
  warrantyInfo: string;
  catalogueUrl?: string;
  downloads?: { title: string; url: string }[];
  videoUrls?: { title: string; url: string }[];
  news?: { title: string; date: string; summary: string }[];
}

export interface DIYProject {
  id: string;
  title: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Advanced";
  duration: string;
  materialEstimatedCost: string;
  steps: string[];
  materialsNeeded: string[];
  toolsNeeded: string[];
  image: string;
  videoUrl?: string;
}
