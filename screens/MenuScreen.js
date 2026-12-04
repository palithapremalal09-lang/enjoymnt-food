import React, { useState, useCallback, useEffect } from 'react';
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
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { RESTAURANT_CONFIG } from '../constants/restaurantData';

// 8 Separate Menu Category Files
import PastrySweetsMenu from './menu/PastrySweetsMenu';
import LunchMenu from './menu/LunchMenu';
import DrinksBeveragesMenu from './menu/DrinksBeveragesMenu';
import PastaMenu from './menu/PastaMenu';
import DevilledMenu from './menu/DevilledMenu';
import DessertMenu from './menu/DessertMenu';
import ChopsueyMenu from './menu/ChopsueyMenu';
import PartyPackMenu from './menu/PartyPackMenu';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 32 - 24) / 4; // 4 cards per row x 2 rows = 8 Category Cards

const MENU_CATEGORIES = [
  {
    key: 'pastry_sweets',
    label: 'Pastry & Sweets',
    fullTitle: '1. Pastry & Sweets',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=300&q=80',
    Component: PastrySweetsMenu,
  },
  {
    key: 'lunch',
    label: 'Lunch',
    fullTitle: '2. Lunch',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=300&q=80',
    Component: LunchMenu,
  },
  {
    key: 'drinks_beverages',
    label: 'Drinks & Beverages',
    fullTitle: '3. Drinks & Beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=300&q=80',
    Component: DrinksBeveragesMenu,
  },
  {
    key: 'pasta',
    label: 'Pasta',
    fullTitle: '4. Pasta',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?auto=format&fit=crop&w=300&q=80',
    Component: PastaMenu,
  },
  {
    key: 'devilled',
    label: 'Devilled',
    fullTitle: '5. Devilled',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=300&q=80',
    Component: DevilledMenu,
  },
  {
    key: 'dessert',
    label: 'Dessert',
    fullTitle: '6. Dessert',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
    Component: DessertMenu,
  },
  {
    key: 'chopsuey',
    label: 'Chopsuey',
    fullTitle: '7. Chopsuey',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=300&q=80',
    Component: ChopsueyMenu,
  },
  {
    key: 'party_pack',
    label: 'Party Pack €25+',
    fullTitle: '8. Party Pack Menu (Discuss • €25 Up)',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=300&q=80',
    Component: PartyPackMenu,
  },
];

/**
 * Full Restaurant Menu screen displaying all 8 Category Cards and modular menu lists.
 */
