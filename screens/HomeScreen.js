import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  Image,
  Dimensions,
  Platform,
  BackHandler,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
  FontAwesome5,
} from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { RESTAURANT_CONFIG } from '../constants/restaurantData';

const { width } = Dimensions.get('window');

// 1. Food Categories matching the uploaded reference image
const CATEGORIES = [
  {
    id: 'all',
    name: 'All',
    isIcon: true,
  },
  {
    id: 'pizza',
    name: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'burgers',
    name: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'rice',
    name: 'Rice',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'pasta',
    name: 'Pasta',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'drinks',
    name: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&q=80',
  },
];

// 2. Popular Dishes matching the reference screenshot exactly
const POPULAR_DISHES = [
  {
    id: 'pop_biryani',
    name: 'Chicken Biryani',
    category: 'rice',
    rating: 4.8,
    reviews: 320,
    price: 10.0,
    priceDisplay: '€ 10.00',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pop_pizza',
    name: 'Cheese Pizza',
    category: 'pizza',
    rating: 4.7,
    reviews: 280,
    price: 12.0,
    priceDisplay: '€ 12.00',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pop_burger',
    name: 'Classic Burger',
    category: 'burgers',
    rating: 4.9,
    reviews: 410,
    price: 9.5,
    priceDisplay: '€ 9.50',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pop_pasta',
    name: 'Creamy Pasta',
    category: 'pasta',
    rating: 4.6,
    reviews: 195,
    price: 11.0,
    priceDisplay: '€ 11.00',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?auto=format&fit=crop&w=600&q=80',
  },
];

