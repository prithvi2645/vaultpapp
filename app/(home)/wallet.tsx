import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import {  ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WalletScreen() {
  const router = useRouter();

  const walletData = [
    { id: 1, name: 'Savings Account', balance: '₹25,000', type: 'bank', color: '#34D399' },
    { id: 2, name: 'Investment Portfolio', balance: '₹45,000', type: 'investment', color: '#60A5FA' },
    { id: 3, name: 'Emergency Fund', balance: '₹15,000', type: 'emergency', color: '#F87171' },
    { id: 4, name: 'Travel Fund', balance: '₹8,500', type: 'travel', color: '#FBBF24' },
  ];

  const recentTransactions = [
    { id: 1, description: 'Salary Credit', amount: '+₹50,000', date: 'Today', type: 'credit' },
    { id: 2, description: 'Grocery Shopping', amount: '-₹2,500', date: 'Yesterday', type: 'debit' },
    { id: 3, description: 'Investment', amount: '-₹5,000', date: '2 days ago', type: 'debit' },
    { id: 4, description: 'Cashback Reward', amount: '+₹150', date: '3 days ago', type: 'credit' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Wallet</Text>
        <TouchableOpacity style={styles.menuButton}>
          <FontAwesome name="ellipsis-h" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Total Balance Card */}
        <View style={styles.totalBalanceCard}>
          <Text style={styles.totalBalanceLabel}>Total Balance</Text>
          <Text style={styles.totalBalanceAmount}>₹93,500</Text>
          <Text style={styles.balanceChange}>+12.5% this month</Text>
        </View>

        {/* Wallet Accounts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Accounts</Text>
          {walletData.map((account) => (
            <View key={account.id} style={styles.accountCard}>
              <View style={styles.accountInfo}>
                <View style={[styles.accountIcon, { backgroundColor: account.color }]}>
                  <FontAwesome 
                    name={account.type === 'bank' ? 'university' : 
                          account.type === 'investment' ? 'line-chart' :
                          account.type === 'emergency' ? 'shield' : 'plane'} 
                    size={20} 
                    color="#FFFFFF" 
                  />
                </View>
                <View>
                  <Text style={styles.accountName}>{account.name}</Text>
                  <Text style={styles.accountType}>{account.type}</Text>
                </View>
              </View>
              <Text style={styles.accountBalance}>{account.balance}</Text>
            </View>
          ))}
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          {recentTransactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionInfo}>
                <FontAwesome 
                  name={transaction.type === 'credit' ? 'arrow-down' : 'arrow-up'} 
                  size={16} 
                  color={transaction.type === 'credit' ? '#34D399' : '#EF4444'} 
                />
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionDescription}>{transaction.description}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <Text style={[
                styles.transactionAmount,
                { color: transaction.type === 'credit' ? '#34D399' : '#EF4444' }
              ]}>
                {transaction.amount}
              </Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="plus" size={24} color="#7C3AED" />
              <Text style={styles.quickActionText}>Add Money</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="send" size={24} color="#34D399" />
              <Text style={styles.quickActionText}>Transfer</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="credit-card" size={24} color="#F59E0B" />
              <Text style={styles.quickActionText}>Pay Bills</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="chart-line" size={24} color="#60A5FA" />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  menuButton: {
    padding: 8,
  },
  totalBalanceCard: {
    backgroundColor: '#6D28D9',
    margin: 20,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  totalBalanceLabel: {
    color: '#E0E7FF',
    fontSize: 16,
    marginBottom: 8,
  },
  totalBalanceAmount: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  balanceChange: {
    color: '#34D399',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  accountCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  accountInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  accountType: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  accountBalance: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  transactionCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 1,
  },
  transactionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionDetails: {
    marginLeft: 12,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  transactionDate: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 8,
    textAlign: 'center',
  },
});
