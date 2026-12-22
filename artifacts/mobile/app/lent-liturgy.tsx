import React from "react";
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
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useColors } from "@/hooks/useColors";
import { getApiUrl } from "@/lib/api";

const LENT_RESOURCES = [
  {
    id: "weekly-readings",
    title: "Weekly Readings",
    description:
      "Daily Bible passages and meditation themes for each week of Great Lent (Mar Thoma Lectionary).",
    icon: "calendar-outline" as const,
    pdf: `${getApiUrl()}/static/lent-weekly-readings.pdf`,
  },
  {
    id: "transliteration",
    title: "Liturgy — Transliteration",
    description:
      "Malayalam Lent liturgy in English script — easy to read and follow along during worship.",
    icon: "language-outline" as const,
    pdf: `${getApiUrl()}/static/lent-liturgy-transliteration.pdf`,
  },
  {
    id: "english",
    title: "Liturgy — English",
    description:
      "Full Great Lent liturgy in English for prayer and devotional use.",
    icon: "book-outline" as const,
    pdf: `${getApiUrl()}/static/lent-liturgy-english.pdf`,
  },
  {
    id: "malayalam",
    title: "Liturgy — Malayalam",
    description:
      "Full Great Lent liturgy in Malayalam.",
    icon: "book-outline" as const,
    pdf: `${getApiUrl()}/static/lent-liturgy-malayalam.pdf`,
  },
];

export default function LentLiturgyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topPad = Platform.OS === "web" ? 0 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 10,
            backgroundColor: colors.card,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerBtn}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text
          numberOfLines={1}
          style={[styles.headerTitle, { color: colors.foreground }]}
        >
          Lent Liturgy
        </Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom:
              Platform.OS === "web" ? 34 + 84 : insets.bottom + 32,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          Tap any resource below to open the PDF in your browser.
        </Text>

        <View style={styles.list}>
          {LENT_RESOURCES.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() => {
                void WebBrowser.openBrowserAsync(item.pdf);
              }}
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderRadius: colors.radius,
                  borderColor: colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: colors.primary + "18" },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={colors.primary}
                />
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={[styles.title, { color: colors.foreground }]}>
                  {item.title}
                </Text>
                <Text
                  style={[styles.desc, { color: colors.mutedForeground }]}
                >
                  {item.description}
                </Text>
                <View style={styles.pdfRow}>
                  <Ionicons
                    name="document-text-outline"
                    size={13}
                    color={colors.primary}
                  />
                  <Text style={[styles.pdfLabel, { color: colors.primary }]}>
                    Open PDF
                  </Text>
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.mutedForeground}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingBottom: 10,
    borderBottomWidth: 1,
    gap: 4,
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  intro: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginBottom: 16,
    lineHeight: 18,
  },
  list: { gap: 12 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  title: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  desc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
  },
  pdfRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  pdfLabel: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
});
