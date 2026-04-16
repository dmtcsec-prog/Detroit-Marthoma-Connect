import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useColors } from "@/hooks/useColors";
import { LinearGradient } from "expo-linear-gradient";

const DAILY_VERSES = [
  {
    verse:
      "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    reference: "John 3:16",
  },
  {
    verse:
      "I can do all this through him who gives me strength.",
    reference: "Philippians 4:13",
  },
  {
    verse:
      "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures.",
    reference: "Psalm 23:1-2",
  },
  {
    verse:
      "Trust in the Lord with all your heart and lean not on your own understanding.",
    reference: "Proverbs 3:5",
  },
  {
    verse:
      "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    reference: "Joshua 1:9",
  },
  {
    verse:
      "Come to me, all you who are weary and burdened, and I will give you rest.",
    reference: "Matthew 11:28",
  },
  {
    verse:
      "And we know that in all things God works for the good of those who love him.",
    reference: "Romans 8:28",
  },
];

export function DailyVerseCard() {
  const colors = useColors();
  const [verse, setVerse] = useState(DAILY_VERSES[0]);

  useEffect(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        86400000
    );
    setVerse(DAILY_VERSES[dayOfYear % DAILY_VERSES.length]);
  }, []);

  return (
    <View style={[styles.container, { borderRadius: colors.radius }]}>
      <LinearGradient
        colors={[colors.primary, "#5A0E0E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, { borderRadius: colors.radius }]}
      >
        <Text style={styles.label}>VERSE OF THE DAY</Text>
        <Text style={styles.verse}>"{verse.verse}"</Text>
        <Text style={styles.reference}>— {verse.reference}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    shadowColor: "#8B1A1A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  gradient: {
    padding: 20,
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 2,
    marginBottom: 10,
  },
  verse: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: "#FFFFFF",
    lineHeight: 24,
    fontStyle: "italic",
    marginBottom: 12,
  },
  reference: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "rgba(255,255,255,0.85)",
  },
});
