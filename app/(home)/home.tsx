import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export function computeLevelFromXP(xp: number) {
  if (typeof xp !== "number" || Number.isNaN(xp) || xp < 0) return 1;
  return Math.floor(xp / 300) + 1;
}

export default function App() {
  const router = useRouter();
  const [xp, setXp] = useState(100);
  const [level, setLevel] = useState(computeLevelFromXP(100));
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    floatLoop.start();
    return () => {
      pulse.stop();
      floatLoop.stop();
    };
  }, []);

  const challenges = [
    {
      id: 1,
      title: "Save ₹100",
      desc: "Set aside ₹100 this week",
      xp: 20,
      icon: "piggy-bank",
      color: "#34D399",
    },
    {
      id: 2,
      title: "Track Spending",
      desc: "Log 3 purchases",
      xp: 25,
      icon: "list-alt",
      color: "#60A5FA",
    },
    {
      id: 3,
      title: "Learn: Interest",
      desc: "Read a 2-min explainer on interest",
      xp: 30,
      icon: "graduation-cap",
      color: "#F59E0B",
    },
  ];

  const [quickStats, setQuickStats] = useState([
    { label: "Total XP", value: "0", icon: "star", color: "#FBBF24" },
    { label: "Level", value: "0", icon: "trophy", color: "#34D399" },
    { label: "Streak", value: "0 days", icon: "fire", color: "#F87171" },
    { label: "Challenges", value: "0", icon: "check-circle", color: "#60A5FA" },
  ]);
  useEffect(() => {
    // Generate random stats on each login
    const randomStats = [
      {
        label: "Total XP",
        value: (Math.floor(Math.random() * 5000) + 1000).toString(),
        icon: "star",
        color: "#FBBF24",
      },
      {
        label: "Level",
        value: (Math.floor(Math.random() * 20) + 1).toString(),
        icon: "trophy",
        color: "#34D399",
      },
      {
        label: "Streak",
        value: `${Math.floor(Math.random() * 15) + 1} days`,
        icon: "fire",
        color: "#F87171",
      },
      {
        label: "Challenges",
        value: (Math.floor(Math.random() * 50) + 1).toString(),
        icon: "check-circle",
        color: "#60A5FA",
      },
    ];
    setQuickStats(randomStats);
  }, []);

  const completeChallenge = (xpGain: number) => {
    const newXP = xp + xpGain;
    setXp(newXP);
    setLevel(computeLevelFromXP(newXP));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Home</Text>
        <TouchableOpacity style={styles.menuButton}>
          <FontAwesome name="ellipsis-h" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.hero}>
          <Animated.View
            style={[
              styles.heroInner,
              { transform: [{ translateY: floatAnim }] },
            ]}
          >
            <View style={styles.levelContainer}>
              <Animated.View
                style={[styles.coin, { transform: [{ scale: scaleAnim }] }]}
              >
                <Text style={styles.coinText}>₹</Text>
              </Animated.View>
              <View>
                <Text style={styles.levelText}>Level {level}</Text>
                <View style={styles.progressBarBg}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${(xp % 300) / 3}%` },
                    ]}
                  />
                </View>
                <Text style={styles.xpText}>{xp} XP</Text>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Quick Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Progress</Text>
          <View style={styles.statsGrid}>
            {quickStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <FontAwesome
                  name={stat.icon as any}
                  size={20}
                  color={stat.color}
                />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Today's Challenges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Challenges</Text>
          {challenges.map((c) => (
            <View key={c.id} style={styles.challengeCard}>
              <View style={styles.challengeInfo}>
                <View
                  style={[styles.challengeIcon, { backgroundColor: c.color }]}
                >
                  <FontAwesome name={c.icon as any} size={20} color="#FFFFFF" />
                </View>
                <View style={styles.challengeDetails}>
                  <Text style={styles.challengeTitle}>{c.title}</Text>
                  <Text style={styles.challengeDesc}>{c.desc}</Text>
                </View>
              </View>
              <View style={styles.challengeActions}>
                <Text style={styles.xpBadge}>+{c.xp} XP</Text>
                <TouchableOpacity
                  style={styles.completeBtn}
                  onPress={() => completeChallenge(c.xp)}
                >
                  <Text style={styles.completeBtnText}>Complete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="wallet" size={24} color="#7C3AED" />
              <Text style={styles.quickActionText}>My Wallet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="bitcoin" size={24} color="#F59E0B" />
              <Text style={styles.quickActionText}>Crypto</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <Text style={styles.quickActionText}>Analytics</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="trophy" size={24} color="#F87171" />
              <Text style={styles.quickActionText}>Leaderboard</Text>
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
    backgroundColor: "#F8FAFC",
  },

  // ---------- HEADER ----------
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backButton: { padding: 6 },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  menuButton: { padding: 6 },

  // ---------- HERO ----------
  hero: {
    backgroundColor: "#6D28D9",
    height: 100,
    width: width - 32,
    margin: 16,
    borderRadius: 20,
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  heroInner: {
    alignItems: "center",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#E0E7FF",
    marginTop: 6,
    fontSize: 14,
  },
  levelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  coin: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FBBF24",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  coinText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  levelText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  progressBarBg: {
    width: width * 0.5,
    height: 8,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.3)",
    marginTop: 4,
  },
  progressBarFill: {
    height: 8,
    backgroundColor: "#34D399",
    borderRadius: 8,
  },
  xpText: {
    color: "#FFFFFF",
    fontSize: 12,
    marginTop: 4,
  },

  // ---------- SECTION ----------
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
  },

  // ---------- STATS ----------
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    width: "48%",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 10,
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
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
    textAlign: "center",
  },

  // ---------- CHALLENGES ----------
  challengeCard: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },
  challengeInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  challengeIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  challengeDetails: {
    flex: 1,
  },
  challengeTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },
  challengeDesc: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 1,
  },
  challengeActions: {
    alignItems: "flex-end",
  },
  xpBadge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#34D399",
    marginBottom: 4,
  },
  completeBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#7C3AED",
    borderRadius: 8,
  },
  completeBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  // ---------- QUICK ACTIONS ----------
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickActionCard: {
    backgroundColor: "#FFFFFF",
    width: "48%",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 6,
    textAlign: "center",
  },
});
