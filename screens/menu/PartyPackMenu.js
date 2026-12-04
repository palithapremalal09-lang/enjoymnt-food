import React from 'react';
import MenuCategoryList from '../../components/MenuCategoryList';

export const PARTY_PACK_ITEMS = [
  {
    id: 'pp_01',
    name: 'Family Biryani Party Pack',
    price: 25.0,
    priceDisplay: '€ 25.00+ (Discuss)',
    currency: '€',
    rating: 4.9,
    icon: '🎉',
    isDiscussable: true,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    description: 'Generous Chicken Biryani platter for 3–5 guests with eggs, devilled chicken & raita. Discuss price €25+.',
  },
  {
    id: 'pp_02',
    name: 'Sri Lankan Rice & Curry Feast Pack',
    price: 30.0,
    priceDisplay: '€ 30.00+ (Discuss)',
    currency: '€',
    rating: 4.9,
    icon: '🍛',
    isDiscussable: true,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
    description: 'Group rice & curry feast with 2 meats, 4 veg curries, papadam & watalappan. Discuss price €25+.',
  },
  {
    id: 'pp_03',
    name: 'Kottu & Devilled Party Combo',
    price: 35.0,
    priceDisplay: '€ 35.00+ (Discuss)',
    currency: '€',
    rating: 4.8,
    icon: '🥘',
    isDiscussable: true,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    description: 'Large Chicken & Cheese Kottu tray paired with Devilled Chicken & Rolls. Discuss price €25+.',
  },
  {
    id: 'pp_04',
    name: 'Custom Event & Celebration Pack',
    price: 25.0,
    priceDisplay: 'From € 25.00+ (Discuss)',
    currency: '€',
    rating: 5.0,
    icon: '🎊',
    isDiscussable: true,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    description: 'Tailored party menu for birthdays & gatherings in Napoli. Tap Discuss to customize (€25 Up).',
  },
];

/**
 * Menu Category 8: Party Pack Menu (Discuss €25 Up).
 */
const PartyPackMenu = ({ searchQuery, title }) => {
  return (
    <MenuCategoryList
      title={title || '8. Party Pack Menu (€25 Up • Discuss)'}
      subtitle="Customizable party packs starting from €25+ — tap Discuss to chat on WhatsApp"
      items={PARTY_PACK_ITEMS}
      searchQuery={searchQuery}
    />
  );
};

export default PartyPackMenu;
