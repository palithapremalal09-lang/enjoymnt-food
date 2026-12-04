import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
  Image,
  Alert,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import BottomNavBar from '../components/BottomNavBar';

const MyOdrpay = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const safeTopPadding = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 16
  );
  const safeBottomPadding = Math.max(insets.bottom, 12);

  const {
    t,
    cart,
    updateCartQuantity,
    removeFromCart,
    cartTotal,
    cartCount,
    submitOrder,
  } = useApp();

  // Customer Details Form State
  const [customerName, setCustomerName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [orderDate, setOrderDate] = useState('Today');
  const [preferredTime, setPreferredTime] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle Hardware Back Button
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

  const handleConfirmOrder = async () => {
    if (cart.length === 0) {
      Alert.alert(t('cartEmpty'), t('noItemsSelected'));
      return;
    }

    // Validate required fields
    if (!customerName.trim() || !whatsappNumber.trim() || !preferredTime.trim()) {
      Alert.alert('Required Information', t('fillRequiredFields'));
      return;
    }

    try {
      setIsSubmitting(true);
      const createdOrder = await submitOrder({
        name: customerName.trim(),
        whatsapp: whatsappNumber.trim(),
        date: orderDate.trim(),
        time: preferredTime.trim(),
        notes: additionalNotes.trim(),
      });

      setIsSubmitting(false);

      // Navigate to DetailsScreen to display live order tracking
      navigation.navigate('DetailsScreen');
    } catch (error) {
      setIsSubmitting(false);
      Alert.alert('Error', 'Could not submit order. Please try again.');
    }
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF5EE" />

      {/* Screen Header */}
      <View style={[styles.header, { paddingTop: safeTopPadding + 8 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('HomeScreen');
            }
          }}
        >
          <Text style={styles.backButtonText}>← {t('back')}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('myOrderTitle')}</Text>
        <View style={styles.itemCountBadge}>
          <Text style={styles.itemCountText}>
            {cartCount} {t('orderCountText')}
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollBody,
            { paddingBottom: safeBottomPadding + 100 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
        {/* Order Summary Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>📋 {t('orderSummary')}</Text>

          {cart.length === 0 ? (
            <View style={styles.emptyCartBox}>
              <Text style={styles.emptyCartEmoji}>🛒</Text>
              <Text style={styles.emptyCartText}>{t('noItemsSelected')}</Text>
              <TouchableOpacity
                style={styles.browseBtn}
                onPress={() => navigation.navigate('MenuScreen')}
              >
                <Text style={styles.browseBtnText}>{t('browseMenu')} →</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.cartList}>
              {cart.map((entry) => (
                <View key={entry.item.id} style={styles.cartItemRow}>
                  <View style={styles.cartItemImage}>
                    {entry.item.image ? (
                      <Image
                        source={{ uri: entry.item.image }}
                        style={styles.cartItemThumb}
                        resizeMode="cover"
                      />
                    ) : (
                      <Text style={styles.cartItemEmoji}>{entry.item.icon || '🍽️'}</Text>
                    )}
                  </View>

                  <View style={styles.cartItemDetails}>
                    <Text style={styles.cartItemName}>{entry.item.name}</Text>
                    <Text style={styles.cartItemUnit}>
                      {entry.item.currency || '€'} {entry.item.price.toFixed(2)} × {entry.quantity}
                    </Text>

                    {/* Quantity controls inside cart */}
                    <View style={styles.cartQtyRow}>
                      <TouchableOpacity
                        style={styles.cartQtyBtn}
                        onPress={() => updateCartQuantity(entry.item.id, -1)}
                      >
                        <Text style={styles.cartQtyBtnText}>−</Text>
                      </TouchableOpacity>

                      <Text style={styles.cartQtyVal}>{entry.quantity}</Text>

                      <TouchableOpacity
                        style={styles.cartQtyBtn}
                        onPress={() => updateCartQuantity(entry.item.id, 1)}
                      >
                        <Text style={styles.cartQtyBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.cartItemRight}>
                    <Text style={styles.cartItemSubtotal}>
                      {entry.item.currency || '€'} {entry.subtotal.toFixed(2)}
                    </Text>
                    <TouchableOpacity
                      style={styles.removeBtn}
                      onPress={() => removeFromCart(entry.item.id)}
                    >
                      <Text style={styles.removeBtnText}>🗑️</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

              {/* Price Calculations */}
              <View style={styles.calcDivider} />
              <View style={styles.calcRow}>
                <Text style={styles.calcLabel}>{t('subtotal')}</Text>
                <Text style={styles.calcVal}>€ {cartTotal.toFixed(2)}</Text>
              </View>
              <View style={[styles.calcRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>{t('totalAmount')}</Text>
                <Text style={styles.totalVal}>€ {cartTotal.toFixed(2)}</Text>
              </View>

              {/* Customer Tracking Notice (Replaced Delivery Fee Note) */}
              <View style={styles.pickupNoticeBox}>
                <Text style={styles.pickupNoticeText}>
                  🔔 {t('pickupTrackingNotice')}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Customer Details Form (Only shown if items exist or user wants to prep) */}
        {cart.length > 0 && (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>👤 {t('customerDetailsTitle')}</Text>

            {/* Field 1: Customer Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>{t('customerName')} *</Text>
              <TextInput
                style={styles.textInput}
                placeholder={t('customerNamePlaceholder')}
                placeholderTextColor="#999"
                value={customerName}
                onChangeText={setCustomerName}
              />
            </View>

            {/* Field 2: WhatsApp Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>{t('whatsappNumber')} *</Text>
              <TextInput
                style={styles.textInput}
                placeholder={t('whatsappPlaceholder')}
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={whatsappNumber}
                onChangeText={setWhatsappNumber}
              />
            </View>

            {/* Field 3: Order Date */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>{t('orderDate')}</Text>
              <TextInput
                style={styles.textInput}
                placeholder={t('orderDatePlaceholder')}
                placeholderTextColor="#999"
                value={orderDate}
                onChangeText={setOrderDate}
              />
            </View>

            {/* Field 4: Preferred Order Time */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>{t('preferredTime')} *</Text>
              <TextInput
                style={styles.textInput}
                placeholder={t('preferredTimePlaceholder')}
                placeholderTextColor="#999"
                value={preferredTime}
                onChangeText={setPreferredTime}
              />
            </View>

            {/* Field 5: Additional Notes */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>{t('additionalNotes')}</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                placeholder={t('additionalNotesPlaceholder')}
                placeholderTextColor="#999"
                multiline
                numberOfLines={3}
                value={additionalNotes}
                onChangeText={setAdditionalNotes}
              />
            </View>
          </View>
        )}

        {/* Confirm Order Button */}
        {cart.length > 0 && (
          <TouchableOpacity
            style={[styles.confirmButton, isSubmitting && styles.confirmButtonDisabled]}
            activeOpacity={0.85}
            disabled={isSubmitting}
            onPress={handleConfirmOrder}
          >
            <Text style={styles.confirmButtonEmoji}>💬</Text>
            <Text style={styles.confirmButtonText}>[ {t('confirmOrder')} ]</Text>
          </TouchableOpacity>
        )}

        {/* Quick Link to My Orders Screen */}
        <TouchableOpacity
          style={styles.viewOrdersSecondaryBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('DetailsScreen')}
        >
          <Text style={styles.viewOrdersSecondaryText}>📋 View My Orders & Tracking →</Text>
        </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <BottomNavBar activeTab="Cart" navigation={navigation} />
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF5EE',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F2E2D6',
  },
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8D5C8',
  },
  backButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  itemCountBadge: {
    backgroundColor: '#FFE9E0',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  itemCountText: {
    color: '#FF5722',
    fontSize: 12,
    fontWeight: '700',
  },
  scrollBody: {
    padding: 18,
    paddingBottom: 40,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#ECDCCE',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  emptyCartBox: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyCartEmoji: {
    fontSize: 44,
    marginBottom: 10,
  },
  emptyCartText: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginBottom: 18,
  },
  browseBtn: {
    backgroundColor: '#FF5722',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 20,
  },
  browseBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  cartList: {
    gap: 12,
  },
  cartItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5ECE6',
  },
  cartItemImage: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#FFF0E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  cartItemThumb: {
    width: '100%',
    height: '100%',
  },
  cartItemEmoji: {
    fontSize: 24,
  },
  cartItemDetails: {
    flex: 1,
    gap: 2,
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  cartItemUnit: {
    fontSize: 12,
    color: '#777777',
  },
  cartQtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  cartQtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#F7EFE9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E8D5C8',
  },
  cartQtyBtnText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF5722',
    lineHeight: 18,
  },
  cartQtyVal: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  cartItemRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  cartItemSubtotal: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FF5722',
  },
  removeBtn: {
    padding: 4,
  },
  removeBtnText: {
    fontSize: 16,
  },
  calcDivider: {
    height: 1,
    backgroundColor: '#EBDCD2',
    marginVertical: 12,
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  calcLabel: {
    fontSize: 13,
    color: '#666666',
  },
  calcVal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  freeBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2E7D32',
  },
  totalRow: {
    marginTop: 6,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F5ECE6',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FF5722',
  },
  pickupNoticeBox: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#FFF8E1',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFE082',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickupNoticeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E65100',
    textAlign: 'center',
    lineHeight: 18,
  },
  inputGroup: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: '#FAF5F1',
    borderWidth: 1,
    borderColor: '#E8D9CF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13,
    color: '#1A1A1A',
  },
  textArea: {
    height: 72,
    textAlignVertical: 'top',
  },
  confirmButton: {
    backgroundColor: '#25D366', // WhatsApp Brand Green for instant recognition
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#25D366',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 20,
    gap: 8,
  },
  confirmButtonDisabled: {
    opacity: 0.6,
  },
  confirmButtonEmoji: {
    fontSize: 20,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  viewOrdersSecondaryBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#FF5722',
    borderRadius: 16,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  viewOrdersSecondaryText: {
    color: '#FF5722',
    fontSize: 14,
    fontWeight: '800',
  },
});

export default MyOdrpay;
