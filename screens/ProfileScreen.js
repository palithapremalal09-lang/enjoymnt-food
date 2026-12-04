import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  Linking,
  Alert,
  Modal,
  Platform,
  BackHandler,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { RESTAURANT_CONFIG } from '../constants/restaurantData';

const OWNER_FILTER_TABS = [
  { key: 'all', label: 'All Orders', icon: '📋' },
  { key: 'awaiting', label: 'Waiting', icon: '⏳' },
  { key: 'confirmed', label: 'Confirm', icon: '✅' },
  { key: 'preparing', label: 'In Prep', icon: '🍳' },
  { key: 'ready', label: 'Ready', icon: '📦' },
  { key: 'rejected', label: 'Reject', icon: '❌' },
];

const PRESET_READY_TIMES = ['15 Mins', '20 Mins', '30 Mins', '45 Mins', '60 Mins'];

/**
 * Profile Screen hosting the Restaurant Owner Portal details & order management.
 */
const ProfileScreen = ({ navigation }) => {
  const {
    t,
    cartCount,
    currentOrder,
    orders,
    updateOrderStatus,
    sendCustomerNotification,
  } = useApp();
  const insets = useSafeAreaInsets();

  const [ownerFilterTab, setOwnerFilterTab] = useState('all');

  // Modal State for Confirming / Updating order with Waiting/Ready Time
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [orderToConfirm, setOrderToConfirm] = useState(null);
  const [targetStatus, setTargetStatus] = useState('confirmed');
  const [customReadyTime, setCustomReadyTime] = useState('30 Mins');

  // Modal State for Rejecting order with reason
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [orderToReject, setOrderToReject] = useState(null);
  const [rejectReason, setRejectReason] = useState(
    'මේ වෙලාවේ ඔබේ ඇණවුම දරාගත නොහැක. පසුව උත්සාහ කරන්න. Thanks for you'
  );

  const activeOrder = currentOrder || (orders.length > 0 ? orders[0] : null);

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

  // Filter orders in Owner Portal
  const filteredOrders = orders.filter((ord) => {
    if (ownerFilterTab === 'all') return true;
    if (ownerFilterTab === 'awaiting') {
      return ord.status === 'awaiting' || ord.status === 'submitted';
    }
    return ord.status === ownerFilterTab;
  });

  const openTimeModal = (order, statusKey) => {
    setOrderToConfirm(order);
    setTargetStatus(statusKey);
    setCustomReadyTime(order.estimatedReadyTime || (statusKey === 'ready' ? 'NOW READY' : '30 Mins'));
    setConfirmModalVisible(true);
  };

  const handleConfirmSubmit = () => {
    if (orderToConfirm) {
      updateOrderStatus(orderToConfirm.id, targetStatus, customReadyTime);
      setConfirmModalVisible(false);
      Alert.alert(
        '✅ Status Updated',
        `Order ${orderToConfirm.id} updated (${targetStatus.toUpperCase()}) with time: ${customReadyTime}`
      );
    }
  };

  const openRejectModal = (order) => {
    setOrderToReject(order);
    setRejectReason('මේ වෙලාවේ ඔබේ ඇණවුම දරාගත නොහැක. පසුව උත්සාහ කරන්න. Thanks for you');
    setRejectModalVisible(true);
  };

  const handleRejectSubmit = () => {
    if (orderToReject) {
      updateOrderStatus(orderToReject.id, 'rejected', null, rejectReason);
      setRejectModalVisible(false);
      Alert.alert('❌ Order Rejected', `Order ${orderToReject.id} has been marked as Rejected.`);
    }
  };

  // Contact actions
  const handleWhatsApp = (number) => {
    const target = number || RESTAURANT_CONFIG.whatsappHotline;
    const cleanHotline = target.replace('+', '').replace(/\s+/g, '');
    Linking.openURL(`https://wa.me/${cleanHotline}`).catch(() =>
      Alert.alert('Error', 'WhatsApp is not installed.')
    );
  };

  const handleCall = () => {
    Linking.openURL(`tel:${RESTAURANT_CONFIG.phoneHotline}`).catch(() =>
      Alert.alert('Error', 'Calling is not supported on this device.')
    );
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${RESTAURANT_CONFIG.email}?subject=Food%20Order%20Inquiry`).catch(() =>
      Alert.alert('Error', 'Email app is not available.')
    );
  };

  const handleGoogleMaps = () => {
    Linking.openURL(RESTAURANT_CONFIG.googleMapsUrl).catch(() =>
      Alert.alert('Error', 'Could not open Google Maps.')
    );
  };

  const safeTopPadding = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 20
  );
  const safeBottomPadding = Math.max(insets.bottom, 10);

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ======================================================== */}
      {/* 1. HEADER                                                */}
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
              {RESTAURANT_CONFIG.name.toUpperCase()} • PROFILE
            </Text>
            <Text style={styles.headerSubtitle}>{t('ownerPortal')}</Text>
          </View>

          <View style={styles.headerBadgeBox}>
            <Text style={styles.headerBadgeText}>{orders.length}</Text>
          </View>
        </View>
      </View>

      {/* ======================================================== */}
      {/* 2. OWNER PORTAL DETAILS & ORDER MANAGEMENT               */}
      {/* ======================================================== */}
      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingBottom: safeBottomPadding + 84 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.ownerHeader}>
            <Text style={styles.ownerBadge}>🔐 {t('ownerBadge')}</Text>
            <Text style={styles.ownerDesc}>{t('ownerInstructions')}</Text>
          </View>

          {/* OWNER FILTER TABS: All, Waiting, Confirm, In Prep, Ready, Reject */}
          <View style={styles.ownerTabsWrapper}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.ownerTabsScroll}
            >
              {OWNER_FILTER_TABS.map((tab) => {
                const isActive = ownerFilterTab === tab.key;
                const count =
                  tab.key === 'all'
                    ? orders.length
                    : tab.key === 'awaiting'
                    ? orders.filter((o) => o.status === 'awaiting' || o.status === 'submitted').length
                    : orders.filter((o) => o.status === tab.key).length;

                return (
                  <TouchableOpacity
                    key={tab.key}
                    style={[styles.ownerFilterPill, isActive && styles.ownerFilterPillActive]}
                    onPress={() => setOwnerFilterTab(tab.key)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.ownerTabIcon}>{tab.icon}</Text>
                    <Text style={[styles.ownerTabText, isActive && styles.ownerTabTextActive]}>
                      {tab.label}
                    </Text>
                    {count > 0 && (
                      <View
                        style={[
                          styles.ownerBadgeCounter,
                          isActive && styles.ownerBadgeCounterActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.ownerBadgeCounterText,
                            isActive && styles.ownerBadgeCounterTextActive,
                          ]}
                        >
                          {count}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Orders List */}
          {filteredOrders.length === 0 ? (
            <View style={styles.noOrdersBox}>
              <Text style={styles.noOrdersEmoji}>📭</Text>
              <Text style={styles.noOrdersText}>
                No orders found under "{ownerFilterTab.toUpperCase()}" status.
              </Text>
            </View>
          ) : (
            filteredOrders.map((ord) => {
              const isSelected = activeOrder?.id === ord.id;
              return (
                <View
                  key={ord.id}
                  style={[styles.ownerOrderCard, isSelected && styles.ownerOrderCardSelected]}
                >
                  <View style={styles.ownerOrderTop}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.ownerOrderRef}>🆔 {ord.id}</Text>
                      <Text style={styles.ownerCustomerName}>
                        👤 {ord.customerDetails?.name || 'Customer'}
                      </Text>
                      <Text style={styles.ownerCustomerPhone}>
                        📱 {ord.customerDetails?.whatsapp}
                      </Text>
                      <Text style={styles.ownerCustomerTime}>
                        ⏰ Requested: {ord.customerDetails?.time} ({ord.customerDetails?.date})
                      </Text>
                      {ord.estimatedReadyTime && (
                        <Text style={styles.ownerReadyTimeTag}>
                          ⏳ Ready in: {ord.estimatedReadyTime}
                        </Text>
                      )}
                    </View>
                    <View
                      style={[
                        styles.ownerStatusPill,
                        ord.status === 'ready' && { backgroundColor: '#E1F5FE' },
                        ord.status === 'confirmed' && { backgroundColor: '#E8F5E9' },
                        ord.status === 'preparing' && { backgroundColor: '#FFF3E0' },
                        ord.status === 'rejected' && { backgroundColor: '#FFEBEE' },
                      ]}
                    >
                      <Text
                        style={[
                          styles.ownerStatusPillText,
                          ord.status === 'ready' && { color: '#0288D1' },
                          ord.status === 'confirmed' && { color: '#2E7D32' },
                          ord.status === 'preparing' && { color: '#F57C00' },
                          ord.status === 'rejected' && { color: '#C62828' },
                        ]}
                      >
                        {ord.status.toUpperCase()}
                      </Text>
                    </View>
                  </View>

                  {/* Items List */}
                  <View style={styles.ownerItemList}>
                    {ord.items?.map((it, idx) => (
                      <Text key={idx} style={styles.ownerItemText}>
                        • {it.quantity}x {it.item.name}
                      </Text>
                    ))}
                    <Text style={styles.ownerTotalText}>
                      Total: {ord.currency || '€'} {(ord.totalAmount || 0).toFixed(2)}
                    </Text>
                  </View>

                  {/* Owner Action Buttons: Waiting, Confirm, In Prep, Ready, Reject */}
                  <View style={styles.ownerActionGrid}>
                    <TouchableOpacity
                      style={[styles.ownerBtn, styles.btnWaiting]}
                      onPress={() => openTimeModal(ord, 'awaiting')}
                    >
                      <Text style={styles.ownerBtnText}>⏳ Waiting</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.ownerBtn, styles.btnConfirm]}
                      onPress={() => openTimeModal(ord, 'confirmed')}
                    >
                      <Text style={styles.ownerBtnText}>✅ Confirm</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.ownerBtn, styles.btnPrep]}
                      onPress={() => openTimeModal(ord, 'preparing')}
                    >
                      <Text style={styles.ownerBtnText}>🍳 In Prep</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.ownerBtn, styles.btnReady]}
                      onPress={() => openTimeModal(ord, 'ready')}
                    >
                      <Text style={styles.ownerBtnText}>📦 Ready</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.ownerBtn, styles.btnReject]}
                      onPress={() => openRejectModal(ord)}
                    >
                      <Text style={styles.ownerBtnText}>❌ Reject</Text>
                    </TouchableOpacity>
                  </View>

                  {/* WhatsApp Notification Trigger */}
                  <TouchableOpacity
                    style={styles.notifyCustomerBtn}
                    activeOpacity={0.8}
                    onPress={() => sendCustomerNotification(ord)}
                  >
                    <Text style={styles.notifyCustomerBtnText}>
                      📲 {t('notifyViaWhatsApp')}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })
          )}
        </View>

        {/* Restaurant Contact Information Section (Bottom of Profile Screen) */}
        <View style={styles.card}>
          <Text style={styles.contactCardTitle}>📍 {RESTAURANT_CONFIG.name}</Text>

          <View style={styles.contactItemRow}>
            <Text style={styles.contactItemIcon}>🏢</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactLabel}>{t('restaurantAddressTitle')}</Text>
              <Text style={styles.contactVal}>{RESTAURANT_CONFIG.address}</Text>
            </View>
          </View>

          <View style={styles.contactItemRow}>
            <Text style={styles.contactItemIcon}>💬</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactLabel}>WhatsApp Numbers</Text>
              <Text style={styles.contactVal}>
                {RESTAURANT_CONFIG.whatsappDisplay ||
                  `${RESTAURANT_CONFIG.whatsappHotline} / ${RESTAURANT_CONFIG.whatsappHotline2}`}
              </Text>
            </View>
          </View>

          <View style={styles.contactItemRow}>
            <Text style={styles.contactItemIcon}>📞</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactLabel}>Call Center</Text>
              <Text style={styles.contactVal}>{RESTAURANT_CONFIG.phoneHotline}</Text>
            </View>
          </View>

          <View style={styles.contactItemRow}>
            <Text style={styles.contactItemIcon}>✉️</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactLabel}>Email</Text>
              <Text style={styles.contactVal}>{RESTAURANT_CONFIG.email}</Text>
            </View>
          </View>

          <View style={styles.buttonGrid}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.btnWhatsApp]}
              activeOpacity={0.8}
              onPress={() => handleWhatsApp(RESTAURANT_CONFIG.whatsappHotline)}
            >
              <Text style={styles.btnIcon}>💬</Text>
              <Text style={styles.btnText}>{t('btnWhatsAppUs')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.btnCall]}
              activeOpacity={0.8}
              onPress={handleCall}
            >
              <Text style={styles.btnIcon}>📞</Text>
              <Text style={styles.btnText}>{t('btnCallUs')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.btnEmail]}
              activeOpacity={0.8}
              onPress={handleEmail}
            >
              <Text style={styles.btnIcon}>✉️</Text>
              <Text style={styles.btnText}>{t('btnEmailUs')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.btnMaps]}
              activeOpacity={0.8}
              onPress={handleGoogleMaps}
            >
              <Text style={styles.btnIcon}>🗺️</Text>
              <Text style={styles.btnText}>{t('btnGoogleMaps')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* ======================================================== */}
      {/* 3. FIXED BOTTOM NAVIGATION BAR (1.Home 2.Menu 3.Cart 4.My Order 5.Profile) */}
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

        {/* 2. Menu */}
        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('MenuScreen')}
        >
          <MaterialCommunityIcons name="silverware-fork-knife" size={22} color="#FFFFFF" />
          <Text style={styles.navItemLabel}>Menu</Text>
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

        {/* 5. Profile (Active) */}
        <TouchableOpacity style={styles.navItem} activeOpacity={0.8} onPress={() => {}}>
          <Feather name="user" size={22} color="#FF6D00" />
          <Text style={[styles.navItemLabel, styles.navItemLabelActive]}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* ======================================================== */}
      {/* MODAL: Set Ready Time upon Confirming Order              */}
      {/* ======================================================== */}
      <Modal
        visible={confirmModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setConfirmModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>⏰ Confirm Order & Set Ready Time</Text>
            <Text style={styles.modalSubtitle}>
              Order Ref: {orderToConfirm?.id} ({orderToConfirm?.customerDetails?.name})
            </Text>

            <Text style={styles.modalSectionLabel}>Select Estimated Preparation Time:</Text>
            <View style={styles.presetTimeRow}>
              {PRESET_READY_TIMES.map((time) => (
                <TouchableOpacity
                  key={time}
                  style={[
                    styles.presetTimePill,
                    customReadyTime === time && styles.presetTimePillActive,
                  ]}
                  onPress={() => setCustomReadyTime(time)}
                >
                  <Text
                    style={[
                      styles.presetTimeText,
                      customReadyTime === time && styles.presetTimeTextActive,
                    ]}
                  >
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.modalSectionLabel}>Or Enter Custom Time:</Text>
            <TextInput
              style={styles.modalInput}
              value={customReadyTime}
              onChangeText={setCustomReadyTime}
              placeholder="e.g. 25 Mins or 19:45 PM"
              placeholderTextColor="#999"
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setConfirmModalVisible(false)}
              >
                <Text style={styles.modalCancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirmBtn} onPress={handleConfirmSubmit}>
                <Text style={styles.modalConfirmBtnText}>Confirm Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ======================================================== */}
      {/* MODAL: Reject Order Reason Dialog                        */}
      {/* ======================================================== */}
      <Modal
        visible={rejectModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setRejectModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={[styles.modalTitle, { color: '#C62828' }]}>❌ Reject Order</Text>
            <Text style={styles.modalSubtitle}>Order Ref: {orderToReject?.id}</Text>

            <Text style={styles.modalSectionLabel}>Reason for Rejection:</Text>
            <TextInput
              style={[styles.modalInput, { height: 70, textAlignVertical: 'top' }]}
              value={rejectReason}
              onChangeText={setRejectReason}
              multiline
              numberOfLines={3}
              placeholder="e.g. Ingredients finished, kitchen closed..."
              placeholderTextColor="#999"
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setRejectModalVisible(false)}
              >
                <Text style={styles.modalCancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalConfirmBtn, { backgroundColor: '#C62828' }]}
                onPress={handleRejectSubmit}
              >
                <Text style={styles.modalConfirmBtnText}>Reject Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#FFF5EE',
  },
  headerContainer: {
    backgroundColor: '#351605',
    paddingHorizontal: 16,
    paddingBottom: 16,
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
  headerBadgeBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FF6D00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBadgeText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  scrollBody: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#ECDCCE',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  ownerHeader: {
    marginBottom: 12,
  },
  ownerBadge: {
    fontSize: 15,
    fontWeight: '800',
    color: '#D84315',
    marginBottom: 4,
  },
  ownerDesc: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  ownerTabsWrapper: {
    marginBottom: 14,
  },
  ownerTabsScroll: {
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 4,
  },
  ownerFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5ECE6',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 12,
    gap: 5,
    borderWidth: 1,
    borderColor: '#E8D5C8',
  },
  ownerFilterPillActive: {
    backgroundColor: '#FF5722',
    borderColor: '#FF5722',
  },
  ownerTabIcon: {
    fontSize: 13,
  },
  ownerTabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#555',
  },
  ownerTabTextActive: {
    color: '#FFFFFF',
  },
  ownerBadgeCounter: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    marginLeft: 2,
  },
  ownerBadgeCounterActive: {
    backgroundColor: '#FFFFFF',
  },
  ownerBadgeCounterText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FF5722',
  },
  ownerBadgeCounterTextActive: {
    color: '#FF5722',
  },
  noOrdersBox: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  noOrdersEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  noOrdersText: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
  },
  ownerOrderCard: {
    backgroundColor: '#FFFDFB',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECDCCE',
    marginBottom: 14,
  },
  ownerOrderCardSelected: {
    borderColor: '#FF5722',
  },
  ownerOrderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  ownerOrderRef: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  ownerCustomerName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    marginTop: 2,
  },
  ownerCustomerPhone: {
    fontSize: 12,
    color: '#0288D1',
  },
  ownerCustomerTime: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
  ownerReadyTimeTag: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '800',
    marginTop: 3,
  },
  ownerStatusPill: {
    backgroundColor: '#FFE9DE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ownerStatusPillText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FF5722',
  },
  ownerItemList: {
    backgroundColor: '#F9F4F0',
    padding: 10,
    borderRadius: 10,
    marginVertical: 8,
  },
  ownerItemText: {
    fontSize: 12,
    color: '#444',
    marginBottom: 2,
  },
  ownerTotalText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FF5722',
    marginTop: 4,
  },
  ownerActionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  ownerBtn: {
    flexBasis: '31%',
    flexGrow: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnWaiting: {
    backgroundColor: '#8D6E63',
  },
  btnConfirm: {
    backgroundColor: '#2E7D32',
  },
  btnPrep: {
    backgroundColor: '#F57C00',
  },
  btnReady: {
    backgroundColor: '#0288D1',
  },
  btnReject: {
    backgroundColor: '#C62828',
  },
  ownerBtnText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '700',
  },
  notifyCustomerBtn: {
    backgroundColor: '#25D366',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  notifyCustomerBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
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

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 14,
  },
  modalSectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  presetTimeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  presetTimePill: {
    backgroundColor: '#F5ECE6',
    borderWidth: 1,
    borderColor: '#E8D5C8',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  presetTimePillActive: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },
  presetTimeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#444',
  },
  presetTimeTextActive: {
    color: '#FFFFFF',
  },
  modalInput: {
    backgroundColor: '#F9F5F1',
    borderWidth: 1,
    borderColor: '#E8D5C8',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: '#111',
    marginBottom: 18,
  },
  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  modalCancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#EEEEEE',
  },
  modalCancelBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#555',
  },
  modalConfirmBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#2E7D32',
  },
  modalConfirmBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  contactCardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  contactItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  contactItemIcon: {
    fontSize: 18,
  },
  contactLabel: {
    fontSize: 11,
    color: '#888',
    fontWeight: '600',
  },
  contactVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222',
    marginTop: 1,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  actionBtn: {
    flexBasis: '48%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 12,
    gap: 6,
  },
  btnWhatsApp: {
    backgroundColor: '#25D366',
  },
  btnCall: {
    backgroundColor: '#0288D1',
  },
  btnEmail: {
    backgroundColor: '#7E57C2',
  },
  btnMaps: {
    backgroundColor: '#FF7043',
  },
  btnIcon: {
    fontSize: 16,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default ProfileScreen;
