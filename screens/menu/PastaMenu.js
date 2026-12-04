import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const PASTA_ITEMS = [
  {
    id: 'pop_pasta',
    name: 'Creamy Pasta',
    price: 11.0,
    currency: '€',
    rating: 4.6,
    icon: '🍝',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?auto=format&fit=crop&w=600&q=80',
    description: 'Rich Italian pasta tossed in creamy garlic herb sauce and parmesan cheese.',
  },
  {
    id: 'pa_01',
    name: 'Napoli Tomato Basil Spaghetti',
    price: 10.0,
    currency: '€',
    rating: 4.8,
    icon: '🍝',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
    description: 'Authentic Neapolitan San Marzano tomato sauce with fresh basil and olive oil.',
  },
  {
    id: 'pa_02',
    name: 'Spicy Sri Lankan Chicken Pasta',
    price: 12.0,
    currency: '€',
    rating: 4.9,
    icon: '🔥',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80',
    description: 'Fusion penne pasta stir-fried with spicy roast chicken, chili flakes, and garlic.',
  },
  {
    id: 'pa_03',
    name: 'Baked Mozzarella Penne',
    price: 11.5,
    currency: '€',
    rating: 4.7,
    icon: '🧀',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80',
    description: 'Oven-baked pasta layered with rich tomato meat sauce and bubbling mozzarella.',
  },
];

/**
 * Menu Category 4: Pasta.
 */
const PastaMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '4. Pasta'}
      subtitle="Freshly cooked Italian classics & spicy Sri Lankan fusion pasta"
      items={PASTA_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default PastaMenu;
