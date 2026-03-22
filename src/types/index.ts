// ─── Core domain types ──────────────────────────────────────────────────────

export type SacramentType =
  | 'Baptism'
  | 'First Communion'
  | 'Confirmation'
  | 'Matrimony'
  | 'Anointing of the Sick'
  | 'Holy Orders';

export interface Sacrament {
  type: SacramentType;
  date: string;
  parish: string;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  firstName: string;
  catholicId: string;
  homeParish: string;
  dateOfBirth: string;
  memberSince: string;
  profileType: 'Catholic' | 'Enquirer';
  sacraments: Sacrament[];
  verified: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  homeParish: string;
  generation: 0 | 1 | 2 | 3; // 0=grandparent, 1=parent, 2=self/sibling, 3=child
  col: number;                  // column position within generation
  parentIds: string[];
  sacraments: Sacrament[];
  isUser?: boolean;
}

// ─── Parish & Directory types ───────────────────────────────────────────────

export interface MassTime {
  day: string;
  time: string;
  language: string;
}

export interface ConfessionTime {
  day: string;
  time: string;
}

export interface Parish {
  id: string;
  name: string;
  address: string;
  zone: string;
  phone: string;
  massTimes: MassTime[];
  confessionTimes: ConfessionTime[];
}

export interface Resource {
  id: string;
  name: string;
  category: string;
  description: string;
  parish: string;
  language: string;
  contact: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  parish: string;
  description: string;
  category: string;
  registrationRequired: boolean;
  spotsLeft?: number;
}

// ─── Selah types ────────────────────────────────────────────────────────────

export interface Scripture {
  reference: string;
  text: string;
}

export interface SaintStory {
  name: string;
  years: string;
  feastDay: string;
  connection: string;
  story: string;
}

export interface SelahResponse {
  scriptures: Scripture[];
  saintStory: SaintStory;
  reflection: string;
  prayer: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  input: string;
  response: SelahResponse;
  shared: boolean;
}

// ─── Magisterium types ──────────────────────────────────────────────────────

export interface Citation {
  source: string;
  reference: string;
  excerpt: string;
}

export interface MagisteriumMessage {
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  suggestedFollowUps?: string[];
  timestamp: Date;
}

// ─── Daily content types ────────────────────────────────────────────────────

export interface Reading {
  label: string;
  reference: string;
  text: string;
}

export interface DailyContent {
  date: string;
  season: 'lent' | 'advent' | 'ordinary' | 'christmas' | 'easter';
  liturgicalDay: string;
  feastDay?: string;
  feastDescription?: string;
  liturgicalColour: string;
  readings: Reading[];
}
