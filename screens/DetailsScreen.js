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
  Linking,
  Alert,
  Modal,
  BackHandler,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { RESTAURANT_CONFIG } from '../constants/restaurantData';
import BottomNavBar from '../components/BottomNavBar';

const STATUS_STEPS = [
  { key: 'submitted', labelKey: 'status_submitted', icon: '📝' },
  { key: 'awaiting', labelKey: 'status_awaiting', icon: '⏳' },
  { key: 'confirmed', labelKey: 'status_confirmed', icon: '✅' },
  { key: 'preparing', labelKey: 'status_preparing', icon: '🍳' },
  { key: 'ready', labelKey: 'status_ready', icon: '🛵' },
];

const OWNER_FILTER_TABS = [
  { key: 'all', label: 'All Orders', icon: '📋' },
  { key: 'awaiting', label: 'Waiting', icon: '⏳' },
  { key: 'confirmed', label: 'Confirm', icon: '✅' },
  { key: 'preparing', label: 'In Prep', icon: '🍳' },
  { key: 'ready', label: 'Ready', icon: '📦' },
  { key: 'rejected', label: 'Reject', icon: '❌' },
];

const PRESET_READY_TIMES = ['15 Mins', '20 Mins', '30 Mins', '45 Mins', '60 Mins'];

const DetailsScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const safeTopPadding = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 16
  );
  const safeBottomPadding = Math.max(insets.bottom, 12);

  const {
    t,
    cart,
    cartTotal,
    currentOrder,
    setCurrentOrder,
    orders,
    updateOrderStatus,
    sendCustomerNotification,
    isOwnerMode,
    setIsOwnerMode,
  } = useApp();

  // Active filter tab in Owner Portal ('all', 'awaiting', 'confirmed', 'preparing', 'ready', 'rejected')
  const [ownerFilterTab, setOwnerFilterTab] = useState('all');

  // Modal State for Confirming order with Ready Time
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [orderToConfirm, setOrderToConfirm] = useState(null);
  const [customReadyTime, setCustomReadyTime] = useState('30 Mins');

  // Modal State for Rejecting order with reason
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [orderToReject, setOrderToReject] = useState(null);
  const [rejectReason, setRejectReason] = useState('Out of stock / Restaurant busy');

  // Active tracked order (customer view)
  const activeOrder = currentOrder || (orders.length > 0 ? orders[0] : null);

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

  // Contact actions
  const handleWhatsApp = (number) => {
    const target = number || RESTAURANT_CONFIG.whatsappHotline;
    const cleanHotline = target.replace('+', '').replace(/\s+/g, '');
    const url = `https://wa.me/${cleanHotline}`;
    Linking.openURL(url).catch(() => Alert.alert('Error', 'WhatsApp is not installed.'));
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

  // Determine active step index
  const getStepIndex = (status) => {
    if (status === 'rejected') return -1;
    const idx = STATUS_STEPS.findIndex((s) => s.key === status);
    return idx >= 0 ? idx : 0;
  };

  const activeStepIdx = activeOrder ? getStepIndex(activeOrder.status) : 0;

  // Filter orders in owner portal
  const filteredOrders = orders.filter((ord) => {
    if (ownerFilterTab === 'all') return true;
    if (ownerFilterTab === 'awaiting') return ord.status === 'awaiting' || ord.status === 'submitted';
    return ord.status === ownerFilterTab;
  });

  // Action handlers
  const openConfirmModal = (order) => {
    setOrderToConfirm(order);
    setCustomReadyTime(order.estimatedReadyTime || '30 Mins');
    setConfirmModalVisible(true);
  };

  const handleConfirmSubmit = () => {
    if (orderToConfirm) {
      updateOrderStatus(orderToConfirm.id, 'confirmed', customReadyTime);
      setConfirmModalVisible(false);
      Alert.alert('✅ Order Confirmed', `Order ${orderToConfirm.id} confirmed with ready time: ${customReadyTime}`);
    }
  };

  const openRejectModal = (order) => {
    setOrderToReject(order);
    setRejectReason('Ingredients out of stock / Kitchen at capacity');
    setRejectModalVisible(true);
  };

  const handleRejectSubmit = () => {
    if (orderToReject) {
      updateOrderStatus(orderToReject.id, 'rejected', null, rejectReason);
      setRejectModalVisible(false);
      Alert.alert('❌ Order Rejected', `Order ${orderToReject.id} has been marked as Rejected.`);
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
          <Text style={styles.backButtonText}>← {t('menuTitle')}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('orderDetailsTitle')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingBottom: safeBottomPadding + 95 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ======================================================== */}
        {/* CUSTOMER TRACKING VIEW                                   */}
        {/* ======================================================== */}
        <>
            {/* Pending Cart Items Card (if items added from Menu/Home are waiting in Cart) */}
            {cart.length > 0 && (
              <View style={styles.card}>
                <View style={styles.cardHeaderRow}>
                  <View>
                    <Text style={styles.cardSub}>Pending Checkout</Text>
                    <Text style={styles.cardTitle}>🛒 Items Added in Cart ({cart.length})</Text>
                  </View>
                  <Text style={styles.pendingTotalBadge}>€ {cartTotal.toFixed(2)}</Text>
                </View>

                <View style={styles.orderedItemsList}>
                  {cart.map((entry) => (
                    <View key={entry.item.id} style={styles.orderedItemRow}>
                      <View style={styles.orderedItemThumbBox}>
                        {entry.item.image ? (
                          <Image
                            source={{ uri: entry.item.image }}
                            style={styles.orderedItemThumb}
                            resizeMode="cover"
                          />
                        ) : (
                          <Text style={styles.orderedItemEmoji}>{entry.item.icon || '🍽️'}</Text>
                        )}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.orderedItemName} numberOfLines={1}>
                          {entry.item.name}
                        </Text>
                        <Text style={styles.orderedItemMeta}>
                          Qty: {entry.quantity} × {entry.item.currency || '€'} {entry.item.price.toFixed(2)}
                        </Text>
                      </View>
                      <Text style={styles.orderedItemSubtotal}>
                        {entry.item.currency || '€'} {entry.subtotal.toFixed(2)}
                      </Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  style={styles.goToCartBtn}
                  activeOpacity={0.85}
                  onPress={() => navigation.navigate('MyOdrpay')}
                >
                  <Text style={styles.goToCartBtnText}>Confirm & Submit Order in Cart →</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Order Switcher if customer has multiple submitted orders */}
            {orders.length > 1 && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.orderHistoryChipsRow}
              >
                {orders.map((ord) => {
                  const isCurrent = activeOrder?.id === ord.id;
                  return (
                    <TouchableOpacity
                      key={ord.id}
                      style={[styles.orderHistoryChip, isCurrent && styles.orderHistoryChipActive]}
                      activeOpacity={0.8}
                      onPress={() => setCurrentOrder(ord)}
                    >
                      <Text
                        style={[
                          styles.orderHistoryChipText,
                          isCurrent && styles.orderHistoryChipTextActive,
                        ]}
                      >
                        {ord.id}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            )}

            {/* Live Order Status Card */}
            <View style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <View>
                  <Text style={styles.cardSub}>{t('orderTracking')}</Text>
                  <Text style={styles.cardTitle}>
                    {activeOrder ? activeOrder.id : 'No Active Order'}
                  </Text>
                </View>
                {activeOrder && (
                  <View
                    style={[
                      styles.statusPill,
                      activeOrder.status === 'rejected'
                        ? styles.statusPillRejected
                        : styles.statusPillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        activeOrder.status === 'rejected' && styles.statusPillTextRejected,
                      ]}
                    >
                      {t(`status_${activeOrder.status}`)}
                    </Text>
                  </View>
                )}
              </View>

              {!activeOrder && (
                <View style={styles.noActiveOrderBox}>
                  <Text style={styles.noActiveOrderText}>
                    {cart.length > 0
                      ? 'Confirm your Cart items above to track your live order here.'
                      : t('noOrdersYet')}
                  </Text>
                  <TouchableOpacity
                    style={styles.browseMenuMiniBtn}
                    activeOpacity={0.85}
                    onPress={() => navigation.navigate('MenuScreen')}
                  >
                    <Text style={styles.browseMenuMiniBtnText}>{t('browseMenu')} →</Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Status Timeline */}
              {activeOrder && activeOrder.status !== 'rejected' && (
                <View style={styles.timeline}>
                  {STATUS_STEPS.map((step, index) => {
                    const isCompleted = index <= activeStepIdx;
                    const isCurrent = index === activeStepIdx;
                    return (
                      <View key={step.key} style={styles.timelineStep}>
                        <View style={styles.timelineIndicatorColumn}>
                          <View
                            style={[
                              styles.stepCircle,
                              isCompleted && styles.stepCircleCompleted,
                              isCurrent && styles.stepCircleCurrent,
                            ]}
                          >
                            <Text style={styles.stepIcon}>{step.icon}</Text>
                          </View>
                          {index < STATUS_STEPS.length - 1 && (
                            <View
                              style={[
                                styles.stepLine,
                                isCompleted && index < activeStepIdx && styles.stepLineCompleted,
                              ]}
                            />
                          )}
                        </View>
                        <View style={styles.stepInfoBox}>
                          <Text
                            style={[
                              styles.stepTitle,
                              isCurrent && styles.stepTitleCurrent,
                              !isCompleted && styles.stepTitlePending,
                            ]}
                          >
                            {t(step.labelKey)}
                          </Text>
                          {isCurrent && (
                            <Text style={styles.stepLiveTag}>● {t('currentStatus')}</Text>
                          )}
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}

              {/* Rejection Notification if rejected */}
              {activeOrder && activeOrder.status === 'rejected' && (
                <View style={styles.rejectionNoticeBox}>
                  <Text style={styles.rejectionTitle}>❌ {t('status_rejected')}</Text>
                  <Text style={styles.rejectionText}>
                    {activeOrder.rejectionReason || 'The restaurant is unable to fulfill this order at the moment.'}
                  </Text>
                </View>
              )}

              {/* Estimated Ready Time */}
              {activeOrder && activeOrder.status !== 'rejected' && (
                <View style={styles.readyTimeCard}>
                  <Text style={styles.readyTimeIcon}>⏱️</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.readyTimeLabel}>{t('estReadyTime')}</Text>
                    <Text style={styles.readyTimeValue}>
                      {activeOrder.estimatedReadyTime || t('notSpecified')}
                    </Text>
                  </View>
                </View>
              )}
            </View>

        </>
      </ScrollView>

      <BottomNavBar activeTab="My Order" navigation={navigation} />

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
              <TouchableOpacity
                style={styles.modalConfirmBtn}
                onPress={handleConfirmSubmit}
              >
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
            <Text style={styles.modalSubtitle}>
              Order Ref: {orderToReject?.id}
            </Text>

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
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF5EE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  modeTabBar: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#ECDCCE',
    gap: 10,
  },
  modeTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: '#F8F1EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabActive: {
    backgroundColor: '#FF5722',
  },
  modeTabText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#666666',
  },
  modeTabTextActive: {
    color: '#FFFFFF',
  },
  scrollBody: {
    padding: 18,
    paddingBottom: 40,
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
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardSub: {
    fontSize: 12,
    color: '#888888',
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
    marginTop: 2,
  },
  statusPill: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  statusPillActive: {
    backgroundColor: '#FFF3E0',
  },
  statusPillRejected: {
    backgroundColor: '#FFEBEE',
  },
  statusPillText: {
    color: '#E65100',
    fontSize: 12,
    fontWeight: '800',
  },
  statusPillTextRejected: {
    color: '#C62828',
  },
  timeline: {
    paddingVertical: 10,
  },
  timelineStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 52,
  },
  timelineIndicatorColumn: {
    alignItems: 'center',
    width: 36,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  stepCircleCompleted: {
    backgroundColor: '#FFEBE0',
    borderWidth: 2,
    borderColor: '#FF5722',
  },
  stepCircleCurrent: {
    backgroundColor: '#FF5722',
  },
  stepIcon: {
    fontSize: 14,
  },
  stepLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 2,
  },
  stepLineCompleted: {
    backgroundColor: '#FF5722',
  },
  stepInfoBox: {
    flex: 1,
    paddingLeft: 12,
    paddingTop: 4,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
  },
  stepTitleCurrent: {
    color: '#FF5722',
    fontWeight: '800',
  },
  stepTitlePending: {
    color: '#A0A0A0',
  },
  stepLiveTag: {
    fontSize: 11,
    color: '#FF5722',
    fontWeight: '700',
    marginTop: 2,
  },
  rejectionNoticeBox: {
    backgroundColor: '#FFEBEE',
    padding: 14,
    borderRadius: 12,
    marginVertical: 12,
  },
  rejectionTitle: {
    color: '#C62828',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  rejectionText: {
    color: '#555',
    fontSize: 13,
  },
  readyTimeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F4',
    padding: 14,
    borderRadius: 14,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#F3DFC8',
    gap: 12,
  },
  readyTimeIcon: {
    fontSize: 26,
  },
  readyTimeLabel: {
    fontSize: 12,
    color: '#8A5A44',
    fontWeight: '600',
  },
  readyTimeValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  contactItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F5ECE6',
    gap: 12,
  },
  contactItemIcon: {
    fontSize: 20,
  },
  contactLabel: {
    fontSize: 11,
    color: '#888888',
    fontWeight: '600',
  },
  contactVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 2,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginTop: 18,
  },
  actionBtn: {
    width: '48%',
    height: 48,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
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

  // Owner Portal Styles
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
  pendingTotalBadge: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FF5722',
    backgroundColor: '#FFF0E8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  orderedItemsSection: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F2E2D6',
  },
  orderedItemsHeader: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  orderedItemsList: {
    gap: 10,
  },
  orderedItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9F5',
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F3E5DB',
  },
  orderedItemThumbBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#FFF0E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    overflow: 'hidden',
  },
  orderedItemThumb: {
    width: '100%',
    height: '100%',
  },
  orderedItemEmoji: {
    fontSize: 20,
  },
  orderedItemName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  orderedItemMeta: {
    fontSize: 11,
    color: '#777777',
    marginTop: 2,
  },
  orderedItemSubtotal: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FF5722',
    marginLeft: 8,
  },
  orderedTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F2E2D6',
  },
  orderedTotalLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#333333',
  },
  orderedTotalValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FF5722',
  },
  goToCartBtn: {
    marginTop: 14,
    backgroundColor: '#FF5722',
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
  },
  goToCartBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  orderHistoryChipsRow: {
    paddingBottom: 12,
    gap: 8,
  },
  orderHistoryChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5D5C8',
  },
  orderHistoryChipActive: {
    backgroundColor: '#FF5722',
    borderColor: '#FF5722',
  },
  orderHistoryChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#555555',
  },
  orderHistoryChipTextActive: {
    color: '#FFFFFF',
  },
  noActiveOrderBox: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  noActiveOrderText: {
    fontSize: 13,
    color: '#777777',
    textAlign: 'center',
    marginBottom: 10,
  },
  browseMenuMiniBtn: {
    backgroundColor: '#FF5722',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  browseMenuMiniBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
});

export default DetailsScreen;
