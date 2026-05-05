import horse1 from '../assets/majestic_horse_1777983165292.png';
import horse2 from '../assets/horse_spirit_1777985668002.png';
import horse3 from '../assets/horse_bella_1777985824255.png';
import horse4 from '../assets/horse_apollo_1777985852064.png';

export const USERS = [
  { id: 1, username: 'admin', password: 'password', role: 'Farmer', name: 'Admin Farmer' },
  { id: 2, username: 'ivan', password: 'password', role: 'Worker', name: 'Ivan Petroff' },
  { id: 3, username: 'alex', password: 'password', role: 'Client', name: 'Alex Johnson', clientId: 1 }
];

export const HORSES = [
  {
    id: 1,
    name: 'Midnight',
    breed: 'Frisian',
    color: 'Black',
    sex: 'Stallion',
    birthDate: '2018-05-12',
    healthStatus: 'Excellent',
    available: true,
    assignedWorker: 'Ivan Petroff',
    lastFed: '2026-05-05 08:00',
    needs: ['Grooming'],
    image: horse1
  },
  {
    id: 2,
    name: 'Spirit',
    breed: 'Mustang',
    color: 'Palomino',
    sex: 'Gelding',
    birthDate: '2019-03-20',
    healthStatus: 'Good',
    available: true,
    assignedWorker: 'Maria S.',
    lastFed: '2026-05-05 07:30',
    needs: ['Feeding'],
    image: horse2
  },
  {
    id: 3,
    name: 'Bella',
    breed: 'Arabian',
    color: 'White',
    sex: 'Mare',
    birthDate: '2020-07-15',
    healthStatus: 'Excellent',
    available: false,
    assignedWorker: 'Ivan Petroff',
    lastFed: '2026-05-05 09:00',
    needs: [],
    image: horse3
  },
  {
    id: 4,
    name: 'Apollo',
    breed: 'Thoroughbred',
    color: 'Bay',
    sex: 'Stallion',
    birthDate: '2021-01-10',
    healthStatus: 'Excellent',
    available: true,
    assignedWorker: 'Maria S.',
    lastFed: '2026-05-05 08:45',
    needs: ['Exercise'],
    image: horse4
  }
];

export const CLIENTS = [
  {
    id: 1,
    name: 'Alex Johnson',
    ridingLevel: 'Advanced',
    membership: 'Gold',
    bonusPoints: 1250,
    discountCard: true,
    email: 'alex.j@example.com'
  },
  {
    id: 2,
    name: 'Sarah Miller',
    ridingLevel: 'Beginner',
    membership: 'Silver',
    bonusPoints: 450,
    discountCard: false,
    email: 'sarah.m@example.com'
  }
];

export const WORKERS = [
  { id: 1, name: 'Ivan Petroff', role: 'Stable Master', salary: 3500 },
  { id: 2, name: 'Maria S.', role: 'Trainer', salary: 3000 }
];

export const INVENTORY = {
  feed: [
    { id: 1, name: 'Premium Oats', quantity: 500, unit: 'kg' },
    { id: 2, name: 'Hay Bales', quantity: 120, unit: 'pcs' }
  ],
  equipment: [
    { id: 1, name: 'Leather Saddle', quantity: 15, condition: 'Good' },
    { id: 2, name: 'Bridle Set', quantity: 25, condition: 'Excellent' }
  ]
};
