import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useColors } from "@/hooks/useColors";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";

const FALLBACK_VERSES = [
  {
    verse: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    reference: "John 3:16",
    bibleLink: "https://www.bible.com/verse-of-the-day",
  },
  {
    verse: "I can do all this through him who gives me strength.",
    reference: "Philippians 4:13",
    bibleLink: "https://www.bible.com/verse-of-the-day",
  },
  {
    verse: "Trust in the Lord with all your heart and lean not on your own understanding.",
    reference: "Proverbs 3:5",
    bibleLink: "https://www.bible.com/verse-of-the-day",
  },
  {
    verse: "Come to me, all you who are weary and burdened, and I will give you rest.",
    reference: "Matthew 11:28",
    bibleLink: "https://www.bible.com/verse-of-the-day",
  },
];

interface VerseData {
  verse: string;
  reference: string;
  bibleLink: string;
}

function getApiUrl(): string {
  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (domain) return `https://${domain}/api`;
  return "/api";
}

function getFallback(): VerseData {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return FALLBACK_VERSES[dayOfYear % FALLBACK_VERSES.length];
}

export function DailyVerseCard() {
  const colors = useColors();
  const [verseData, setVerseData] = useState<VerseData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVerse() {
      try {
        const res = await fetch(`${getApiUrl()}/verse-of-the-day`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as VerseData;
        setVerseData(data);
      } catch {
        setVerseData(getFallback());
      } finally {
        setLoading(false);
      }
    }
    void fetchVerse();
  }, []);

  const handlePress = () => {
    const link = verseData?.bibleLink ?? "https://www.bible.com/verse-of-the-day";
    void Linking.openURL(link);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={handlePress}
      style={[styles.container, { borderRadius: colors.radius }]}
    >
      <LinearGradient
        colors={[colors.primary, "#5A0E0E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, { borderRadius: colors.radius }]}
      >
        <Text style={styles.label}>VERSE OF THE DAY</Text>
        {loading ? (
          <ActivityIndicator color="rgba(255,255,255,0.7)" style={styles.loader} />
        ) : (
          <>
            <Text style={styles.verse}>"{verseData?.verse}"</Text>
            <Text style={styles.reference}>— {verseData?.reference}</Text>
          </>
        )}
        <Text style={styles.tapHint}>Tap to open in Bible app</Text>
      </LinearGradient>
    </TouchableOpacity>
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
  loader: {
    marginVertical: 20,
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
    marginBottom: 10,
  },
  tapHint: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.45)",
    marginTop: 2,
  },
});
