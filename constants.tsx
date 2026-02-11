
import React from 'react';
import { InteriorStyle } from './types';

export const INTERIOR_STYLES = [
  {
    id: InteriorStyle.MODERN,
    name: 'Modern',
    description: 'Sleek lines and clean aesthetics',
    icon: <i className="fa-solid fa-couch"></i>,
    color: 'bg-blue-500'
  },
  {
    id: InteriorStyle.MINIMALIST,
    name: 'Minimalist',
    description: 'Less is more with open spaces',
    icon: <i className="fa-solid fa-cube"></i>,
    color: 'bg-stone-400'
  },
  {
    id: InteriorStyle.LUXURY,
    name: 'Luxury',
    description: 'Opulence and premium materials',
    icon: <i className="fa-solid fa-gem"></i>,
    color: 'bg-amber-600'
  },
  {
    id: InteriorStyle.BOHO,
    name: 'Boho',
    description: 'Eclectic, colorful and artistic',
    icon: <i className="fa-solid fa-leaf"></i>,
    color: 'bg-emerald-500'
  },
  {
    id: InteriorStyle.CLASSIC,
    name: 'Classic',
    description: 'Timeless elegance and symmetry',
    icon: <i className="fa-solid fa-landmark"></i>,
    color: 'bg-indigo-600'
  }
];

export const MOCK_PROJECTS = [
  {
    id: '1',
    name: 'Living Room Makeover',
    originalImageUrl: 'https://picsum.photos/seed/room1/800/600',
    redesignedImageUrl: 'https://picsum.photos/seed/redesign1/800/600',
    style: InteriorStyle.MODERN,
    detectedObjects: ['Sofa', 'Coffee Table', 'Lamp'],
    recommendations: [],
    createdAt: new Date(Date.now() - 86400000 * 2)
  },
  {
    id: '2',
    name: 'Master Bedroom',
    originalImageUrl: 'https://picsum.photos/seed/room2/800/600',
    style: InteriorStyle.MINIMALIST,
    detectedObjects: ['Bed', 'Side Table'],
    recommendations: [],
    createdAt: new Date(Date.now() - 86400000 * 5)
  }
];
