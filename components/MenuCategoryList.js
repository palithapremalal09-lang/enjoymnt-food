import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { RESTAURANT_CONFIG } from '../constants/restaurantData';

/**
 * Shared category list renderer used by the 8 menu category files.
 * Supports Half/Full portion selection, +/- cart controls, favorites,
 * and a WhatsApp "Discuss" action for Party Pack items (€25+).
 */
const MenuCategoryList = ({ title, subtitle, items, searchQuery = '' }) => {
  const { cart, addToCart, updateCartQuantity, t } = useApp();
  const [favorites, setFavorites] = useState({});
  const [selectedPortions, setSelectedPortions] = useState({});

  const toggleFavorite = (itemId) => {
    setFavorites((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const getActivePortion = (dish) => {
    if (dish.halfPrice == null || dish.fullPrice == null) return null;
    const chosen = selectedPortions[dish.id] || 'half';
    return {
      key: chosen,
      label: chosen === 'half' ? 'Half Portion' : 'Full Portion',
      price: chosen === 'half' ? dish.halfPrice : dish.fullPrice,
    };
  };

  const getCartItemId = (dish, portion) => {
    return portion ? `${dish.id}_${portion.key}` : dish.id;
  };

  const getItemQuantity = (cartItemId) => {
    const found = cart.find((entry) => entry.item.id === cartItemId);
    return found ? found.quantity : 0;
  };

  const handleAdd = (dish, portion) => {
    const cartId = getCartItemId(dish, portion);
    const itemName = portion ? `${dish.name} (${portion.label})` : dish.name;
    const itemPrice = portion ? portion.price : dish.price;

    addToCart(
      {
        id: cartId,
        name: itemName,
        price: itemPrice,
        currency: dish.currency || '€',
        icon: dish.icon || '🍽️',
        image: dish.image || null,
      },
      1
    );
  };

  const handleDiscussPartyPack = (dish) => {
    const cleanPhone = RESTAURANT_CONFIG.whatsappHotline.replace('+', '').replace(/\s+/g, '');
    const message = `Hello ${RESTAURANT_CONFIG.name}! I would like to discuss the Party Pack Menu (€25+):\n*${dish.name}*\nPlease share details and pricing.`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    Linking.openURL(url).catch(() =>
      Alert.alert('WhatsApp', `Please contact us on WhatsApp: ${RESTAURANT_CONFIG.whatsappDisplay}`)
    );
  };

  const filteredItems = items.filter((dish) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      dish.name.toLowerCase().includes(q) ||
      (dish.description && dish.description.toLowerCase().includes(q))
    );
  });

  if (searchQuery.trim() && filteredItems.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.sectionTitleBox}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {!!subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
      </View>

      {filteredItems.map((dish) => {
        const portion = getActivePortion(dish);
        const cartItemId = getCartItemId(dish, portion);
        const qty = getItemQuantity(cartItemId);
        const isFav = !!favorites[dish.id];
        const activePrice = portion ? portion.price : dish.price;

        return (
          <View key={dish.id} style={styles.card}>
            {/* Dish Thumbnail */}
            <View style={styles.imageWrapper}>
              <Image
                source={{ uri: dish.image }}
                style={styles.dishImage}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={styles.favoriteBadge}
                activeOpacity={0.7}
                onPress={() => toggleFavorite(dish.id)}
              >
                <Ionicons
                  name={isFav ? 'heart' : 'heart-outline'}
                  size={16}
                  color={isFav ? '#E53935' : '#FFFFFF'}
                />
              </TouchableOpacity>
            </View>

            {/* Dish Info & Controls */}
            <View style={styles.infoCol}>
              <View style={styles.topRow}>
                <Text style={styles.dishName} numberOfLines={2}>
                  {dish.name}
                </Text>
              </View>

              <Text style={styles.dishDesc} numberOfLines={2}>
                {dish.description}
              </Text>

              {/* Half Portion / Full Portion Selector */}
              {portion && (
                <View style={styles.portionRow}>
                  <TouchableOpacity
                    style={[
                      styles.portionBtn,
                      portion.key === 'half' && styles.portionBtnActive,
                    ]}
                    activeOpacity={0.8}
                    onPress={() =>
                      setSelectedPortions((prev) => ({ ...prev, [dish.id]: 'half' }))
                    }
                  >
                    <Text
                      style={[
                        styles.portionBtnText,
                        portion.key === 'half' && styles.portionBtnTextActive,
                      ]}
                    >
                      Half €{dish.halfPrice}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.portionBtn,
                      portion.key === 'full' && styles.portionBtnActive,
                    ]}
                    activeOpacity={0.8}
                    onPress={() =>
                      setSelectedPortions((prev) => ({ ...prev, [dish.id]: 'full' }))
                    }
                  >
                    <Text
                      style={[
                        styles.portionBtnText,
                        portion.key === 'full' && styles.portionBtnTextActive,
                      ]}
                    >
                      Full €{dish.fullPrice}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={styles.metaRow}>
                {dish.rating && !portion && (
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={12} color="#FFB300" />
                    <Text style={styles.ratingText}>{dish.rating}</Text>
                  </View>
                )}

                <Text style={styles.priceText} numberOfLines={1}>
                  {dish.priceDisplay || `${dish.currency || '€'} ${activePrice.toFixed(2)}`}
                </Text>

                {dish.isDiscussable ? (
                  <View style={styles.partyActionsRow}>
                    <TouchableOpacity
                      style={styles.discussBtn}
                      activeOpacity={0.85}
                      onPress={() => handleDiscussPartyPack(dish)}
                    >
                      <Ionicons name="logo-whatsapp" size={13} color="#FFFFFF" />
                      <Text style={styles.discussBtnText}>{t('discussBtn')}</Text>
                    </TouchableOpacity>

                    {qty > 0 ? (
                      <View style={[styles.qtyControlRow, { marginLeft: 6 }]}>
                        <TouchableOpacity
                          style={styles.qtyMinusBtn}
                          activeOpacity={0.8}
                          onPress={() => updateCartQuantity(cartItemId, -1)}
                        >
                          <Feather name="minus" size={13} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={styles.qtyCountText}>{qty}</Text>
                        <TouchableOpacity
                          style={styles.qtyPlusBtn}
                          activeOpacity={0.8}
                          onPress={() => handleAdd(dish, portion)}
                        >
                          <Feather name="plus" size={13} color="#FFFFFF" />
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={[styles.circleAddBtn, { marginLeft: 6 }]}
                        activeOpacity={0.85}
                        onPress={() => handleAdd(dish, portion)}
                      >
                        <Feather name="plus" size={15} color="#FFFFFF" />
                      </TouchableOpacity>
                    )}
                  </View>
                ) : qty > 0 ? (
                  <View style={styles.qtyControlRow}>
                    <TouchableOpacity
                      style={styles.qtyMinusBtn}
                      activeOpacity={0.8}
                      onPress={() => updateCartQuantity(cartItemId, -1)}
                    >
                      <Feather name="minus" size={14} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.qtyCountText}>{qty}</Text>
                    <TouchableOpacity
                      style={styles.qtyPlusBtn}
                      activeOpacity={0.8}
                      onPress={() => handleAdd(dish, portion)}
                    >
                      <Feather name="plus" size={14} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.addBtn}
                    activeOpacity={0.85}
                    onPress={() => handleAdd(dish, portion)}
                  >
                    <Feather name="plus" size={16} color="#FFFFFF" />
                    <Text style={styles.addBtnText}>{t('addBtn')}</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 14,
  },
  sectionTitleBox: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2E1807',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#795548',
    marginTop: 2,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0ECE6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  imageWrapper: {
    width: 96,
    height: 96,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#EFEBE9',
    position: 'relative',
  },
  dishImage: {
    width: '100%',
    height: '100%',
  },
  favoriteBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCol: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dishName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#212121',
  },
  dishDesc: {
    fontSize: 12,
    color: '#6D4C41',
    lineHeight: 16,
    marginTop: 3,
  },
  portionRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
  },
  portionBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: '#F5ECE6',
    borderWidth: 1,
    borderColor: '#E0D2C8',
  },
  portionBtnActive: {
    backgroundColor: '#FF6D00',
    borderColor: '#FF6D00',
  },
  portionBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5D4037',
  },
  portionBtnTextActive: {
    color: '#FFFFFF',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 6,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#424242',
    marginLeft: 3,
  },
  priceText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '900',
    color: '#FF6D00',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6D00',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 3,
  },
  partyActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discussBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#25D366',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 14,
  },
  discussBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 4,
  },
  circleAddBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF6D00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderRadius: 16,
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: '#FFE0B2',
  },
  qtyMinusBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D84315',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyCountText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#3E2723',
    marginHorizontal: 7,
    minWidth: 12,
    textAlign: 'center',
  },
  qtyPlusBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6D00',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MenuCategoryList;
