import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";

const DEVOTIONALS = [
  {
    id: "1",
    title: "Finding Peace in God's Presence",
    verse: "Peace I leave with you; my peace I give you. I do not give to you as the world gives.",
    reference: "John 14:27",
    reading:
      "In our busy lives, we often search for peace in the wrong places. True peace comes from dwelling in God's presence. Today, take a moment to be still and know that He is God. Let go of your anxieties and trust in His perfect plan for your life. The Mar Thoma tradition teaches us that through prayer, fasting, and community, we find the peace that surpasses all understanding.",
    author: "Weekly Reflection",
    date: "April 16, 2026",
  },
  {
    id: "2",
    title: "The Power of Community Prayer",
    verse: "For where two or three gather in my name, there am I with them.",
    reference: "Matthew 18:20",
    reading:
      "Our church community is built on the foundation of shared prayer. When we come together as one body, lifting our voices in unison, God hears and moves among us. This week, make time to pray not just for yourself, but intercede for your church family, your community, and the world. Join us for our Friday prayer meeting to experience the transformative power of corporate prayer.",
    author: "Weekly Reflection",
    date: "April 9, 2026",
  },
  {
    id: "3",
    title: "Serving with Joyful Hearts",
    verse: "Each of you should use whatever gift you have received to serve others.",
    reference: "1 Peter 4:10",
    reading:
      "God has blessed each member of our congregation with unique gifts and talents. The Mar Thoma Church calls us to put these gifts to work in service — not out of obligation, but from a heart overflowing with gratitude for what God has done for us. Whether you serve in Sunday School, lead worship, or help coordinate events, your service is seen and valued by God.",
    author: "Weekly Reflection",
    date: "April 2, 2026",
  },
  {
    id: "4",
    title: "Faith Through Trials",
    verse: "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds.",
    reference: "James 1:2",
    reading:
      "The Christian journey is not without difficulty. Yet Scripture reminds us that trials are not signs of God's absence — they are often the very tools He uses to shape our character and deepen our faith. The history of the Mar Thoma Church is a testament to perseverance through adversity. Our ancestors in faith faced immense challenges yet remained steadfast. Today, whatever you face, know you are not alone.",
    author: "Weekly Reflection",
    date: "March 26, 2026",
  },
];

const PRAYERS = [
  {
    id: "p1",
    title: "Morning Prayer",
    content:
      "Lord, as this new day begins, I dedicate it to You. Guide my steps, guard my tongue, and fill my heart with Your love. May everything I do today bring glory to Your name. Amen.",
  },
  {
    id: "p2",
    title: "Prayer for Our Church",
    content:
      "Heavenly Father, bless Detroit Mar Thoma Church and all its members. Unite us in love and purpose. May we be a light in our community and reflect Your grace to all we meet. Amen.",
  },
  {
    id: "p3",
    title: "Prayer for Our Families",
    content:
      "Lord God, protect and bless our families. Strengthen marriages, guide parents, and watch over our children. May our homes be filled with Your peace and our relationships reflect Your love. Amen.",
  },
];

export default function DevotionalsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"devotionals" | "prayers">(
    "devotionals"
  );
  const [expandedId, setExpandedId] = useState<string | null>("1");

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPad + 16,
          paddingBottom:
            Platform.OS === "web" ? 34 + 84 : insets.bottom + 84,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.pageTitle, { color: colors.foreground }]}>
        Devotionals & Prayer
      </Text>
      <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
        Nourish your spirit daily
      </Text>

      {/* Tab Toggle */}
      <View
        style={[
          styles.tabToggle,
          { backgroundColor: colors.secondary, borderRadius: colors.radius },
        ]}
      >
        {(["devotionals", "prayers"] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
            style={[
              styles.tabBtn,
              {
                backgroundColor:
                  activeTab === tab ? colors.primary : "transparent",
                borderRadius: colors.radius - 4,
              },
            ]}
          >
            <Text
              style={[
                styles.tabBtnText,
                {
                  color:
                    activeTab === tab
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                },
              ]}
            >
              {tab === "devotionals" ? "Weekly Readings" : "Prayers"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === "devotionals" && (
        <View style={styles.list}>
          {DEVOTIONALS.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() =>
                setExpandedId(expandedId === item.id ? null : item.id)
              }
              activeOpacity={0.85}
              style={[
                styles.devotionalCard,
                {
                  backgroundColor: colors.card,
                  borderRadius: colors.radius,
                  borderColor:
                    expandedId === item.id ? colors.primary : colors.border,
                  borderWidth: expandedId === item.id ? 2 : 1,
                },
              ]}
            >
              <View style={styles.devotionalHeader}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.devotionalDate, { color: colors.accent }]}
                  >
                    {item.date}
                  </Text>
                  <Text
                    style={[
                      styles.devotionalTitle,
                      { color: colors.foreground },
                    ]}
                  >
                    {item.title}
                  </Text>
                </View>
                <Ionicons
                  name={
                    expandedId === item.id
                      ? "chevron-up"
                      : "chevron-down"
                  }
                  size={20}
                  color={colors.mutedForeground}
                />
              </View>

              <View
                style={[
                  styles.verseBox,
                  { backgroundColor: colors.primary + "12" },
                ]}
              >
                <Text
                  style={[styles.verseText, { color: colors.foreground }]}
                >
                  "{item.verse}"
                </Text>
                <Text
                  style={[
                    styles.verseRef,
                    { color: colors.primary },
                  ]}
                >
                  — {item.reference}
                </Text>
              </View>

              {expandedId === item.id && (
                <Text
                  style={[
                    styles.devotionalBody,
                    { color: colors.mutedForeground },
                  ]}
                >
                  {item.reading}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {activeTab === "prayers" && (
        <View style={styles.list}>
          {PRAYERS.map((prayer) => (
            <View
              key={prayer.id}
              style={[
                styles.prayerCard,
                {
                  backgroundColor: colors.card,
                  borderRadius: colors.radius,
                  borderColor: colors.border,
                },
              ]}
            >
              <LinearGradient
                colors={[colors.primary + "15", "transparent"]}
                style={styles.prayerGradient}
              />
              <Ionicons
                name="heart"
                size={20}
                color={colors.primary}
                style={styles.prayerIcon}
              />
              <Text
                style={[styles.prayerTitle, { color: colors.foreground }]}
              >
                {prayer.title}
              </Text>
              <Text
                style={[
                  styles.prayerContent,
                  { color: colors.mutedForeground },
                ]}
              >
                {prayer.content}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 20 },
  pageTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    marginBottom: 8,
  },
  tabToggle: {
    flexDirection: "row",
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
  },
  tabBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  list: {
    gap: 12,
  },
  devotionalCard: {
    padding: 16,
    borderWidth: 1,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  devotionalHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  devotionalDate: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  devotionalTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 22,
  },
  verseBox: {
    padding: 12,
    borderRadius: 8,
    gap: 6,
  },
  verseText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    lineHeight: 20,
  },
  verseRef: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  devotionalBody: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  prayerCard: {
    padding: 20,
    borderWidth: 1,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    overflow: "hidden",
  },
  prayerGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  prayerIcon: {
    marginBottom: 4,
  },
  prayerTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  prayerContent: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 23,
    fontStyle: "italic",
  },
});
