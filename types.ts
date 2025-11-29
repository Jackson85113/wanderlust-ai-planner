export enum BudgetLevel {
  Budget = '가성비',
  Moderate = '일반',
  Luxury = '럭셔리'
}

export enum CompanionType {
  Solo = '나홀로',
  Couple = '커플',
  Family = '가족',
  Friends = '친구'
}

export interface TripPreferences {
  destination: string;
  days: number;
  budget: BudgetLevel;
  companions: CompanionType;
  interests: string[];
}

export interface DailyActivity {
  time: string;
  activity: string;
  location: string;
  costEstimate: string;
}

export interface DayPlan {
  day: number;
  theme: string;
  morning: DailyActivity;
  afternoon: DailyActivity;
  evening: DailyActivity;
}

export interface BudgetBreakdown {
  category: string;
  percentage: number;
}

export interface TripPlan {
  destination: string;
  title: string;
  summary: string;
  itinerary: DayPlan[];
  packingList: string[];
  estimatedBudgetBreakdown: BudgetBreakdown[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  groundingSources?: {
    uri: string;
    title: string;
  }[];
}