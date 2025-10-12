import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

export default function CryptoScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const cryptoData = [
    { 
      id: 1, 
      name: 'Bitcoin', 
      symbol: 'BTC', 
      price: '₹3,250,000', 
      change: '+5.2%', 
      changeType: 'positive',
      icon: 'bitcoin',
      color: '#F59E0B',
      holdings: '0.05 BTC',
      value: '₹162,500'
    },
    { 
      id: 2, 
      name: 'Ethereum', 
      symbol: 'ETH', 
      price: '₹180,000', 
      change: '-2.1%', 
      changeType: 'negative',
      icon: 'ethereum',
      color: '#627EEA',
      holdings: '0.5 ETH',
      value: '₹90,000'
    },
    { 
      id: 3, 
      name: 'Cardano', 
      symbol: 'ADA', 
      price: '₹45', 
      change: '+8.7%', 
      changeType: 'positive',
      icon: 'circle',
      color: '#0033AD',
      holdings: '1000 ADA',
      value: '₹45,000'
    },
    { 
      id: 4, 
      name: 'Solana', 
      symbol: 'SOL', 
      price: '₹8,500', 
      change: '+12.3%', 
      changeType: 'positive',
      icon: 'sun-o',
      color: '#9945FF',
      holdings: '5 SOL',
      value: '₹42,500'
    },
  ];

  const portfolioStats = [
    { label: 'Total Portfolio', value: '₹340,000', change: '+6.8%', changeType: 'positive' },
    { label: '24h Change', value: '+₹18,500', changeType: 'positive' },
    { label: 'All Time High', value: '₹380,000', changeType: 'neutral' },
    { label: 'All Time Low', value: '₹120,000', changeType: 'neutral' },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case 'positive': return '#34D399';
      case 'negative': return '#EF4444';
      default: return '#9CA3AF';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Crypto Portfolio</Text>
        <TouchableOpacity style={styles.menuButton}>
          <FontAwesome name="ellipsis-h" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Portfolio Overview */}
        <View style={styles.portfolioCard}>
          <Text style={styles.portfolioLabel}>Portfolio Value</Text>
          <Text style={styles.portfolioValue}>₹340,000</Text>
          <Text style={[styles.portfolioChange, { color: getChangeColor('positive') }]}>
            +₹18,500 (6.8%) today
          </Text>
        </View>

        {/* Portfolio Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Portfolio Stats</Text>
          <View style={styles.statsGrid}>
            {portfolioStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                {stat.change && (
                  <Text style={[styles.statChange, { color: getChangeColor(stat.changeType) }]}>
                    {stat.change}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Crypto Holdings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Holdings</Text>
          {cryptoData.map((crypto) => (
            <View key={crypto.id} style={styles.cryptoCard}>
              <View style={styles.cryptoInfo}>
                <View style={[styles.cryptoIcon, { backgroundColor: crypto.color }]}>
                  <FontAwesome name={crypto.icon as any} size={20} color="#FFFFFF" />
                </View>
                <View style={styles.cryptoDetails}>
                  <Text style={styles.cryptoName}>{crypto.name}</Text>
                  <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
                  <Text style={styles.cryptoHoldings}>{crypto.holdings}</Text>
                </View>
              </View>
              <View style={styles.cryptoValues}>
                <Text style={styles.cryptoValue}>{crypto.value}</Text>
                <Text style={styles.cryptoPrice}>{crypto.price}</Text>
                <Text style={[styles.cryptoChange, { color: getChangeColor(crypto.changeType) }]}>
                  {crypto.change}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Market Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Market Overview</Text>
          <View style={styles.marketCard}>
            <View style={styles.marketItem}>
              <Text style={styles.marketLabel}>Market Cap</Text>
              <Text style={styles.marketValue}>₹2.1T</Text>
            </View>
            <View style={styles.marketItem}>
              <Text style={styles.marketLabel}>24h Volume</Text>
              <Text style={styles.marketValue}>₹85B</Text>
            </View>
            <View style={styles.marketItem}>
              <Text style={styles.marketLabel}>BTC Dominance</Text>
              <Text style={styles.marketValue}>42.5%</Text>
            </View>
            <View style={styles.marketItem}>
              <Text style={styles.marketLabel}>Fear & Greed</Text>
              <Text style={[styles.marketValue, { color: '#34D399' }]}>Greed (72)</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="plus" size={24} color="#34D399" />
              <Text style={styles.quickActionText}>Buy Crypto</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="minus" size={24} color="#EF4444" />
              <Text style={styles.quickActionText}>Sell Crypto</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="exchange" size={24} color="#7C3AED" />
              <Text style={styles.quickActionText}>Swap</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name ="chart-line" size={24} color="#60A5FA" />
              <Text style={styles.quickActionText}>Analytics</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // ---------- HEADER ----------
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: { padding: 6 },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  menuButton: { padding: 6 },

  // ---------- PORTFOLIO ----------
  portfolioCard: {
    backgroundColor: '#6D28D9',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 24,
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  portfolioLabel: {
    color: '#9CA3AF',
    fontSize: 14,
    marginBottom: 6,
  },
  portfolioValue: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  portfolioChange: {
    fontSize: 13,
    fontWeight: '600',
  },

  // ---------- SECTION ----------
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },

  // ---------- STATS ----------
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },
  statLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  statChange: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },

  // ---------- CRYPTO LIST ----------
  cryptoCard: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  cryptoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  cryptoIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  cryptoDetails: { flexShrink: 1, minWidth: 80 },
  cryptoName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  cryptoSymbol: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 1,
  },
  cryptoHoldings: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 1,
  },
  cryptoValues: {
    alignItems: 'flex-end',
    flexShrink: 1,
    minWidth: 90,
  },
  cryptoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'right',
  },
  cryptoPrice: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'right',
    marginTop: 2,
  },
  cryptoChange: {
    fontSize: 12,
    marginTop: 2,
  },

  // ---------- MARKET ----------
  marketCard: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    elevation: 2,
  },
  marketItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  marketLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
  marketValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },

  // ---------- QUICK ACTIONS ----------
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 6,
    textAlign: 'center',
  },
});
