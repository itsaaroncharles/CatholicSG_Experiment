import { User, FamilyMember } from '../types';

export const currentUser: User = {
  id: 'user-001',
  name: 'Maria Josephine Lim',
  firstName: 'Maria',
  catholicId: 'SGC-2024-005821',
  homeParish: 'Church of St. Ignatius',
  dateOfBirth: '15 June 1988',
  memberSince: 'March 2024',
  profileType: 'Catholic',
  verified: true,
  sacraments: [
    {
      type: 'Baptism',
      date: '3 July 1988',
      parish: "St. Michael's Church",
      notes: 'Baptised at 18 days old',
    },
    {
      type: 'First Communion',
      date: '12 May 1996',
      parish: 'Church of St. Ignatius',
    },
    {
      type: 'Confirmation',
      date: '18 April 2002',
      parish: 'Cathedral of the Good Shepherd',
    },
    {
      type: 'Matrimony',
      date: '20 June 2015',
      parish: 'Church of St. Ignatius',
      notes: 'Married to Bernard Tan Keng Keow',
    },
  ],
};

// ─── Family tree (flat structure, rendered by generation/col) ───────────────

export const familyMembers: FamilyMember[] = [
  // Generation 0 — grandparents
  {
    id: 'gp-1',
    name: 'Augustine Lim Ah Kow',
    relationship: 'Paternal Grandfather',
    homeParish: 'Cathedral of the Good Shepherd',
    generation: 0,
    col: 0,
    parentIds: [],
    sacraments: [
      { type: 'Baptism', date: '12 Jan 1928', parish: 'Cathedral of the Good Shepherd' },
      { type: 'Matrimony', date: '8 Sep 1952', parish: 'Cathedral of the Good Shepherd' },
    ],
  },
  {
    id: 'gp-2',
    name: 'Teresa Lim (née Wong)',
    relationship: 'Paternal Grandmother',
    homeParish: 'Cathedral of the Good Shepherd',
    generation: 0,
    col: 1,
    parentIds: [],
    sacraments: [
      { type: 'Baptism', date: '3 Oct 1930', parish: 'Church of the Sacred Heart' },
      { type: 'Matrimony', date: '8 Sep 1952', parish: 'Cathedral of the Good Shepherd' },
    ],
  },
  {
    id: 'gp-3',
    name: 'Francis Tan Chye Keow',
    relationship: 'Maternal Grandfather',
    homeParish: 'Blessed Sacrament Church',
    generation: 0,
    col: 2,
    parentIds: [],
    sacraments: [
      { type: 'Baptism', date: '7 May 1932', parish: 'Blessed Sacrament Church' },
      { type: 'Matrimony', date: '2 Feb 1958', parish: 'Blessed Sacrament Church' },
    ],
  },
  {
    id: 'gp-4',
    name: 'Rosa Tan (née Cheong)',
    relationship: 'Maternal Grandmother',
    homeParish: 'Blessed Sacrament Church',
    generation: 0,
    col: 3,
    parentIds: [],
    sacraments: [
      { type: 'Baptism', date: '15 Dec 1934', parish: 'Church of the Holy Family' },
      { type: 'Matrimony', date: '2 Feb 1958', parish: 'Blessed Sacrament Church' },
    ],
  },
  // Generation 1 — parents
  {
    id: 'p-1',
    name: 'Thomas Lim Teck Huat',
    relationship: 'Father',
    homeParish: 'Church of the Sacred Heart',
    generation: 1,
    col: 0,
    parentIds: ['gp-1', 'gp-2'],
    sacraments: [
      { type: 'Baptism', date: '5 Jan 1958', parish: 'Cathedral of the Good Shepherd' },
      { type: 'First Communion', date: '12 Jun 1966', parish: 'Cathedral of the Good Shepherd' },
      { type: 'Confirmation', date: '3 Apr 1972', parish: 'Cathedral of the Good Shepherd' },
      { type: 'Matrimony', date: '14 Feb 1982', parish: 'Church of the Sacred Heart' },
    ],
  },
  {
    id: 'p-2',
    name: 'Cecilia Tan Bee Lian',
    relationship: 'Mother',
    homeParish: 'Church of the Sacred Heart',
    generation: 1,
    col: 1,
    parentIds: ['gp-3', 'gp-4'],
    sacraments: [
      { type: 'Baptism', date: '20 Mar 1960', parish: 'Blessed Sacrament Church' },
      { type: 'First Communion', date: '8 Jun 1968', parish: 'Blessed Sacrament Church' },
      { type: 'Confirmation', date: '15 Apr 1974', parish: 'Blessed Sacrament Church' },
      { type: 'Matrimony', date: '14 Feb 1982', parish: 'Church of the Sacred Heart' },
    ],
  },
  // Generation 2 — self and sibling
  {
    id: 'self',
    name: 'Maria Josephine Lim',
    relationship: 'You',
    homeParish: 'Church of St. Ignatius',
    generation: 2,
    col: 0,
    parentIds: ['p-1', 'p-2'],
    isUser: true,
    sacraments: [
      { type: 'Baptism', date: '3 July 1988', parish: "St. Michael's Church" },
      { type: 'First Communion', date: '12 May 1996', parish: 'Church of St. Ignatius' },
      { type: 'Confirmation', date: '18 April 2002', parish: 'Cathedral of the Good Shepherd' },
      { type: 'Matrimony', date: '20 June 2015', parish: 'Church of St. Ignatius' },
    ],
  },
  {
    id: 's-1',
    name: 'David Lim Teck Wei',
    relationship: 'Brother',
    homeParish: 'Church of the Risen Christ',
    generation: 2,
    col: 1,
    parentIds: ['p-1', 'p-2'],
    sacraments: [
      { type: 'Baptism', date: '1 Dec 1991', parish: 'Church of the Sacred Heart' },
      { type: 'First Communion', date: '20 May 1999', parish: 'Church of the Sacred Heart' },
      { type: 'Confirmation', date: '5 Apr 2005', parish: 'Cathedral of the Good Shepherd' },
    ],
  },
  // Generation 3 — children
  {
    id: 'c-1',
    name: 'Sophie Tan Hui Lin',
    relationship: 'Daughter',
    homeParish: 'Church of St. Ignatius',
    generation: 3,
    col: 0,
    parentIds: ['self'],
    sacraments: [
      { type: 'Baptism', date: '12 October 2016', parish: 'Church of St. Ignatius' },
      { type: 'First Communion', date: '15 May 2023', parish: 'Church of St. Ignatius' },
    ],
  },
  {
    id: 'c-2',
    name: 'James Tan Wei Jie',
    relationship: 'Son',
    homeParish: 'Church of St. Ignatius',
    generation: 3,
    col: 1,
    parentIds: ['self'],
    sacraments: [
      { type: 'Baptism', date: '3 September 2019', parish: 'Church of St. Ignatius' },
    ],
  },
];
