import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const DEVILLED_ITEMS = [
  {
    id: 'dv_01',
    name: 'Spicy Devilled Chicken',
    price: 12.5,
    currency: '€',
    rating: 4.9,
    icon: '🌶️',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy fried chicken chunks wok-tossed with bell peppers, onions, tomato & chili sauce.',
  },
  {
    id: 'dv_02',
    name: 'Devilled Jumbo Prawns',
    price: 15.0,
    currency: '€',
    rating: 4.9,
    icon: '🍤',
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=600&q=80',
    description: 'Succulent tiger prawns glazed in fiery Sri Lankan sweet-and-spicy devilled sauce.',
  },
  {
    id: 'dv_03',
    name: 'Devilled Cuttlefish (Hot Butter)',
    price: 14.0,
    currency: '€',
    rating: 4.8,
    icon: '🦑',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy calamari tossed with chili paste, capsicum, spring onions, and garlic.',
  },
  {
    id: 'dv_04',
    name: 'Devilled Beef Special',
    price: 13.5,
    currency: '€',
    rating: 4.7,
    icon: '🥩',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    description: 'Tender seared beef strips stir-fried with onions, tomatoes, and crushed red chili.',
  },
];

/**
 * Menu Category 5: Devilled.
 */
const DevilledMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '5. Devilled'}
      subtitle="Fiery Sri Lankan wok-tossed devilled meats & seafood"
      items={DEVILLED_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default DevilledMenu;
