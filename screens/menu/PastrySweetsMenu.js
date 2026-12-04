import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const PASTRY_SWEETS_ITEMS = [
  {
    id: 'ps_01',
    name: 'Sri Lankan Fish Rolls (Pair)',
    price: 4.5,
    currency: '€',
    rating: 4.8,
    icon: '🥖',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy crumbed pancake rolls stuffed with spiced mackerel, potatoes, and black pepper.',
  },
  {
    id: 'ps_02',
    name: 'Baked Chicken Patties (Pair)',
    price: 4.0,
    currency: '€',
    rating: 4.7,
    icon: '🥟',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80',
    description: 'Golden flaky pastry pockets filled with minced seasoned chicken and onions.',
  },
  {
    id: 'ps_03',
    name: 'Crispy Fish Cutlets (3 Pcs)',
    price: 4.5,
    currency: '€',
    rating: 4.7,
    icon: '🧆',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
    description: 'Traditional spiced fish and potato croquettes fried to golden perfection.',
  },
  {
    id: 'ps_04',
    name: 'Sri Lankan Traditional Sweets Box',
    price: 6.5,
    currency: '€',
    rating: 4.9,
    icon: '🍬',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    description: 'Assorted kokis, milk toffee, and sweet pastries freshly made in-house.',
  },
];

/**
 * Menu Category 1: Pastry & Sweets.
 */
const PastrySweetsMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '1. Pastry & Sweets'}
      subtitle="Freshly baked Sri Lankan savory pastries & traditional sweets"
      items={PASTRY_SWEETS_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default PastrySweetsMenu;
