import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Linking, Alert } from 'react-native';
import { translations } from '../constants/translations';
import { RESTAURANT_CONFIG } from '../constants/restaurantData';

const AppContext = createContext();

const STORAGE_LANG_KEY = '@ceylon_napoli_lang';
const STORAGE_ORDERS_KEY = '@ceylon_napoli_orders';

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState('si'); // Default to Sinhala for Sri Lankan community
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [isOwnerMode, setIsOwnerMode] = useState(false);

  // Load persistent language and previous orders on mount
  useEffect(() => {
    const loadPersistedData = async () => {
      try {
        const savedLang = await AsyncStorage.getItem(STORAGE_LANG_KEY);
        if (savedLang && (savedLang === 'en' || savedLang === 'si' || savedLang === 'ta')) {
          setLanguage(savedLang);
        }
        const savedOrders = await AsyncStorage.getItem(STORAGE_ORDERS_KEY);
        if (savedOrders) {
          const parsed = JSON.parse(savedOrders);
          setOrders(parsed);
          if (parsed.length > 0) {
            setCurrentOrder(parsed[0]);
          }
        }
      } catch (err) {
        console.error('Failed to load persisted data from AsyncStorage:', err);
      }
    };
    loadPersistedData();
  }, []);

  // Persistent language switch
  const changeLanguage = async (newLang) => {
    try {
      setLanguage(newLang);
      await AsyncStorage.setItem(STORAGE_LANG_KEY, newLang);
    } catch (err) {
      console.error('Failed to save language to AsyncStorage:', err);
    }
  };

  // Translation helper
  const t = (key) => {
    const langDict = translations[language] || translations['en'];
    return langDict[key] || translations['en'][key] || key;
  };

  // Add item to cart with non-negative quantity & prevent duplicates
  const addToCart = (foodItem, qty = 1) => {
    if (qty <= 0) return;
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((entry) => entry.item.id === foodItem.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        const newQty = updated[existingIndex].quantity + qty;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          subtotal: newQty * foodItem.price,
        };
        return updated;
      } else {
        return [
          ...prevCart,
          {
            item: foodItem,
            quantity: qty,
            subtotal: qty * foodItem.price,
          },
        ];
      }
    });
  };

  // Update item quantity in cart
  const updateCartQuantity = (itemId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((entry) => {
          if (entry.item.id === itemId) {
            const updatedQty = entry.quantity + delta;
            if (updatedQty <= 0) return null;
            return {
              ...entry,
              quantity: updatedQty,
              subtotal: updatedQty * entry.item.price,
            };
          }
          return entry;
        })
        .filter(Boolean);
    });
  };

  // Remove single item completely from cart
  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((entry) => entry.item.id !== itemId));
  };

  // Clear cart
  const clearCart = () => setCart([]);

  // Aggregate cart metrics
  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartTotal = cart.reduce((acc, curr) => acc + curr.subtotal, 0);

  // Submit order, save persistently, and open WhatsApp click-to-chat
  const submitOrder = async (customerDetails) => {
    const orderId = `ORD-NP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      customerDetails,
      items: [...cart],
      totalAmount: cartTotal,
      currency: '€',
      status: 'submitted', // submitted -> awaiting -> confirmed -> preparing -> ready (or rejected)
      createdAt: new Date().toLocaleDateString('it-IT') + ' ' + new Date().toLocaleTimeString('it-IT'),
      estimatedReadyTime: null,
      rejectionReason: null,
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    setCurrentOrder(newOrder);

    try {
      await AsyncStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(updatedOrders));
    } catch (e) {
      console.error('Error saving order:', e);
    }

    // Build formatted WhatsApp message
    let itemsText = cart
      .map(
        (ci) =>
          `• ${ci.item.name}\n  Qty: ${ci.quantity} × ${ci.item.currency || '€'} ${ci.item.price.toFixed(2)} = ${ci.item.currency || '€'} ${ci.subtotal.toFixed(2)}`
      )
      .join('\n');

    const waMessage = `${t('waNewOrderTitle')}
---------------------------------
🆔 *Ref:* ${orderId}
👤 *${t('waCustomer')}:* ${customerDetails.name}
📱 *${t('waPhone')}:* ${customerDetails.whatsapp}
📅 *${t('waDate')}:* ${customerDetails.date || 'Today'}
⏰ *${t('waTime')}:* ${customerDetails.time || 'ASAP'}
📝 *${t('waNotes')}:* ${customerDetails.notes || 'None'}
📍 *Area:* Naples (Napoli), Italy

📋 *${t('waItems')}:*
${itemsText}

💰 *${t('waTotal')}:* € ${cartTotal.toFixed(2)}
---------------------------------
${t('waConfirmationNotice')}`;

    const hotline = RESTAURANT_CONFIG.whatsappHotline.replace('+', '');
    const encodedMsg = encodeURIComponent(waMessage);
    const waUrl = `https://wa.me/${hotline}?text=${encodedMsg}`;

    clearCart();

    // Open Owner WhatsApp immediately
    Linking.openURL(waUrl).catch(() =>
      Linking.openURL(`https://api.whatsapp.com/send?phone=${hotline}&text=${encodedMsg}`).catch(
        (err) => console.warn('Could not launch WhatsApp automatically:', err)
      )
    );

    return newOrder;
  };

  // Update order status (Owner capability)
  const updateOrderStatus = async (orderId, newStatus, estTime = null, rejectionReason = null) => {
    const updated = orders.map((o) => {
      if (o.id === orderId) {
        return {
          ...o,
          status: newStatus,
          estimatedReadyTime: estTime !== null ? estTime : o.estimatedReadyTime,
          rejectionReason: rejectionReason !== null ? rejectionReason : o.rejectionReason,
        };
      }
      return o;
    });

    setOrders(updated);
    const target = updated.find((o) => o.id === orderId);
    if (target) {
      setCurrentOrder(target);
    }

    try {
      await AsyncStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Error saving updated orders:', e);
    }
  };

  // Owner sends status notification message to customer via WhatsApp
  const sendCustomerNotification = (order) => {
    if (!order || !order.customerDetails || !order.customerDetails.whatsapp) {
      Alert.alert('Error', 'Customer WhatsApp number is missing.');
      return;
    }

    let cleanPhone = order.customerDetails.whatsapp.replace(/[^0-9]/g, '');
    let statusLabel = t(`status_${order.status}`);
    let timeInfo = order.estimatedReadyTime
      ? `\n⏳ *Waiting / Ready Time:* ${order.estimatedReadyTime}`
      : '';
    let defaultRejectMsg =
      'මේ වෙලාවේ ඔබේ ඇණවුම දරාගත නොහැක. පසුව උත්සාහ කරන්න. Thanks for you';
    let rejectInfo =
      order.status === 'rejected'
        ? `\n⚠️ *Message:* ${order.rejectionReason || defaultRejectMsg}`
        : '';

    let notifyMsg = `${t('waOwnerStatusUpdate')}
---------------------------------
🆔 *Ref:* ${order.id}
👤 *Customer:* ${order.customerDetails.name}
📍 *Restaurant:* ${RESTAURANT_CONFIG.name}, Napoli
📌 *Status:* ${statusLabel}${timeInfo}${rejectInfo}

Thank you for choosing ${RESTAURANT_CONFIG.name}! 🇱🇰🇮🇹`;

    let waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(notifyMsg)}`;
    Linking.openURL(waUrl).catch((err) => console.warn('Cannot open WhatsApp:', err));
  };

  return (
    <AppContext.Provider
      value={{
        language,
        changeLanguage,
        t,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
        orders,
        currentOrder,
        setCurrentOrder,
        submitOrder,
        updateOrderStatus,
        sendCustomerNotification,
        isOwnerMode,
        setIsOwnerMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
