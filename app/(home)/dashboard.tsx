import { Text } from "@/components/Themed";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { replace } from "expo-router/build/global-state/routing";

const { width } = Dimensions.get("window");

interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: string;
  color: string;
}

const mockStats: StatCard[] = [
  {
    title: "Total Points",
    value: "1,650",
    change: "+12.5%",
    changeType: "positive",
    icon: "star",
    color: "#FBBF24",
  },
  {
    title: "Rank",
    value: "#8",
    change: "+2",
    changeType: "positive",
    icon: "trophy",
    color: "#34D399",
  },
  {
    title: "Streak",
    value: "7 days",
    change: "Active",
    changeType: "positive",
    icon: "fire",
    color: "#F87171",
  },
  {
    title: "Accuracy",
    value: "87%",
    change: "+3.2%",
    changeType: "positive",
    icon: "bullseye",
    color: "#60A5FA",
  },
];

const mockRecentActivity = [
  {
    id: 1,
    action: "Completed Daily Challenge",
    points: "+50",
    time: "2 hours ago",
  },
  { id: 2, action: "Achieved Weekly Goal", points: "+200", time: "1 day ago" },
  { id: 3, action: "Perfect Score Bonus", points: "+100", time: "2 days ago" },
  { id: 4, action: "Streak Milestone", points: "+75", time: "3 days ago" },
];

export default function DashboardScreen() {
  const router = useRouter();
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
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
    floatLoop.start();
    pulse.start();
    return () => {
      floatLoop.stop();
      pulse.stop();
    };
  }, []);

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case "positive":
        return "#34D399";
      case "negative":
        return "#EF4444";
      default:
        return "#9CA3AF";
    }
  };

  const getChangeIcon = (changeType: string) => {
    switch (changeType) {
      case "positive":
        return "arrow-up";
      case "negative":
        return "arrow-down";
      default:
        return "minus";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dashboard</Text>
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
                <Text style={styles.coinText}>Lv 5</Text>
              </Animated.View>
              <View>
                <Text style={styles.levelText}>Level</Text>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: "75%" }]} />
                </View>
                <Text style={styles.xpText}>1,650 / 2,200 XP</Text>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Stats Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Metrics</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {mockStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <FontAwesome
                    name={stat.icon as any}
                    size={20}
                    color={stat.color}
                  />
                  <Text style={styles.statTitle}>{stat.title}</Text>
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <View style={styles.statChange}>
                  <FontAwesome
                    name={getChangeIcon(stat.changeType) as any}
                    size={12}
                    color={getChangeColor(stat.changeType)}
                  />
                  <Text
                    style={[
                      styles.changeText,
                      { color: getChangeColor(stat.changeType) },
                    ]}
                  >
                    {stat.change}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Progress Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weekly Progress</Text>
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Goal Progress</Text>
              <Text style={styles.progressPercentage}>75%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "75%" }]} />
            </View>
            <Text style={styles.progressText}>1,650 / 2,200 XP</Text>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {mockRecentActivity.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <FontAwesome
                name="check-circle"
                size={18}
                color="#34D399"
                style={{ marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.activityAction}>{activity.action}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
              <Text style={styles.activityPoints}>{activity.points}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="play-circle" size={24} color="#7C3AED" />
              <Text style={styles.quickActionText}>Start Challenge</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => router.push("/(reward)/rewards")}
            >
              <FontAwesome name="gift" size={24} color="#34D399" />
              <Text style={styles.quickActionText}>Claim Rewards</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="users" size={24} color="#F59E0B" />
              <Text style={styles.quickActionText}>Join Team</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <FontAwesome name="cog" size={24} color="#9CA3AF" />
              <Text style={styles.quickActionText}>Settings</Text>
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
    justifyContent: "flex-end",
    borderRadius: 13,
    margin: 16,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  heroInner: {
    alignItems: "center",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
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
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
  },
  levelText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 15,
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
  statCard: {
    backgroundColor: "#FFFFFF",
    width: 180,
    padding: 12,
    borderRadius: 12,
    marginRight: 12,
    elevation: 2,
  },
  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 13,
    color: "#6B7280",
    marginLeft: 8,
    fontWeight: "500",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  statChange: {
    flexDirection: "row",
    alignItems: "center",
  },
  changeText: {
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 4,
  },

  // ---------- PROGRESS ----------
  progressCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#6B7280",
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: "700",
    color: "#7C3AED",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#34D399",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
  },

  // ---------- ACTIVITY ----------
  activityCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    elevation: 2,
  },
  activityAction: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  activityTime: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  activityPoints: {
    fontSize: 14,
    fontWeight: "700",
    color: "#34D399",
  },

  // ---------- QUICK ACTIONS ----------
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickActionCard: {
    width: (width - 48) / 2,
    backgroundColor: "#FFFFFF",
    padding: 16,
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
