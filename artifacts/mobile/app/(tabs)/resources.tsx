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
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as Linking from "expo-linking";
import { useColors } from "@/hooks/useColors";

const ZEFFY_URL = "https://www.zeffy.com/en-US/donation-form/ff906594-fb85-4b18-8bcd-9c173483ea6b";
const LIVESTREAM_URL = "https://youtube.com/@detroitmarthomachurch?feature=shared";
const DMTC_ZOOM_URL = "https://us02web.zoom.us/j/81166791004?pwd=NU40ZGZmL2hSa29BSEhKMGZ4MTRqQT09";

const LITURGICAL_RESOURCES = [
  {
    id: "lenten",
    title: "Lenten Liturgy",
    icon: "book-outline" as const,
    url: "https://detroitmarthoma.org/main/lenten-liturgy/",
  },
  {
    id: "qurbana-eng",
    title: "Holy Qurbana – English",
    icon: "book-outline" as const,
    url: "https://detroitmarthoma.org/main/holy-qurbana-english/",
  },
  {
    id: "qurbana-mal",
    title: "Holy Qurbana – Malayalam",
    icon: "book-outline" as const,
    url: "https://detroitmarthoma.org/main/holy-qurbana-malayalam/",
  },
  {
    id: "divine-worship",
    title: "Divine Worship – English",
    icon: "musical-notes-outline" as const,
    url: "https://detroitmarthoma.org/main/divine-worship-english/",
  },
  {
    id: "athmeeya",
    title: "Athmeeya Geethangal",
    icon: "musical-notes-outline" as const,
    url: "https://detroitmarthoma.org/main/athmeeya-geethangal/",
  },
  {
    id: "hymns",
    title: "Christian Hymns (37th Ed.)",
    icon: "musical-notes-outline" as const,
    url: "https://detroitmarthoma.org/main/christian-hymns/",
  },
  {
    id: "lectionary",
    title: "Lectionary",
    icon: "calendar-outline" as const,
    url: "https://detroitmarthoma.org/main/lectionary/",
  },
  {
    id: "besorah",
    title: "Besorah",
    icon: "book-outline" as const,
    url: "https://detroitmarthoma.org/main/resources/",
  },
];

const FORMS = [
  {
    id: "membership",
    title: "Membership Form",
    icon: "person-add-outline" as const,
    url: "https://detroitmarthoma.org/main/contact/",
  },
  {
    id: "directory",
    title: "Parish Directory",
    icon: "people-outline" as const,
    url: "https://detroitmarthoma.org/main/resources/parish-directory/",
  },
];

function ResourceRow({
  title,
  icon,
  url,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  url: string;
}) {
  const colors = useColors();
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/webview",
          params: { url, title },
        })
      }
      activeOpacity={0.7}
      style={[styles.resourceRow, { borderBottomColor: colors.border }]}
    >
      <View
        style={[
          styles.resourceIconBox,
          { backgroundColor: colors.primary + "15" },
        ]}
      >
        <Ionicons name={icon} size={17} color={colors.primary} />
      </View>
      <Text style={[styles.resourceTitle, { color: colors.foreground }]}>
        {title}
      </Text>
      <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />
    </TouchableOpacity>
  );
}

export default function ResourcesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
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
        Resources
      </Text>
      <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
        Giving, streaming, and liturgical resources
      </Text>

      {/* Online Donation — Zeffy */}
      <TouchableOpacity
        onPress={() => router.push({ pathname: "/webview", params: { url: ZEFFY_URL, title: "Online Donation" } })}
        activeOpacity={0.85}
        style={[styles.donateCard, { borderRadius: colors.radius }]}
      >
        <LinearGradient
          colors={["#C4941A", "#8B6010"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: colors.radius }]}
        />
        <Ionicons name="heart" size={28} color="rgba(255,255,255,0.9)" />
        <View style={{ flex: 1 }}>
          <Text style={styles.donateTitle}>Online Donation</Text>
          <Text style={styles.donateSubtitle}>
            Give securely through Zeffy — 100% of your gift goes to the church
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={20} color="#fff" />
      </TouchableOpacity>

      {/* Live Streamed Events */}
      <TouchableOpacity
        onPress={() => router.push({ pathname: "/webview", params: { url: LIVESTREAM_URL, title: "Live Streamed Events" } })}
        activeOpacity={0.85}
        style={[
          styles.liveCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderRadius: colors.radius,
          },
        ]}
      >
        <View style={[styles.liveBadge, { backgroundColor: "#ef4444" }]}>
          <Text style={styles.liveBadgeText}>LIVE</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.liveTitle, { color: colors.foreground }]}>
            Live Streamed Events
          </Text>
          <Text style={[styles.liveSubtitle, { color: colors.mutedForeground }]}>
            Watch Sunday services and special events on YouTube
          </Text>
        </View>
        <Ionicons name="logo-youtube" size={28} color="#ef4444" />
      </TouchableOpacity>

      {/* DMTC Meetings — Zoom */}
      <TouchableOpacity
        onPress={() => void Linking.openURL(DMTC_ZOOM_URL)}
        activeOpacity={0.85}
        style={[
          styles.liveCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderRadius: colors.radius,
          },
        ]}
      >
        <View style={[styles.liveBadge, { backgroundColor: "#2D8CFF" }]}>
          <Ionicons name="videocam" size={12} color="#fff" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.liveTitle, { color: colors.foreground }]}>
            DMTC Meetings
          </Text>
          <Text style={[styles.liveSubtitle, { color: colors.mutedForeground }]}>
            Join intercessory & online prayer meetings on Zoom
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={20} color={colors.mutedForeground} />
      </TouchableOpacity>

      {/* Liturgical Resources */}
      <View>
        <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
          Liturgical Resources
        </Text>
        <View
          style={[
            styles.resourceCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          {LITURGICAL_RESOURCES.map((item, index) => (
            <View key={item.id}>
              {index > 0 && (
                <View
                  style={[
                    styles.divider,
                    { backgroundColor: colors.border },
                  ]}
                />
              )}
              <ResourceRow
                title={item.title}
                icon={item.icon}
                url={item.url}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Forms */}
      <View>
        <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
          Forms & Directory
        </Text>
        <View
          style={[
            styles.resourceCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          {FORMS.map((item, index) => (
            <View key={item.id}>
              {index > 0 && (
                <View
                  style={[
                    styles.divider,
                    { backgroundColor: colors.border },
                  ]}
                />
              )}
              <ResourceRow
                title={item.title}
                icon={item.icon}
                url={item.url}
              />
            </View>
          ))}
        </View>
      </View>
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
  donateCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    gap: 14,
    shadowColor: "#C4941A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  donateTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    marginBottom: 3,
  },
  donateSubtitle: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.85)",
    lineHeight: 17,
  },
  liveCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  liveBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  liveBadgeText: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  liveTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 3,
  },
  liveSubtitle: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
  },
  sectionLabel: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    marginBottom: 10,
  },
  resourceCard: {
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    overflow: "hidden",
  },
  resourceRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 14,
    gap: 12,
  },
  resourceIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  resourceTitle: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  divider: {
    height: 1,
    marginLeft: 58,
  },
});