const HomeScreen = ({ navigation }) => {
  const { addToCart, updateCartQuantity, removeFromCart, cart, cartCount, t } = useApp();
  const insets = useSafeAreaInsets();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState({});
  const [activeNavTab, setActiveNavTab] = useState('Home');

  // Handle Android Hardware Back Button & keep Home tab active on focus
  useFocusEffect(
    useCallback(() => {
      setActiveNavTab('Home');

      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.navigate('WelcomeScreen');
        }
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
  );

  const toggleFavorite = (itemId) => {
    setFavorites((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const handleAddToCart = (dish) => {
    addToCart(
      {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        currency: '€',
        icon: dish.category === 'pizza' ? '🍕' : '🍗',
        image: dish.image || null,
      },
      1
    );
  };

  const handleDecreaseFromCart = (dishId) => {
    updateCartQuantity(dishId, -1);
  };

  const getItemQuantity = (dishId) => {
    const found = cart.find((entry) => entry.item.id === dishId);
    return found ? found.quantity : 0;
  };

  // Filter popular dishes by selected category & search query
  const displayedDishes = POPULAR_DISHES.filter((dish) => {
    const matchesCategory =
      selectedCategory === 'all' || dish.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      dish.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const safeTopPadding = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 20
  );
  const safeBottomPadding = Math.max(insets.bottom, 12);

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ======================================================== */}
      {/* 1. DARK CHOCOLATE BROWN HEADER SECTION                   */}
      {/* ======================================================== */}
      <View style={[styles.headerContainer, { paddingTop: safeTopPadding + 8 }]}>
        <View style={styles.headerTopRow}>
          {/* Restaurant Logo (enjoymnt-logo.jpg) */}
          <View style={styles.logoAndNameContainer}>
            <View style={styles.chefHatIconBox}>
              <Image
                source={require('../assets/image/enjoymnt-logo.jpg')}
                style={styles.restaurantLogoImage}
                resizeMode="cover"
              />
            </View>

            <View style={styles.nameAndWelcomeContainer}>
              <Text style={styles.restaurantName}>{RESTAURANT_CONFIG.name.toUpperCase()}</Text>
              <Text style={styles.welcomeSubtitle}>{t('welcomeBack')}</Text>
              <View style={styles.curvedOrangeAccentLine} />
            </View>
          </View>

          {/* Right Icons: Notification Bell & Profile Avatar */}
          <View style={styles.headerRightIconsRow}>
            {/* Notification Bell with Red Dot */}
            <TouchableOpacity
              style={styles.notificationBtn}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('DetailsScreen')}
            >
              <Ionicons name="notifications-outline" size={26} color="#FFFFFF" />
              <View style={styles.redNotificationDot} />
            </TouchableOpacity>

            {/* Circular Profile Icon (chaf.webp) */}
            <TouchableOpacity
              style={styles.profileAvatarBtn}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('welcomeScreen')}
            >
              <Image
                source={require('../assets/image/chaf.webp')}
                style={styles.profileLogoImage}
                resizeMode="cover"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Large Floating Search Bar */}
        <View style={styles.searchBarWrapper}>
          <Feather name="search" size={20} color="#757575" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={t('searchFoodDrinks')}
            placeholderTextColor="#8C8C8C"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* ======================================================== */}
      {/* MAIN SCROLLABLE CONTENT (WARM CREAM BACKGROUND)          */}
      {/* ======================================================== */}
      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingBottom: safeBottomPadding + 84 }, // Offset for fixed bottom navigation
        ]}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* ======================================================== */}
        {/* 2. PROMOTIONAL HERO BANNER                               */}
        {/* ======================================================== */}
        <View style={styles.promoBannerCard}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80',
            }}
            style={styles.promoBannerImage}
            resizeMode="cover"
          />
          {/* Subtle Dark Gradient Overlay for High Text Legibility */}
          <View style={styles.promoDarkOverlay}>
            <Text style={styles.promoTitle1}>{t('promoTitle1')}</Text>
            <Text style={styles.promoTitle2}>{t('promoTitle2')}</Text>

            <TouchableOpacity
              style={styles.orderNowButton}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('MenuScreen')}
            >
              <Text style={styles.orderNowText}>{t('orderNow')}</Text>
              <Feather name="chevron-right" size={17} color="#FFFFFF" style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Banner Carousel Indicator Dots */}
        <View style={styles.carouselDotsRow}>
          <View style={[styles.carouselDot, styles.carouselDotActive]} />
          <View style={styles.carouselDot} />
          <View style={styles.carouselDot} />
        </View>

        {/* ======================================================== */}
        {/* 3. FOOD CATEGORIES SECTION                               */}
        {/* ======================================================== */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>{t('categoriesTitle')}</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('MenuScreen')}
            style={styles.seeAllLink}
          >
            <Text style={styles.seeAllText}>{t('seeAll')}</Text>
            <Feather name="chevron-right" size={16} color="#E65100" />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScrollList}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryCard,
                  isSelected && styles.categoryCardSelected,
                ]}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <View style={styles.categoryImageContainer}>
                  {cat.isIcon ? (
                    <View style={styles.allCategoryIconBox}>
                      <Ionicons name="grid" size={26} color="#E65100" />
                    </View>
                  ) : (
                    <Image
                      source={{ uri: cat.image }}
                      style={styles.categoryThumbnail}
                      resizeMode="cover"
                    />
                  )}
                </View>
                <Text
                  style={[
                    styles.categoryLabel,
                    isSelected && styles.categoryLabelSelected,
                  ]}
                  numberOfLines={1}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ======================================================== */}
        {/* 4. POPULAR DISHES (TWO-COLUMN PRODUCT CARDS)             */}
        {/* ======================================================== */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>{t('popularDishes')}</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('MenuScreen')}
            style={styles.seeAllLink}
          >
            <Text style={styles.seeAllText}>{t('seeAll')}</Text>
            <Feather name="chevron-right" size={16} color="#E65100" />
          </TouchableOpacity>
        </View>

        <View style={styles.popularDishesGrid}>
          {displayedDishes.map((dish) => {
            const isFav = !!favorites[dish.id];
            const qty = getItemQuantity(dish.id);
            return (
              <View key={dish.id} style={styles.dishCard}>
                {/* Food Image with Floating Favorite Button & In-Cart Badge */}
                <View style={styles.dishImageWrapper}>
                  <Image
                    source={{ uri: dish.image }}
                    style={styles.dishImage}
                    resizeMode="cover"
                  />
                  {qty > 0 && (
                    <View style={styles.inCartBadge}>
                      <Text style={styles.inCartBadgeText}>
                        {qty} {t('inCart')}
                      </Text>
                    </View>
                  )}
                  <TouchableOpacity
                    style={styles.favoriteButton}
                    activeOpacity={0.7}
                    onPress={() => toggleFavorite(dish.id)}
                  >
                    <Ionicons
                      name={isFav ? 'heart' : 'heart-outline'}
                      size={20}
                      color={isFav ? '#E53935' : '#FFFFFF'}
                    />
                  </TouchableOpacity>
                </View>

                {/* Dish Info: Name, Ratings, Price & Add/Remove Quantity */}
                <View style={styles.dishDetailsBox}>
                  <Text style={styles.dishName} numberOfLines={2}>
                    {dish.name}
                  </Text>

                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#FFB300" />
                    <Text style={styles.ratingNumber}>{dish.rating}</Text>
                    <Text style={styles.reviewsCount}>({dish.reviews})</Text>
                  </View>

                  <View style={styles.priceAndAddRow}>
                    <Text style={styles.dishPriceText}>{dish.priceDisplay}</Text>

                    {qty > 0 ? (
                      /* Quantity Control Stepper: Minus, Count, Plus */
                      <View style={styles.qtyControlRow}>
                        <TouchableOpacity
                          style={styles.qtyMinusBtn}
                          activeOpacity={0.8}
                          onPress={() => handleDecreaseFromCart(dish.id)}
                        >
                          <Feather name="minus" size={15} color="#FFFFFF" />
                        </TouchableOpacity>

                        <Text style={styles.qtyCountText}>{qty}</Text>

                        <TouchableOpacity
                          style={styles.qtyPlusBtn}
                          activeOpacity={0.8}
                          onPress={() => handleAddToCart(dish)}
                        >
                          <Feather name="plus" size={15} color="#FFFFFF" />
                        </TouchableOpacity>
                      </View>
                    ) : (
                      /* Single Orange Circular Plus Button */
                      <TouchableOpacity
                        style={styles.addToCartCircleBtn}
                        activeOpacity={0.8}
                        onPress={() => handleAddToCart(dish)}
                      >
                        <Feather name="plus" size={20} color="#FFFFFF" />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        {/* ======================================================== */}
        {/* 5. SPECIAL OFFERS BANNER (DEEP RED PROMO)                */}
        {/* ======================================================== */}
        <TouchableOpacity
          style={styles.specialOffersBanner}
          activeOpacity={0.88}
          onPress={() => navigation.navigate('MyOdrpay')}
        >
          {/* 3D Gift Box Illustration */}
          <View style={styles.giftBoxIconContainer}>
            <MaterialCommunityIcons name="gift" size={54} color="#FFFFFF" />
          </View>

          {/* Special Offers Headline Text */}
          <View style={styles.offersTextContent}>
            <Text style={styles.specialOffersTitle}>{t('specialOffers')}</Text>
            <Text style={styles.justForYouText}>{t('justForYou')}</Text>
            <View style={styles.curvedOfferAccentLine} />
          </View>

          {/* Discount Badge: UP TO 20% OFF */}
          <View style={styles.discountBadgeSunburst}>
            <Text style={styles.badgeUpToText}>{t('upTo')}</Text>
            <Text style={styles.badgePercentText}>20%</Text>
            <Text style={styles.badgeOffText}>{t('offLabel')}</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* ======================================================== */}
      {/* 6. FIXED BOTTOM NAVIGATION BAR (DARK BROWN)              */}
      {/* ======================================================== */}
      <View style={[styles.bottomNavBar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        {/* 1. Home */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => setActiveNavTab('Home')}
        >
          <Feather
            name="home"
            size={22}
            color={activeNavTab === 'Home' ? '#FF6D00' : '#FFFFFF'}
          />
          <Text
            style={[
              styles.navItemLabel,
              activeNavTab === 'Home' && styles.navItemLabelActive,
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 2. Menu */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => {
            setActiveNavTab('Menu');
            navigation.navigate('MenuScreen');
          }}
        >
          <MaterialCommunityIcons
            name="silverware-fork-knife"
            size={22}
            color={activeNavTab === 'Menu' ? '#FF6D00' : '#FFFFFF'}
          />
          <Text
            style={[
              styles.navItemLabel,
              activeNavTab === 'Menu' && styles.navItemLabelActive,
            ]}
          >
            Menu
          </Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 3. Cart */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => {
            setActiveNavTab('Cart');
            navigation.navigate('MyOdrpay');
          }}
        >
          <View style={styles.cartIconWrapper}>
            <Feather
              name="shopping-cart"
              size={22}
              color={activeNavTab === 'Cart' ? '#FF6D00' : '#FFFFFF'}
            />
            {cartCount > 0 && (
              <View style={styles.cartBadgeRed}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </View>
          <Text
            style={[
              styles.navItemLabel,
              activeNavTab === 'Cart' && styles.navItemLabelActive,
            ]}
          >
            Cart
          </Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 4. My Order */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => {
            setActiveNavTab('My Order');
            navigation.navigate('DetailsScreen');
          }}
        >
          <Feather
            name="clipboard"
            size={22}
            color={activeNavTab === 'My Order' ? '#FF6D00' : '#FFFFFF'}
          />
          <Text
            style={[
              styles.navItemLabel,
              activeNavTab === 'My Order' && styles.navItemLabelActive,
            ]}
          >
            My Order
          </Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 5. Profile */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => {
            setActiveNavTab('Profile');
            navigation.navigate('ProfileScreen');
          }}
        >
          <Feather
            name="user"
            size={22}
            color={activeNavTab === 'Profile' ? '#FF6D00' : '#FFFFFF'}
          />
          <Text
            style={[
              styles.navItemLabel,
              activeNavTab === 'Profile' && styles.navItemLabelActive,
            ]}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#FAF5EF', // Warm cream background matching reference exactly
  },

  // 1. Dark Chocolate Brown Header
  headerContainer: {
    backgroundColor: '#351605', // Deep chocolate brown
    paddingHorizontal: 16,
    paddingBottom: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 10,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  logoAndNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  chefHatIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#4A220B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#602F12',
    overflow: 'hidden',
  },
  restaurantLogoImage: {
    width: '100%',
    height: '100%',
  },
  nameAndWelcomeContainer: {
    justifyContent: 'center',
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.8,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  welcomeSubtitle: {
    fontSize: 13,
    color: '#FBE9E7',
    fontStyle: 'italic',
    fontWeight: '600',
    marginTop: 1,
  },
  curvedOrangeAccentLine: {
    width: 60,
    height: 3,
    backgroundColor: '#FF6D00',
    borderRadius: 2,
    marginTop: 3,
  },
  headerRightIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
    position: 'relative',
  },
  redNotificationDot: {
    position: 'absolute',
    top: 6,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF1744',
  },
  profileAvatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F7EDE2',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  profileLogoImage: {
    width: '100%',
    height: '100%',
  },

  // Search Bar
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5ECE3',
    height: 46,
    borderRadius: 23,
    paddingHorizontal: 16,
    marginTop: 4,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#212121',
    fontWeight: '500',
  },

  // Main Scroll Body
  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // 2. Promotional Food Banner
  promoBannerCard: {
    width: '100%',
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#1E1005',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  promoBannerImage: {
    width: '100%',
    height: '100%',
  },
  promoDarkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(25, 12, 4, 0.45)',
    paddingHorizontal: 20,
    paddingVertical: 18,
    justifyContent: 'center',
  },
  promoTitle1: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    fontStyle: 'italic',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  promoTitle2: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFB300',
    fontStyle: 'italic',
    marginBottom: 14,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  orderNowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FF6D00',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    shadowColor: '#FF6D00',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  orderNowText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  carouselDotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  carouselDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#D7CCC8',
    marginHorizontal: 3,
  },
  carouselDotActive: {
    backgroundColor: '#FF6D00',
    width: 14,
  },

  // Section Headers
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2E1807',
  },
  seeAllLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E65100',
    marginRight: 2,
  },

  // 3. Categories
  categoriesScrollList: {
    paddingBottom: 6,
    marginBottom: 16,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 10,
    width: 68,
  },
  categoryCardSelected: {
    // Selected highlight
  },
  categoryImageContainer: {
    width: 62,
    height: 62,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#EFEBE9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  allCategoryIconBox: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF3E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryThumbnail: {
    width: '100%',
    height: '100%',
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5D4037',
    marginTop: 6,
    textAlign: 'center',
  },
  categoryLabelSelected: {
    fontWeight: '800',
    color: '#E65100',
  },

  // 4. Popular Dishes (Two Column Grid)
  popularDishesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dishCard: {
    width: (width - 42) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0ECE6',
  },
  dishImageWrapper: {
    width: '100%',
    height: 120,
    position: 'relative',
    backgroundColor: '#EFEBE9',
  },
  dishImage: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dishDetailsBox: {
    padding: 10,
  },
  dishName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#212121',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
  ratingNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: '#424242',
    marginLeft: 4,
  },
  reviewsCount: {
    fontSize: 11,
    color: '#757575',
    marginLeft: 3,
  },
  priceAndAddRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dishPriceText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FF6D00',
  },
  addToCartCircleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6D00',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF6D00',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 3,
    elevation: 2,
  },

  // In-cart Badge on image
  inCartBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF6D00',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 2,
  },
  inCartBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // Quantity Stepper Controls (Minus, Count, Plus)
  qtyControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderRadius: 18,
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: '#FFE0B2',
  },
  qtyMinusBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D84315', // Rich burnt orange/red for minus
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyCountText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#3E2723',
    marginHorizontal: 8,
    minWidth: 14,
    textAlign: 'center',
  },
  qtyPlusBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6D00', // Bright orange for plus
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 5. Special Offers Banner
  specialOffersBanner: {
    width: '100%',
    backgroundColor: '#8B1414', // Deep rich red matching screenshot
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    shadowColor: '#8B1414',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  giftBoxIconContainer: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offersTextContent: {
    flex: 1,
    paddingHorizontal: 10,
  },
  specialOffersTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    fontStyle: 'italic',
  },
  justForYouText: {
    fontSize: 19,
    fontWeight: '900',
    color: '#FFCA28',
    fontStyle: 'italic',
    marginTop: 2,
  },
  curvedOfferAccentLine: {
    width: 70,
    height: 3,
    backgroundColor: '#FF6D00',
    borderRadius: 2,
    marginTop: 3,
  },
  discountBadgeSunburst: {
    backgroundColor: '#FFF8E1',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFE082',
  },
  badgeUpToText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#795548',
  },
  badgePercentText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#B71C1C',
    lineHeight: 18,
  },
  badgeOffText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#B71C1C',
  },

  // 6. Fixed Dark Chocolate Brown Bottom Navigation Bar
  bottomNavBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#351605', // Dark chocolate brown matching screenshot
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 10,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navSeparator: {
    width: 1,
    height: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  navItemLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 4,
  },
  navItemLabelActive: {
    color: '#FF6D00', // Bright orange active indicator
    fontWeight: '800',
  },
  cartIconWrapper: {
    position: 'relative',
  },
  cartBadgeRed: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: '#E53935',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFFFFF',
  },
});

export default HomeScreen;
