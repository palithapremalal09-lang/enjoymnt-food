export const RESTAURANT_CONFIG = {
  name: 'Enjoymant Food',
  locationCity: 'Napoli, Italy',
  whatsappHotline: '+393203288634', // WhatsApp 1
  whatsappHotline2: '+39320725369', // WhatsApp 2
  whatsappDisplay: '3203288634 / 320725369',
  phoneHotline: '08119219195', // Call center
  email: 'enjoymnt@gmail.com',
  address: 'Via dei pellegrini, no 14, Napoli.',
  googleMapsUrl: 'https://maps.google.com/?q=Via+dei+pellegrini+14+Napoli',
  ownerPin: '1234', // Simple PIN to unlock Restaurant Owner Portal
};

export const FOOD_CATEGORIES = [
  {
    id: 'rice_curry',
    translationKey: 'cat_rice_curry',
    name: 'Rice & Curry',
    icon: '🍚',
    subcategories: [
      {
        id: 'sub_chicken_rice',
        translationKey: 'sub_chicken_rice',
        name: 'Chicken Rice',
        items: [
          {
            id: 'rc_01',
            name: 'Sri Lankan Chicken Rice & Curry',
            price: 0.0,
            currency: 'Rs.',
            icon: '🍛',
            description: 'Fragrant samba rice served with authentic spicy Sri Lankan chicken curry, dhal, pol sambol, and seasonal vegetables.',
          },
          {
            id: 'rc_02',
            name: 'Special Chicken Biryani (Sri Lankan Style)',
            price: 0.0,
            currency: 'Rs.',
            icon: '🍗',
            description: 'Spiced aromatic basmati rice with fried chicken, boiled egg, mint sambol, and raita.',
          },
        ],
      },
      {
        id: 'sub_fish_rice',
        translationKey: 'sub_fish_rice',
        name: 'Fish & Seafood',
        items: [
          {
            id: 'rc_03',
            name: 'Traditional Fish Ambul Thiyal Rice',
            price: 0.0,
            currency: 'Rs.',
            icon: '🐟',
            description: 'Authentic sour fish curry with rice, tempered beans, and coconut mallum.',
          },
        ],
      },
      {
        id: 'sub_veg_rice',
        translationKey: 'sub_veg_rice',
        name: 'Vegetarian Rice',
        items: [
          {
            id: 'rc_04',
            name: 'Village Style Vegetarian Rice & Curry',
            price: 0.0,
            currency: 'Rs.',
            icon: '🥗',
            description: 'Red rice with jackfruit (polos) curry, dhal, mukunuwenna mallum, and papadam.',
          },
        ],
      },
    ],
  },
  {
    id: 'kottu_roti',
    translationKey: 'cat_kottu_roti',
    name: 'Kottu & Roti',
    icon: '🥘',
    subcategories: [
      {
        id: 'sub_chicken_kottu',
        translationKey: 'sub_chicken_kottu',
        name: 'Chicken Kottu',
        items: [
          {
            id: 'kr_01',
            name: 'Spicy Sri Lankan Chicken Kottu Roti',
            price: 0.0,
            currency: 'Rs.',
            icon: '🥘',
            description: 'Chopped godamba roti tossed with spicy chicken curry, eggs, leeks, and onions.',
          },
        ],
      },
      {
        id: 'sub_cheese_kottu',
        translationKey: 'sub_cheese_kottu',
        name: 'Cheese Kottu',
        items: [
          {
            id: 'kr_02',
            name: 'Creamy Napoli Cheese Kottu',
            price: 0.0,
            currency: 'Rs.',
            icon: '🧀',
            description: 'Classic Sri Lankan chicken kottu blended with melted Italian mozzarella cheese.',
          },
        ],
      },
      {
        id: 'sub_egg_kottu',
        translationKey: 'sub_egg_kottu',
        name: 'Egg & Veg Kottu',
        items: [
          {
            id: 'kr_03',
            name: 'Egg Kottu Roti',
            price: 0.0,
            currency: 'Rs.',
            icon: '🍳',
            description: 'Wholesome egg kottu prepared with fresh garden vegetables and Sri Lankan spices.',
          },
        ],
      },
    ],
  },
  {
    id: 'short_eats',
    translationKey: 'cat_short_eats',
    name: 'Short Eats & Snacks',
    icon: '🥟',
    subcategories: [
      {
        id: 'sub_rolls_patties',
        translationKey: 'sub_rolls_patties',
        name: 'Rolls & Patties',
        items: [
          {
            id: 'se_01',
            name: 'Sri Lankan Fish Chinese Rolls (Pair)',
            price: 0.0,
            currency: 'Rs.',
            icon: '🥖',
            description: 'Crispy crumbed pancake rolls filled with spiced mackerel, potatoes, and black pepper.',
          },
          {
            id: 'se_02',
            name: 'Baked Chicken Patties (Pair)',
            price: 0.0,
            currency: 'Rs.',
            icon: '🥟',
            description: 'Golden pastry pockets stuffed with minced seasoned chicken and caramelized onions.',
          },
        ],
      },
      {
        id: 'sub_cutlets_vadai',
        translationKey: 'sub_cutlets_vadai',
        name: 'Cutlets & Vadai',
        items: [
          {
            id: 'se_03',
            name: 'Crispy Fish Cutlets (Portion of 3)',
            price: 0.0,
            currency: 'Rs.',
            icon: '🧆',
            description: 'Spiced fish and potato croquette balls breaded and fried to golden crispness.',
          },
          {
            id: 'se_04',
            name: 'Ulundu Vadai with Chutney',
            price: 0.0,
            currency: 'Rs.',
            icon: '🥯',
            description: 'Crispy savory lentil doughnuts served with spicy coconut sambol.',
          },
        ],
      },
    ],
  },
  {
    id: 'desserts_drinks',
    translationKey: 'cat_desserts_drinks',
    name: 'Drinks & Desserts',
    icon: '🍹',
    subcategories: [
      {
        id: 'sub_sri_lankan_tea',
        translationKey: 'sub_sri_lankan_tea',
        name: 'Ceylon Tea & Milo',
        items: [
          {
            id: 'dd_01',
            name: 'Authentic Ceylon Ginger Milk Tea',
            price: 0.0,
            currency: 'Rs.',
            icon: '☕',
            description: 'Strong Ceylon black tea brewed with fresh crushed ginger and sweetened milk.',
          },
          {
            id: 'dd_02',
            name: 'Iced Milo Dinosaur',
            price: 0.0,
            currency: 'Rs.',
            icon: '🥤',
            description: 'Rich chocolate malt drink topped with extra heaping spoonfuls of Milo powder.',
          },
        ],
      },
      {
        id: 'sub_sweet_treats',
        translationKey: 'sub_sweet_treats',
        name: 'Watalappan & Sweets',
        items: [
          {
            id: 'dd_03',
            name: 'Traditional Steamed Watalappan',
            price: 0.0,
            currency: 'Rs.',
            icon: '🍮',
            description: 'Decadent coconut milk and kitul jaggery pudding infused with cardamom, nutmeg, and cashew nuts.',
          },
        ],
      },
    ],
  },
];
