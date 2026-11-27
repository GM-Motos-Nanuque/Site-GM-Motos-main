export type MotorcycleCategory =
  | 'Ciclomotor'
  | 'Scooter'
  | 'Street'
  | 'Trail'
  | 'Esportiva'
  | 'MT-Series'
  | 'Racing';

export interface MotorcycleColor {
  name: string;
  hex: string;
  image?: string;
}

export interface SpecGroup {
  title: string;
  items: { label: string; value: string }[];
}

export interface MotorcycleHighlight {
  title: string;
  description: string;
  iconName: string;
  category: 'Motor' | 'Segurança' | 'Tecnologia' | 'Conectividade' | 'Suspensão' | 'Freios' | 'Painel' | 'Iluminação' | 'Conforto' | 'Design';
}

export interface MotorcycleFAQ {
  question: string;
  answer: string;
}

export interface Motorcycle {
  slug: string;
  name: string;
  fullName: string;
  category: MotorcycleCategory;
  tagline: string;
  description: string;
  overview: string[];
  idealFor: string;
  highlights: MotorcycleHighlight[];
  specifications: SpecGroup[];
  colors: MotorcycleColor[];
  mainImage: string;
  galleryImages: string[];
  cylinderCapacity: string;
  engineType: string;
  power?: string;
  torque?: string;
  brakes: string;
  startingSystem?: string;
  fuelCapacity?: string;
  weight?: string;
  featured?: boolean;
  isNew?: boolean;
  connected?: boolean;
  seoTitle: string;
  seoDescription: string;
  whatsappMessage: string;
  relatedSlugs: string[];
}

export type SeminovaStatus = 'Disponível' | 'Reservada' | 'Vendida';

export interface Seminova {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  modelYear: number;
  mileageKm: number;
  cylinderCapacity: number;
  color: string;
  price: number;
  formattedPrice: string;
  status: SeminovaStatus;
  mainImage: string;
  galleryImages: string[];
  description: string;
  highlights: string[];
  features: string[];
  transmission: string;
  fuelType: string;
  plateEnding: string;
  seoTitle: string;
  seoDescription: string;
  whatsappMessage: string;
}

export interface WorkshopService {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
  badge?: string;
}

export interface CompanyInfo {
  name: string;
  tradeName: string;
  tagline: string;
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    stateCode: string;
    zipCode: string;
    fullFormatted: string;
  };
  phoneDisplay: string;
  phoneRaw: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  whatsappUrl: string;
  email?: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  socials: {
    instagram?: string;
    facebook?: string;
  };
}

export type BlogCategory =
  | 'Novidades Yamaha'
  | 'Manutenção & Dicas'
  | 'Guias de Pilotagem'
  | 'Eventos & Nanuque';

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogComment {
  id: string;
  postSlug: string;
  name: string;
  city: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: BlogCategory;
  readTime: string;
  publishedAt: string;
  author: BlogAuthor;
  coverImage: string;
  excerpt: string;
  content: string[];
  tags: string[];
  featured?: boolean;
  seoTitle: string;
  seoDescription: string;
  relatedSlugs: string[];
}
