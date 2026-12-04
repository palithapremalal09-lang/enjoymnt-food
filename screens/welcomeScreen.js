import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const LANGUAGE_TABS = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'si', label: 'සිංහල', flag: '🇱🇰' },
  { code: 'ta', label: 'தமிழ்', flag: '🇱🇰' },
];

/**
 * Welcome Screen built in React Native code matching the Enjoymnt Food design:
 * Deep navy blue background, orange top/bottom accents, flags, logo,
 * and 3 active language pill buttons (English, Sinhala, Tamil).
 */
const WelcomeScreen = ({ navigation }) => {
  const { language, changeLanguage } = useApp();
  const insets = useSafeAreaInsets();

  const safeTopPadding =
    Math.max(insets.top, Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 20) + 12;
  const safeBottomPadding = Math.max(insets.bottom, 16) + 12;

  const handleSelectLanguage = (langCode) => {
    changeLanguage(langCode);
    navigation.navigate('HomeScreen');
  };

  return (
    <View style={styles.screenBackground}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Top Orange Accent Strip */}
      <View style={styles.topOrangeStrip} />

      <View
        style={[
          styles.contentContainer,
          {
            paddingTop: safeTopPadding,
            paddingBottom: safeBottomPadding,
          },
        ]}
      >
        {/* Top Flags Row: Sri Lanka & Italy */}
        <View style={styles.flagsRow}>
          <Text style={styles.flagEmoji}>🇱🇰</Text>
          <Text style={styles.flagEmoji}>🇮🇹</Text>
        </View>

        {/* Center Branding & Enjoymnt Food Logo */}
        <View style={styles.logoSection}>
          <Image
            source={require('../assets/image/enjoymnt-logo.jpg')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.welcomeTitle}>Welcome</Text>
          <View style={styles.welcomeUnderline} />
          <Text style={styles.chooseLangSubtitle}>Choose Your Language</Text>
        </View>

        {/* 3 Active Orange-Bordered Language Pill Buttons */}
        <View style={styles.languageList}>
          {LANGUAGE_TABS.map((tab) => {
            const isSelected = language === tab.code;
            return (
              <TouchableOpacity
                key={tab.code}
                activeOpacity={0.8}
                onPress={() => handleSelectLanguage(tab.code)}
                style={[
                  styles.languagePill,
                  isSelected && styles.languagePillSelected,
                ]}
              >
                <View style={styles.pillLeft}>
                  <Text style={styles.pillFlag}>{tab.flag}</Text>
                  <Text style={styles.pillLabel}>{tab.label}</Text>
                </View>
                <Feather name="chevron-right" size={22} color="#FFFFFF" />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Bottom Orange Accent Strip */}
      <View style={styles.bottomOrangeStrip} />
    </View>
  );
};

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
    backgroundColor: '#051630',
  },
  topOrangeStrip: {
    height: 14,
    backgroundColor: '#FF7A00',
    width: '100%',
  },
  bottomOrangeStrip: {
    height: 14,
    backgroundColor: '#FF7A00',
    width: '100%',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  flagsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  flagEmoji: {
    fontSize: 34,
  },
  logoSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 190,
    height: 190,
    borderRadius: 24,
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 36,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  welcomeUnderline: {
    width: 120,
    height: 4,
    backgroundColor: '#FF7A00',
    borderRadius: 2,
    marginTop: 4,
    marginBottom: 14,
  },
  chooseLangSubtitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  languageList: {
    gap: 14,
    paddingBottom: 8,
  },
  languagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#FF7A00',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    paddingHorizontal: 20,
  },
  languagePillSelected: {
    backgroundColor: 'rgba(255, 122, 0, 0.22)',
    borderColor: '#FFDF73',
  },
  pillLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  pillFlag: {
    fontSize: 24,
  },
  pillLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});

export default WelcomeScreen;
