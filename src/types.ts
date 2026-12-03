export type TabId = 'home' | 'reports' | 'remedy' | 'bhagya' | 'profile';

export type AvailabilityStatus = 'online' | 'busy' | 'offline';

export interface Astrologer {
  id: string;
  name: string;
  title: string;
  avatar: string;
  badge: 'VIP' | 'Celebrity';
  status: AvailabilityStatus;
  waitMinutes?: number;
  rating: number;
  reviews: number;
  experienceYears: number;
  pricePerMin: number;
  languages: string[];
  modalities: string[];
  problemsSolved: string[];
  bio: string;
  sampleGreeting: string;
  specialties: string[];
}

export interface StoryItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  icon: string;
  slides: {
    heading: string;
    highlight: string;
    body: string;
    meta?: string;
  }[];
}

export interface ReportItem {
  id: string;
  title: string;
  category: string;
  price: number;
  pages: number;
  deliveryTime: string;
  shortDesc: string;
  fullDesc: string;
  includes: string[];
  sampleInsight: string;
  icon: string;
  popular?: boolean;
}

export interface QuestionPack {
  id: string;
  name: string;
  questionsCount: number;
  price: number;
  originalPrice: number;
  tag?: string;
  desc: string;
}

export interface RemedyItem {
  id: string;
  type: 'pooja' | 'stone';
  name: string;
  sanskritName: string;
  price: number;
  planet: string;
  benefits: string[];
  idealFor: string;
  durationOrWeight: string;
  description: string;
  icon: string;
}

export interface ReelTestimonial {
  id: string;
  userName: string;
  city: string;
  topic: string;
  duration: string;
  likes: number;
  quote: string;
  astrologerName: string;
}

export type SubscriptionPlanId = 'monthly' | 'quarterly' | 'yearly';

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  durationLabel: string;
  price: number;
  originalPrice: number;
  freeReports: number;
  bonusMinutes: number;
  unlimitedAiChat?: boolean;
  tag?: string;
}

export interface MinutePack {
  id: string;
  minutes: number;
  price: number;
  originalPrice: number;
  tag?: string;
  desc: string;
}

export interface OrderRecord {
  id: string;
  title: string;
  category: 'Report' | 'Subscription' | 'Question Pack' | 'Minutes' | 'Pooja' | 'Gemstone' | 'Chat';
  amount: number;
  usedFreeCredit?: boolean;
  date: string;
  status: 'Completed' | 'Delivered' | 'Scheduled' | 'Active';
}

export type VaastuResult = 'Favourable' | 'Neutral' | 'Not Favourable';

export interface VaastuRange {
  min: number;
  max: number;
  result: VaastuResult;
}

export interface VaastuArea {
  name: string;
  category: 'home' | 'office';
  ranges: VaastuRange[];
}
