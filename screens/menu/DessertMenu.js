import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const DESSERT_ITEMS = [
  {
    id: 'ds_01',
    name: 'Traditional Steamed Watalappan',
    price: 5.5,
    currency: '€',
    rating: 4.9,
    icon: '🍮',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    description: 'Authentic coconut milk & kitul jaggery custard spiced with cardamom and cashews.',
  },
  {
    id: 'ds_02',
    name: 'Classic Caramel Pudding',
    price: 5.0,
    currency: '€',
    rating: 4.8,
    icon: '🍮',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
    description: 'Silky baked vanilla custard glazed with rich golden caramel syrup.',
  },
  {
    id: 'ds_03',
    name: 'Italian Napoli Tiramisu',
    price: 5.5,
    currency: '€',
    rating: 4.8,
    icon: '🍰',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    description: 'Espresso-soaked ladyfingers layered with whipped mascarpone cream and cocoa.',
  },
  {
    id: 'ds_04',
    name: 'Warm Chocolate Brownie & Ice Cream',
    price: 6.0,
    currency: '€',
    rating: 4.9,
    icon: '🍨',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
    description: 'Fudgy dark chocolate brownie served warm with vanilla bean gelato.',
  },
];

/**
 * Menu Category 6: Dessert.
 */
const DessertMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '6. Dessert'}
      subtitle="Sweet Sri Lankan & Italian desserts to finish your meal"
      items={DESSERT_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default DessertMenu;
