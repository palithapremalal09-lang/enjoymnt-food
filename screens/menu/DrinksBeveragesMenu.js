import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const DRINKS_BEVERAGES_ITEMS = [
  {
    id: 'db_01',
    name: 'Ceylon Ginger Milk Tea',
    price: 3.5,
    currency: '€',
    rating: 4.9,
    icon: '☕',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=600&q=80',
    description: 'Strong Ceylon black tea brewed with fresh crushed ginger and creamy milk.',
  },
  {
    id: 'db_02',
    name: 'Iced Milo Dinosaur',
    price: 4.5,
    currency: '€',
    rating: 4.8,
    icon: '🥤',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    description: 'Chilled chocolate malt drink topped generously with extra Milo powder.',
  },
  {
    id: 'db_03',
    name: 'Fresh Mango Lassi',
    price: 4.5,
    currency: '€',
    rating: 4.7,
    icon: '🥭',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80',
    description: 'Smooth tropical mango & yogurt smoothie blended fresh to order.',
  },
  {
    id: 'db_04',
    name: 'Italian Espresso / Soft Drinks',
    price: 2.5,
    currency: '€',
    rating: 4.6,
    icon: '🥤',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80',
    description: 'Freshly brewed Napoli espresso or chilled sparkling soft drinks.',
  },
];

/**
 * Menu Category 3: Drinks & Beverages.
 */
const DrinksBeveragesMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '3. Drinks & Beverages'}
      subtitle="Hot Ceylon teas, fresh juices, smoothies & cold beverages"
      items={DRINKS_BEVERAGES_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default DrinksBeveragesMenu;
