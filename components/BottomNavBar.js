import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

/**
 * Shared 5-tab Bottom Navigation Bar:
 * 1. Home | 2. Menu | 3. Cart | 4. My Order | 5. Profile
 */
const BottomNavBar = ({ activeTab, navigation }) => {
  const { cartCount, t } = useApp();
  const insets = useSafeAreaInsets();
  const safeBottomPadding = Math.max(insets.bottom, 10);

  return (
    <View style={[styles.bottomNavBar, { paddingBottom: safeBottomPadding }]}>
      {/* 1. Home */}
      <TouchableOpacity
        style={styles.navItem}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('HomeScreen')}
      >
        <Feather
          name="home"
          size={22}
          color={activeTab === 'Home' ? '#FF6D00' : '#FFFFFF'}
        />
        <Text style={[styles.navItemLabel, activeTab === 'Home' && styles.navItemLabelActive]}>
          {t('navHome')}
        </Text>
      </TouchableOpacity>

      <View style={styles.navSeparator} />

      {/* 2. Menu */}
      <TouchableOpacity
        style={styles.navItem}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('MenuScreen')}
      >
        <MaterialCommunityIcons
          name="silverware-fork-knife"
          size={22}
          color={activeTab === 'Menu' ? '#FF6D00' : '#FFFFFF'}
        />
        <Text style={[styles.navItemLabel, activeTab === 'Menu' && styles.navItemLabelActive]}>
          {t('navMenu')}
        </Text>
      </TouchableOpacity>

      <View style={styles.navSeparator} />

      {/* 3. Cart */}
      <TouchableOpacity
        style={styles.navItem}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('MyOdrpay')}
      >
        <View style={styles.cartIconWrapper}>
          <Feather
            name="shopping-cart"
            size={22}
            color={activeTab === 'Cart' ? '#FF6D00' : '#FFFFFF'}
          />
          {cartCount > 0 && (
            <View style={styles.cartBadgeRed}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </View>
        <Text style={[styles.navItemLabel, activeTab === 'Cart' && styles.navItemLabelActive]}>
          {t('navCart')}
        </Text>
      </TouchableOpacity>

      <View style={styles.navSeparator} />

      {/* 4. My Order */}
      <TouchableOpacity
        style={styles.navItem}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('DetailsScreen')}
      >
        <Feather
          name="clipboard"
          size={22}
          color={activeTab === 'My Order' ? '#FF6D00' : '#FFFFFF'}
        />
        <Text
          style={[styles.navItemLabel, activeTab === 'My Order' && styles.navItemLabelActive]}
        >
          {t('navMyOrder')}
        </Text>
      </TouchableOpacity>

      <View style={styles.navSeparator} />

      {/* 5. Profile */}
      <TouchableOpacity
        style={styles.navItem}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('ProfileScreen')}
      >
        <Feather
          name="user"
          size={22}
          color={activeTab === 'Profile' ? '#FF6D00' : '#FFFFFF'}
        />
        <Text style={[styles.navItemLabel, activeTab === 'Profile' && styles.navItemLabelActive]}>
          {t('navProfile')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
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
    zIndex: 50,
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

export default BottomNavBar;
