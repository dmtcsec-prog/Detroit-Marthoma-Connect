import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/useColors";
import { getApiUrl } from "@/lib/api";

const SOURCE_URL = "https://detroitmarthoma.org/home/sunday-school/memory-verses/";

interface VerseRow {
  date: string;
  theme: string;
  under9: string;
  nineAndAbove: string;
}

interface VerseGroup {
  month: string;
  rows: VerseRow[];
}

export default function MemoryVersesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const [groups, setGroups] = useState<VerseGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVerses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${getApiUrl()}/memory-verses`);
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? `HTTP ${res.status}`);
      }
      const data = (await res.json()) as { groups: VerseGroup[] };
      setGroups(data.groups);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load memory verses"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchVerses();
  }, [fetchVerses]);

  const openWebsite = () => {
    router.push({
      pathname: "/webview",
      params: { url: SOURCE_URL, title: "Memory Verses" },
    });
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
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
          Memory Verses
        </Text>
        <TouchableOpacity
          onPress={openWebsite}
          style={styles.headerBtn}
          activeOpacity={0.7}
        >
          <Ionicons name="globe-outline" size={20} color={colors.mutedForeground} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
            Loading verses…
          </Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Ionicons
            name="cloud-offline-outline"
            size={48}
            color={colors.mutedForeground}
          />
          <Text style={[styles.errorTitle, { color: colors.foreground }]}>
            Unable to load verses
          </Text>
          <Text style={[styles.errorBody, { color: colors.mutedForeground }]}>
            {error}
          </Text>
          <TouchableOpacity
            onPress={() => void fetchVerses()}
            activeOpacity={0.8}
            style={[
              styles.retryBtn,
              { backgroundColor: colors.primary, borderRadius: colors.radius },
            ]}
          >
            <Text style={[styles.retryBtnText, { color: colors.primaryForeground }]}>
              Try Again
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={openWebsite}
            activeOpacity={0.7}
            style={styles.openWebBtn}
          >
            <Text style={[styles.openWebBtnText, { color: colors.primary }]}>
              Open on Website
            </Text>
          </TouchableOpacity>
        </View>
      ) : groups.length === 0 ? (
        <View style={styles.centered}>
          <Ionicons
            name="bookmark-outline"
            size={48}
            color={colors.mutedForeground}
          />
          <Text style={[styles.errorTitle, { color: colors.foreground }]}>
            No verses found
          </Text>
          <Text style={[styles.errorBody, { color: colors.mutedForeground }]}>
            The memory verses page may have changed format.
          </Text>
          <TouchableOpacity
            onPress={openWebsite}
            activeOpacity={0.8}
            style={[
              styles.retryBtn,
              { backgroundColor: colors.primary, borderRadius: colors.radius },
            ]}
          >
            <Text style={[styles.retryBtnText, { color: colors.primaryForeground }]}>
              Open on Website
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 32,
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
            Sunday School memory verses from Detroit Mar Thoma Church
          </Text>

          {groups.map((group, gi) => (
            <View key={`${group.month}-${gi}`} style={styles.group}>
              {/* Month heading */}
              <View
                style={[
                  styles.monthHeader,
                  { backgroundColor: colors.primary + "18" },
                ]}
              >
                <Ionicons
                  name="bookmark"
                  size={14}
                  color={colors.primary}
                  style={{ marginTop: 1 }}
                />
                <Text style={[styles.monthText, { color: colors.primary }]}>
                  {group.month}
                </Text>
              </View>

              {/* Column labels */}
              <View
                style={[
                  styles.colRow,
                  {
                    backgroundColor: colors.secondary,
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                  },
                ]}
              >
                <Text
                  style={[styles.colLabel, { color: colors.mutedForeground, flex: 1 }]}
                >
                  Date
                </Text>
                <Text
                  style={[styles.colLabel, { color: colors.mutedForeground, flex: 2 }]}
                >
                  Theme
                </Text>
                <Text
                  style={[styles.colLabel, { color: colors.mutedForeground, flex: 2 }]}
                >
                  8 & Below
                </Text>
                <Text
                  style={[styles.colLabel, { color: colors.mutedForeground, flex: 2 }]}
                >
                  9 & Above
                </Text>
              </View>

              {/* Verse rows */}
              <View
                style={[
                  styles.verseCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderRadius: colors.radius,
                  },
                ]}
              >
                {group.rows.map((row, ri) => (
                  <View key={ri}>
                    {ri > 0 && (
                      <View
                        style={[styles.divider, { backgroundColor: colors.border }]}
                      />
                    )}
                    <View style={styles.verseRow}>
                      <Text
                        style={[
                          styles.dateText,
                          { color: colors.accent, flex: 1 },
                        ]}
                      >
                        {row.date}
                      </Text>
                      <Text
                        style={[
                          styles.themeText,
                          { color: colors.foreground, flex: 2 },
                        ]}
                      >
                        {row.theme}
                      </Text>
                      <Text
                        style={[
                          styles.refText,
                          { color: colors.mutedForeground, flex: 2 },
                        ]}
                      >
                        {row.under9}
                      </Text>
                      <Text
                        style={[
                          styles.refText,
                          { color: colors.mutedForeground, flex: 2 },
                        ]}
                      >
                        {row.nineAndAbove}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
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
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    marginTop: 8,
  },
  errorTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
    marginTop: 8,
  },
  errorBody: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 20,
  },
  retryBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 4,
  },
  retryBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  openWebBtn: {
    paddingVertical: 8,
  },
  openWebBtnText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    textDecorationLine: "underline",
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 20,
  },
  pageSubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
    marginBottom: 4,
  },
  group: {
    gap: 0,
  },
  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  monthText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.3,
  },
  colRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  colLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  verseCard: {
    borderWidth: 1,
    borderTopWidth: 0,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    overflow: "hidden",
  },
  verseRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: "flex-start",
    gap: 4,
  },
  dateText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  themeText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    lineHeight: 17,
  },
  refText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
    fontStyle: "italic",
  },
  divider: {
    height: 1,
    marginHorizontal: 12,
  },
});
