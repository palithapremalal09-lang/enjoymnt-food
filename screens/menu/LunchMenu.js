import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const LUNCH_ITEMS = [
  // 1. Fried Rice
  {
    id: 'ln_fr_veg',
    name: '1.1 Vegetable Fried Rice',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.7,
    icon: '🥗',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80',
    description: '1. Fried Rice • Fresh garden vegetables wok-tossed with fragrant basmati rice.',
  },
  {
    id: 'ln_fr_egg',
    name: '1.2 Egg Fried Rice',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.8,
    icon: '🍳',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    description: '1. Fried Rice • Golden scrambled eggs, spring onions & seasoned rice.',
  },
  {
    id: 'ln_fr_chicken',
    name: '1.3 Chicken Fried Rice',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.9,
    icon: '🍗',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    description: '1. Fried Rice • Tender spiced chicken strips tossed with basmati fried rice.',
  },
  {
    id: 'ln_fr_fish',
    name: '1.4 Fish Fried Rice',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.8,
    icon: '🐟',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    description: '1. Fried Rice • Savory seasoned fish pieces & aromatic fried rice.',
  },
  {
    id: 'ln_fr_mix',
    name: '1.5 Mix Fried Rice',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.9,
    icon: '🍛',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
    description: '1. Fried Rice • Chicken, fish, prawns, egg & vegetables mixed fried rice.',
  },

  // 2. Rice & Curry
  {
    id: 'ln_rc_veg_egg',
    name: '2.1 Rice & Curry (Veg / Egg)',
    price: 5.0,
    halfPrice: 5.0,
    fullPrice: 10.0,
    currency: '€',
    rating: 4.8,
    icon: '🍛',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    description: '2. Rice & Curry • Authentic Sri Lankan rice with dhal, veg curries & papadam.',
  },
  {
    id: 'ln_rc_chicken_fish',
    name: '2.2 Rice & Curry (Chicken / Fish)',
    price: 6.0,
    halfPrice: 6.0,
    fullPrice: 12.0,
    currency: '€',
    rating: 4.9,
    icon: '🍗',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
    description: '2. Rice & Curry • Steamed rice with spicy chicken or fish curry & 3 veg sides.',
  },

  // 3. Kottu
  {
    id: 'ln_kt_veg',
    name: '3.1 Vegetable Kottu',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.7,
    icon: '🥗',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    description: '3. Kottu • Chopped godamba roti stir-fried with fresh vegetables & spices.',
  },
  {
    id: 'ln_kt_egg',
    name: '3.2 Egg Kottu',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.8,
    icon: '🍳',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    description: '3. Kottu • Hot chopped roti tossed with eggs, leeks, onions & curry gravy.',
  },
  {
    id: 'ln_kt_chicken',
    name: '3.3 Chicken Kottu',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.9,
    icon: '🥘',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    description: '3. Kottu • Classic spicy Sri Lankan chicken kottu roti made to order.',
  },
  {
    id: 'ln_kt_fish',
    name: '3.4 Fish Kottu',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.8,
    icon: '🐟',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    description: '3. Kottu • Spiced fish & godamba roti chopped on the hot griddle.',
  },
  {
    id: 'ln_kt_idiappa',
    name: '3.5 Idiappa Kottu',
    price: 8.0,
    halfPrice: 8.0,
    fullPrice: 13.0,
    currency: '€',
    rating: 4.9,
    icon: '🍜',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    description: '3. Kottu • Traditional string hopper (idiappa) kottu with spicy curry.',
  },
];

/**
 * Menu Category 2: Lunch (Fried Rice, Rice & Curry, Kottu with Half/Full Portions in €).
 */
const LunchMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '2. Lunch'}
      subtitle="Fried Rice, Rice & Curry, and Kottu • Select Half or Full Portion (€)"
      items={LUNCH_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default LunchMenu;
