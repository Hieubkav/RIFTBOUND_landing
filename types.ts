import React from 'react';

export interface CardData {
  id: string;
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  cost: number;
  type: 'Legend' | 'Spell' | 'Unit';
  stats?: {
    attack: number;
    health: number;
  };
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  faction: 'Ionia' | 'Noxus' | 'Void' | 'Shadow' | 'Zaun' | 'Freljord' | 'Demacia' | 'Bandle City' | 'Shurima' | 'Targon';
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}