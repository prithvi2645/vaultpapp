// app/ClaimRewards.tsx

import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image
} from "react-native";
import * as Haptics from "expo-haptics";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ClaimRewards() {
  const [creds, setCreds] = useState(1850);
  const animValue = useRef(new Animated.Value(0)).current;
  const [earnedToday, setEarnedToday] = useState<number>(5);
  const [displayCreds, setDisplayCreds] = useState<number>(creds);

  const rewards = [
  { id: 1, name: "Amazon Gift Card", cost: 1000, image: require("../../assets/images/amazongiftcard.jpg") },
  { id: 2, name: "Valorant Points", cost: 500, image: require("../../assets/images/valoo.jpg") },
  { id: 3, name: "Spotify Premium", cost: 700, image: require("../../assets/images/spotifypremium.jpg") },
  { id: 4, name: "VaultUp Theme Pack", cost: 1500, image: null },
  { id: 5, name: "Swiggy ₹200 Offer", cost: 200, image: require("../../assets/images/swiggy.jpg") },
  { id: 6, name: "NFT Badge", cost: 3000, image: null },
];

  const imageOpacities = useRef<Record<number, Animated.Value>>({});
  const buttonScales = useRef<Record<number, Animated.Value>>({});
  const redeemScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const id = animValue.addListener(({ value }) => setDisplayCreds(Math.round(value)));

    Animated.timing(animValue, {
      toValue: creds,
      duration: 800,
      useNativeDriver: false,
    }).start();

    return () => animValue.removeListener(id);
  }, [creds]);

  const claimReward = (id: number, cost: number) => {
    if (!buttonScales.current[id]) buttonScales.current[id] = new Animated.Value(1);
    Animated.sequence([
      Animated.timing(buttonScales.current[id], { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonScales.current[id], { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
      if (creds >= cost) { setCreds(prev => prev - cost); alert("🎉 Reward Claimed Successfully!"); }
      else alert("Not enough Creds!");
    });
  };

  const redeemToday = () => {
    if (earnedToday <= 0) return;
    Animated.sequence([
      Animated.timing(redeemScale, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(redeemScale, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
      setCreds(prev => prev + earnedToday);
      setEarnedToday(0);
      alert("✅ Redeemed today's Creds to your total balance");
    });
  };

  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

  const renderReward = ({ item }: any) => {
    if (!imageOpacities.current[item.id]) imageOpacities.current[item.id] = new Animated.Value(0);
    if (!buttonScales.current[item.id]) buttonScales.current[item.id] = new Animated.Value(1);

    return (
      <View style={styles.rewardCard}>
        {item.image && (
          <Animated.Image
            source={item.image}
            style={[styles.rewardImage, { opacity: imageOpacities.current[item.id] }]}
            resizeMode="contain"
            onLoad={() => Animated.timing(imageOpacities.current[item.id], { toValue: 1, duration: 300, useNativeDriver: true }).start()}
          />
        )}
        <Text style={styles.rewardName}>{item.name}</Text>
        <Text style={styles.rewardCost}>{item.cost} Creds</Text>
        <AnimatedTouchable
          disabled={creds < item.cost}
          onPress={() => claimReward(item.id, item.cost)}
          style={[
            styles.button,
            creds < item.cost ? styles.buttonDisabled : null,
            { transform: [{ scale: buttonScales.current[item.id] }] },
          ]}
        >
          <Text style={styles.buttonText}>
            {creds < item.cost ? "Not enough Creds" : "Claim Reward"}
          </Text>
        </AnimatedTouchable>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.credsContainer}>
        <Text style={styles.credsTitle}>Total Creds</Text>
        <Animated.Text style={styles.credsNumber}>{displayCreds}</Animated.Text>

        <View style={styles.earnedRow}>
          <View>
            <Text style={styles.earnedLabel}>Earned Today</Text>
            <Text style={styles.earnedValue}>{earnedToday} Creds</Text>
          </View>

          <Animated.View style={{ transform: [{ scale: redeemScale }] }}>
            <TouchableOpacity
              onPress={redeemToday}
              disabled={earnedToday <= 0}
              style={[styles.redeemButton, earnedToday <= 0 ? styles.buttonDisabled : null]}
            >
              <Text style={styles.redeemText}>{earnedToday <= 0 ? "Redeemed" : "Redeem"}</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressBar, { width: `${(creds % 3000) / 30}%` }]} />
      </View>

      <FlatList
        data={rewards}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderReward}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6", padding: 20 },
  credsContainer: { alignItems: "center", marginBottom: 24 },
  credsTitle: { fontSize: 22, fontWeight: "700", color: "#6D28D9" },
  credsNumber: { fontSize: 36, fontWeight: "800", color: "#1F2937", marginTop: 4 },
  rewardCard: { backgroundColor: "#fff", borderRadius: 20, padding: 16, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6 },
  rewardName: { fontSize: 16, fontWeight: "700", color: "#1F2937" },
  rewardCost: { fontSize: 13, color: "#6B7280", marginBottom: 12 },
  button: { borderRadius: 12, paddingVertical: 12, backgroundColor: "#7C3AED" },
  buttonDisabled: { backgroundColor: "#D1D5DB" },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "700" },
  earnedRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", marginTop: 12 },
  earnedLabel: { fontSize: 14, color: "#374151" },
  earnedValue: { fontSize: 16, fontWeight: "700", color: "#111827" },
  redeemButton: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, backgroundColor: "#10B981" },
  redeemText: { color: "#fff", fontWeight: "700" },
  rewardImage: { width: "100%", height: 120, marginBottom: 12 },
  progressTrack: { height: 12, backgroundColor: "#D1D5DB", borderRadius: 9999, marginBottom: 24, overflow: "hidden" },
  progressBar: { height: "100%", backgroundColor: "#34D399", borderRadius: 9999 },
});
