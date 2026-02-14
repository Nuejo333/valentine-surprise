export enum AppStage {
  GATE = 'GATE', // Phase 1: Habibi + Yes/No Loop
  TRAVEL_MAP = 'TRAVEL_MAP', // Phase 2: Map animation + Kidnapping jokes
  CONNECTION_REPO = 'CONNECTION_REPO', // Phase 3: Github style communication stats
  LUCY_ALGO = 'LUCY_ALGO', // Phase 4: Personality stats
  VALENTINE_ASK = 'VALENTINE_ASK', // Phase 4.5: The Big Question
  RIGGED_SPINNER = 'RIGGED_SPINNER', // Phase 5: The Wheel + Final Choice
  DESTINATION_PICKER = 'DESTINATION_PICKER', // Phase 6: Final selection
}

export interface ItineraryItem {
  city: string;
  desc: string;
  icon: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
}

export interface RepoStat {
  label: string;
  value: string;
  subtext: string;
}

export interface PersonalityTrait {
  title: string;
  percentage: number;
  desc: string;
  color: string;
}

export interface GeminiResponse {
  poem: string;
  dateIdea: string;
}