import { Text, View } from "@/components/Themed";
import { useClerk } from "@clerk/clerk-expo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import * as Linking from "expo-linking";
import React, { useEffect, useRef } from "react";
import { Alert, Animated, Dimensions, ScrollView, StatusBar, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

interface ProfileStat {
  label: string;
  value: string;
  icon: string;
  color: string;
}

const mockProfileStats: ProfileStat[] = [
  { label: "Total Points", value: "1,650", icon: "star", color: "#FBBF24" },
  { label: "Current Rank", value: "#8", icon: "trophy", color: "#34D399" },
  { label: "Games Played", value: "47", icon: "gamepad", color: "#60A5FA" },
  { label: "Win Rate", value: "87%", icon: "target", color: "#F87171" },
  { label: "Best Streak", value: "12 days", icon: "fire", color: "#F59E0B" },
  { label: "Join Date", value: "Jan 2024", icon: "calendar", color: "#9CA3AF" },
];

const mockAchievements = [
  {
    id: 1,
    title: "First Steps",
    description: "Complete your first challenge",
    icon: "star",
    unlocked: true,
    color: "#FBBF24",
  },
  {
    id: 2,
    title: "Streak Master",
    description: "Maintain a 7-day streak",
    icon: "fire",
    unlocked: true,
    color: "#F87171",
  },
  {
    id: 3,
    title: "Point Collector",
    description: "Earn 1000 points",
    icon: "trophy",
    unlocked: true,
    color: "#34D399",
  },
  {
    id: 4,
    title: "Perfectionist",
    description: "Get 100% accuracy",
    icon: "target",
    unlocked: false,
    color: "#9CA3AF",
  },
  {
    id: 5,
    title: "Social Butterfly",
    description: "Join 5 teams",
    icon: "users",
    unlocked: false,
    color: "#60A5FA",
  },
];

export default function ProfileScreen() {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const { signOut } = useClerk();

  const handleSettings = () => {
    Alert.alert("Settings", "Settings panel coming soon!");
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      Linking.openURL(Linking.createURL("/login"));
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    }
  };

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

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.menuButton}>
          <FontAwesome name="ellipsis-h" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.hero}>
          <Animated.View style={[styles.heroInner, { transform: [{ translateY: floatAnim }] }]}>
            <View style={styles.levelContainer}>
              <Animated.View style={[styles.coin, { transform: [{ scale: scaleAnim }] }]}>
                <FontAwesome name="user-circle" size={24} color="#FFFFFF" />
              </Animated.View>
              <View>
                <Text style={styles.levelText}>User</Text>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: "85%" }]} />
                </View>
                <Text style={styles.xpText}>Level 8 Player</Text>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Stats Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Stats</Text>
          <View style={styles.statsGrid}>
            {mockProfileStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <FontAwesome name={stat.icon as any} size={20} color={stat.color} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          {mockAchievements.map((achievement) => (
            <View key={achievement.id} style={styles.achievementCard}>
              <View style={[styles.achievementIcon, { backgroundColor: achievement.unlocked ? achievement.color : '#F3F4F6' }]}>
                <FontAwesome
                  name={achievement.icon as any}
                  size={18}
                  color={achievement.unlocked ? "#FFFFFF" : "#9CA3AF"}
                />
              </View>
              <View style={styles.achievementContent}>
                <Text style={[styles.achievementTitle, { color: achievement.unlocked ? "#1F2937" : "#9CA3AF" }]}>
                  {achievement.title}
                </Text>
                <Text style={styles.achievementDescription}>
                  {achievement.description}
                </Text>
              </View>
              {achievement.unlocked && (
                <FontAwesome name="check-circle" size={18} color="#34D399" />
              )}
            </View>
          ))}
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <TouchableOpacity style={styles.settingCard} onPress={handleSettings}>
            <FontAwesome name="cog" size={20} color="#6B7280" />
            <Text style={styles.settingText}>Settings</Text>
            <FontAwesome name="chevron-right" size={16} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard} onPress={handleSignOut}>
            <FontAwesome name="sign-out" size={20} color="#EF4444" />
            <Text style={[styles.settingText, { color: "#EF4444" }]}>
              Sign Out
            </Text>
            <FontAwesome name="chevron-right" size={16} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F8FAFC" 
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
    height: 100,
    justifyContent: "flex-end",
    borderRadius: 13,
    margin: 16,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  heroInner: { 
    alignItems: "center" 
  },
  title: { 
    color: "#FFFFFF", 
    fontSize: 24, 
    fontWeight: "700" 
  },
  subtitle: { 
    color: "#E0E7FF", 
    marginTop: 6, 
    fontSize: 14 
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
  levelText: { 
    color: "#FFFFFF", 
    fontWeight: "600", 
    fontSize: 16 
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
    borderRadius: 8 
  },
  xpText: {
    color: "#FFFFFF",
    fontSize: 12,
    marginTop: 4,
  },

  // ---------- SECTION ----------
  section: { 
    marginHorizontal: 16, 
    marginBottom: 20 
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
    fontSize: 12, 
    color: "#6B7280", 
    marginTop: 2, 
    textAlign: "center" 
  },

  // ---------- ACHIEVEMENTS ----------
  achievementCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  achievementIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  achievementContent: { 
    flex: 1 
  },
  achievementTitle: { 
    fontSize: 15, 
    fontWeight: "600", 
    marginBottom: 2 
  },
  achievementDescription: { 
    fontSize: 13, 
    color: "#6B7280" 
  },

  // ---------- SETTINGS ----------
  settingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  settingText: { 
    flex: 1, 
    fontSize: 15, 
    fontWeight: "600", 
    color: "#1F2937", 
    marginLeft: 12 
  },
});
