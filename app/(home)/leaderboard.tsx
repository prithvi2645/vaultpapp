import FontAwesome from "@expo/vector-icons/FontAwesome";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const users = [
  { id: "1", name: "Alice Johnson", score: 980, rank: 1, avatar: "user-circle", color: "#FACC15" },
  { id: "2", name: "David Smith", score: 870, rank: 2, avatar: "user-circle", color: "#A3A3A3" },
  { id: "3", name: "Sarah Chen", score: 820, rank: 3, avatar: "user-circle", color: "#D97706" },
  { id: "4", name: "Maria Rodriguez", score: 790, rank: 4, avatar: "user-circle", color: "#A78BFA" },
  { id: "5", name: "James Wilson", score: 760, rank: 5, avatar: "user-circle", color: "#A78BFA" },
  { id: "6", name: "Liam Brown", score: 740, rank: 6, avatar: "user-circle", color: "#A78BFA" },
];

const getMedalIcon = (rank: number) => {
  if (rank === 1) return "trophy";
  if (rank === 2) return "trophy";
  if (rank === 3) return "trophy";
  return "star";
};

const getMedalColor = (rank: number) => {
  if (rank === 1) return "#FACC15"; // gold
  if (rank === 2) return "#A3A3A3"; // silver
  if (rank === 3) return "#D97706"; // bronze
  return "#A78BFA"; // purple for others
};

export default function Leaderboard() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Leaderboard</Text>
        <TouchableOpacity style={styles.menuButton}>
          <FontAwesome name="ellipsis-h" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.subtitle}>Top players this week</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <FontAwesome name="users" size={20} color="#7C3AED" />
          <Text style={styles.statValue}>1,247</Text>
          <Text style={styles.statLabel}>Players</Text>
        </View>
        <View style={styles.statCard}>
          <FontAwesome name="trophy" size={20} color="#F59E0B" />
          <Text style={styles.statValue}>980</Text>
          <Text style={styles.statLabel}>Top Score</Text>
        </View>
        <View style={styles.statCard}>
          <FontAwesome name="fire" size={20} color="#F87171" />
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Your Rank</Text>
        </View>
      </View>

      {/* Leaderboard List */}
      <View style={styles.listSection}>
        <Text style={styles.sectionTitle}>Top Performers</Text>
        <FlatList
          data={users}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.playerCard}>
              <View style={styles.playerInfo}>
                <View style={styles.rankContainer}>
                  <Text style={styles.rankNumber}>#{item.rank}</Text>
                </View>
                <View style={styles.avatarContainer}>
                  <FontAwesome
                    name={item.avatar as any}
                    size={24}
                    color="#6B7280"
                  />
                </View>
                <View style={styles.playerDetails}>
                  <Text style={styles.playerName}>{item.name}</Text>
                  <Text style={styles.playerScore}>{item.score} points</Text>
                </View>
              </View>
              <View style={styles.medalContainer}>
                <FontAwesome
                  name={getMedalIcon(item.rank) as any}
                  size={22}
                  color={getMedalColor(item.rank)}
                />
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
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

  // ---------- HERO ----------
  hero: {
    backgroundColor: "#6D28D9",
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 12,
    margin: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  subtitle: {
    color: "#E0E7FF",
    fontSize: 14,
  },

  // ---------- STATS ----------
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignItems: "center",
    elevation: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginTop: 6,
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
    textAlign: "center",
  },

  // ---------- LIST ----------
  listSection: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
  },
  listContainer: {
    paddingBottom: 20,
  },
  playerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },
  playerInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  rankContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  rankNumber: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  playerDetails: {
    flex: 1,
  },
  playerName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },
  playerScore: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 1,
  },
  medalContainer: {
    padding: 8,
  },
});