const MenuScreen = ({ navigation, route }) => {
  const { t, cartCount, cartTotal } = useApp();
  const insets = useSafeAreaInsets();

  const initialCategory = route?.params?.initialTab || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (route?.params?.initialTab) {
      setSelectedCategory(route.params.initialTab);
    }
  }, [route?.params?.initialTab]);

  // Handle Android Hardware Back Button cleanly
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.navigate('HomeScreen');
        }
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
  );

  const handleCategoryPress = (key) => {
    setSelectedCategory((prev) => (prev === key ? 'all' : key));
  };

  const visibleCategories =
    selectedCategory === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.key === selectedCategory);

  const safeTopPadding = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 20
  );
  const safeBottomPadding = Math.max(insets.bottom, 10);

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ======================================================== */}
      {/* 1. DARK CHOCOLATE BROWN HEADER                           */}
      {/* ======================================================== */}
      <View style={[styles.headerContainer, { paddingTop: safeTopPadding + 8 }]}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity
            style={styles.backIconBtn}
            activeOpacity={0.8}
            onPress={() => {
              if (navigation.canGoBack()) {
                navigation.goBack();
              } else {
                navigation.navigate('HomeScreen');
              }
            }}
          >
            <Feather name="arrow-left" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerTitleBox}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {RESTAURANT_CONFIG.name.toUpperCase()} • MENU
            </Text>
            <Text style={styles.headerSubtitle}>{t('menuSubtitle')}</Text>
          </View>

          <TouchableOpacity
            style={styles.headerCartBtn}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('MyOdrpay')}
          >
            <Feather name="shopping-bag" size={20} color="#FFFFFF" />
            {cartCount > 0 && (
              <View style={styles.headerCartBadge}>
                <Text style={styles.headerCartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarWrapper}>
          <Feather name="search" size={18} color="#757575" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={t('searchDishes')}
            placeholderTextColor="#8C8C8C"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {!!searchQuery && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#8D6E63" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ======================================================== */}
      {/* 2. SCROLLABLE BODY: 8 CATEGORY CARDS + MENU ITEMS        */}
      {/* ======================================================== */}
      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingBottom: safeBottomPadding + (cartCount > 0 ? 140 : 84) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Categories Header with "All Items" toggle */}
        <View style={styles.categoriesHeaderRow}>
          <Text style={styles.categoriesHeading}>{t('menuCategoriesCount')}</Text>
          <TouchableOpacity
            style={[
              styles.allItemsChip,
              selectedCategory === 'all' && styles.allItemsChipActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.allItemsChipText,
                selectedCategory === 'all' && styles.allItemsChipTextActive,
              ]}
            >
              {t('allItems')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 8 Category Cards Grid (4 x 2) */}
        <View style={styles.categoryCardsGrid}>
          {MENU_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                style={[
                  styles.categoryCard,
                  isSelected && styles.categoryCardSelected,
                ]}
                activeOpacity={0.85}
                onPress={() => handleCategoryPress(cat.key)}
              >
                <View style={styles.categoryThumbWrapper}>
                  <Image
                    source={{ uri: cat.image }}
                    style={styles.categoryThumb}
                    resizeMode="cover"
                  />
                </View>
                <Text
                  style={[
                    styles.categoryCardLabel,
                    isSelected && styles.categoryCardLabelSelected,
                  ]}
                  numberOfLines={2}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Selected / All Menu Category Lists */}
        <View style={styles.menuSectionsContainer}>
          {visibleCategories.map((cat) => {
            const CategoryComponent = cat.Component;
            return (
              <CategoryComponent
                key={cat.key}
                searchQuery={searchQuery}
                title={cat.fullTitle}
              />
            );
          })}
        </View>
      </ScrollView>

      {/* ======================================================== */}
      {/* 3. FLOATING VIEW CART BAR (WHEN ITEMS IN CART)           */}
      {/* ======================================================== */}
      {cartCount > 0 && (
        <View style={[styles.floatingCartWrapper, { bottom: safeBottomPadding + 68 }]}>
          <TouchableOpacity
            style={styles.floatingCartBar}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('MyOdrpay')}
          >
            <View style={styles.cartSummaryLeft}>
              <View style={styles.cartQtyPill}>
                <Text style={styles.cartQtyPillText}>{cartCount}</Text>
              </View>
              <Text style={styles.floatingCartLabel}>{t('viewCart')}</Text>
            </View>
            <View style={styles.cartSummaryRight}>
              <Text style={styles.floatingCartTotal}>€ {cartTotal.toFixed(2)}</Text>
              <Feather name="chevron-right" size={18} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* ======================================================== */}
      {/* 4. FIXED BOTTOM NAVIGATION BAR (MENU ACTIVE)             */}
      {/* ======================================================== */}
      <View style={[styles.bottomNavBar, { paddingBottom: safeBottomPadding }]}>
        {/* 1. Home */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('HomeScreen')}
        >
          <Feather name="home" size={22} color="#FFFFFF" />
          <Text style={styles.navItemLabel}>Home</Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 2. Menu (Active) */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => setSelectedCategory('all')}
        >
          <MaterialCommunityIcons name="silverware-fork-knife" size={22} color="#FF6D00" />
          <Text style={[styles.navItemLabel, styles.navItemLabelActive]}>Menu</Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 3. Cart */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('MyOdrpay')}
        >
          <View style={styles.cartIconWrapper}>
            <Feather name="shopping-cart" size={22} color="#FFFFFF" />
            {cartCount > 0 && (
              <View style={styles.cartBadgeRed}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </View>
          <Text style={styles.navItemLabel}>Cart</Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 4. My Order */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('DetailsScreen')}
        >
          <Feather name="clipboard" size={22} color="#FFFFFF" />
          <Text style={styles.navItemLabel}>My Order</Text>
        </TouchableOpacity>

        <View style={styles.navSeparator} />

        {/* 5. Profile */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('ProfileScreen')}
        >
          <Feather name="user" size={22} color="#FFFFFF" />
          <Text style={styles.navItemLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#FAF5EF',
  },
  headerContainer: {
    backgroundColor: '#351605',
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 6,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  backIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#4A220B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleBox: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.6,
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#FFCC80',
    marginTop: 2,
  },
  headerCartBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#4A220B',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  headerCartBadge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: '#FF6D00',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  headerCartBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5ECE3',
    height: 44,
    borderRadius: 22,
    paddingHorizontal: 14,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#212121',
    fontWeight: '500',
  },

  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },

  // 8 Category Cards Grid
  categoriesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  categoriesHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: '#2E1807',
  },
  allItemsChip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E0D6CC',
  },
  allItemsChipActive: {
    backgroundColor: '#FF6D00',
    borderColor: '#FF6D00',
  },
  allItemsChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5D4037',
  },
  allItemsChipTextActive: {
    color: '#FFFFFF',
  },
  categoryCardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  categoryCard: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 5,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: '#EFEBE9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryCardSelected: {
    borderColor: '#FF6D00',
    backgroundColor: '#FFF3E0',
  },
  categoryThumbWrapper: {
    width: '100%',
    height: 46,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#EFEBE9',
  },
  categoryThumb: {
    width: '100%',
    height: '100%',
  },
  categoryCardLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#4E342E',
    textAlign: 'center',
    marginTop: 5,
    minHeight: 26,
    lineHeight: 13,
  },
  categoryCardLabelSelected: {
    color: '#E65100',
    fontWeight: '900',
  },

  menuSectionsContainer: {
    marginTop: 4,
  },

  // Floating Cart Checkout Bar
  floatingCartWrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
  },
  floatingCartBar: {
    backgroundColor: '#FF6D00',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#FF6D00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  cartSummaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartQtyPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 10,
  },
  cartQtyPillText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#E65100',
  },
  floatingCartLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  cartSummaryRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  floatingCartTotal: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
    marginRight: 4,
  },

  // Fixed Bottom Navigation Bar
  bottomNavBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#351605',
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
    color: '#FF6D00',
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

export default MenuScreen;
