import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const CHOPSUEY_ITEMS = [
  {
    id: 'cs_01',
    name: 'Chicken Chopsuey Rice',
    price: 12.5,
    currency: '€',
    rating: 4.8,
    icon: '🥢',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    description: 'Fragrant fried rice topped with savory chicken & crisp vegetable chopsuey gravy.',
  },
  {
    id: 'cs_02',
    name: 'Mixed Seafood Chopsuey Rice',
    price: 14.5,
    currency: '€',
    rating: 4.9,
    icon: '🦐',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
    description: 'Prawns, calamari, fish, and crunchy greens simmered in rich oyster-garlic sauce over rice.',
  },
  {
    id: 'cs_03',
    name: 'Crispy Egg & Chicken Chopsuey Noodles',
    price: 12.0,
    currency: '€',
    rating: 4.7,
    icon: '🍜',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
    description: 'Golden crispy noodles smothered in hot chicken & vegetable chopsuey sauce.',
  },
  {
    id: 'cs_04',
    name: 'Special Vegetable Chopsuey',
    price: 10.5,
    currency: '€',
    rating: 4.6,
    icon: '🥦',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    description: 'Fresh broccoli, baby corn, carrots, mushrooms & cashews in savory sauce with rice.',
  },
];

/**
 * Menu Category 7: Chopsuey.
 */
const ChopsueyMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '7. Chopsuey'}
      subtitle="Savory Sri Lankan-Chinese chopsuey rice & crispy noodles"
      items={CHOPSUEY_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default ChopsueyMenu;
