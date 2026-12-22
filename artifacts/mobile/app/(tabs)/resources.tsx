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
import * as WebBrowser from "expo-web-browser";
import { useColors } from "@/hooks/useColors";
import { getApiUrl } from "@/lib/api";

const ZEFFY_URL = "https://www.zeffy.com/en-US/donation-form/ff906594-fb85-4b18-8bcd-9c173483ea6b";
const YF_VENMO_APP_URL = "venmo://paycharge?txn=pay&recipients=DetroitMarThomaYF";
const YF_VENMO_WEB_URL = "https://account.venmo.com/u/DetroitMarThomaYF";
const LIVESTREAM_URL = "https://youtube.com/@detroitmarthomachurch?feature=shared";
const DMTC_ZOOM_URL = "https://us02web.zoom.us/j/81166791004?pwd=NU40ZGZmL2hSa29BSEhKMGZ4MTRqQT09";
const ATHMEEYA_PDF_URL = `${getApiUrl()}/static/athmeeya-geethangal.pdf`;
const QURBANA_MAL_PDF_URL = `${getApiUrl()}/static/holy-qurbana-malayalam.pdf`;
const CHRISTIAN_HYMNS_PDF_URL = `${getApiUrl()}/static/christian-hymns.pdf`;

const LITURGICAL_RESOURCES = [
  {
    id: "lenten",
    title: "Lent Liturgy",
    icon: "book-outline" as const,
    url: "",
    route: "/lent-liturgy" as const,
  },
  {
    id: "qurbana-eng",
    title: "Holy Qurbana – English",
    icon: "book-outline" as const,
    url: "https://detroitmarthoma.org/home/holy-qurbana-english/",
  },
  {
    id: "qurbana-mal",
    title: "Holy Qurbana – Malayalam",
    icon: "book-outline" as const,
    url: QURBANA_MAL_PDF_URL,
    isPdf: true,
  },
  {
    id: "qurbana-side-by-side",
    title: "Holy Qurbana – English & Malayalam (53 pages)",
    icon: "book-outline" as const,
    url: `${getApiUrl()}/static/qurbana-side-by-side.pdf`,
    isPdf: true,
  },
  {
    id: "service-mal-eng",
    title: "Malayalam–English Side-by-Side Service",
    icon: "book-outline" as const,
    url: `${getApiUrl()}/static/malayalam-english-service.pdf`,
    isPdf: true,
  },
  {
    id: "divine-worship",
    title: "Divine Worship – English",
    icon: "musical-notes-outline" as const,
    url: "https://detroitmarthoma.org/home/resources/divine-worship-english/",
  },
  {
    id: "athmeeya",
    title: "Athmeeya Geethangal",
    icon: "musical-notes-outline" as const,
    url: ATHMEEYA_PDF_URL,
    isPdf: true,
  },
  {
    id: "hymns",
    title: "Christian Hymns (37th Ed.)",
    icon: "musical-notes-outline" as const,
    url: CHRISTIAN_HYMNS_PDF_URL,
    isPdf: true,
  },
  {
    id: "lectionary",
    title: "Lectionary",
    icon: "calendar-outline" as const,
    url: "https://detroitmarthoma.org/home/lectionary/",
  },
];

const FORMS = [
  {
    id: "directory",
    title: "Parish Directory",
    icon: "people-outline" as const,
    url: "https://detroitmarthoma.org/home/parish-directory/",
  },
];

function ResourceRow({
  title,
  icon,
  url,
  isPdf,
  route,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  url: string;
  isPdf?: boolean;
  route?: "/lent-liturgy";
}) {
  const colors = useColors();
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => {
        if (route) {
          router.push(route);
          return;
        }
        if (isPdf) {
          void WebBrowser.openBrowserAsync(url, {
            toolbarColor: colors.background,
            controlsColor: colors.primary,
            dismissButtonStyle: "close",
          });
          return;
        }
        router.push({
          pathname: "/webview",
          params: { url, title },
        });
      }}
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

      {/* Youth Fellowship Venmo */}
      <TouchableOpacity
        onPress={async () => {
          // Try the Venmo app first; fall back to the website if the app
          // isn't installed or the deep link fails for any reason.
          try {
            await Linking.openURL(YF_VENMO_APP_URL);
          } catch {
            try {
              await Linking.openURL(YF_VENMO_WEB_URL);
            } catch {
              // ignore
            }
          }
        }}
        activeOpacity={0.85}
        style={[styles.venmoCard, { borderRadius: colors.radius }]}
      >
        <LinearGradient
          colors={["#3D95CE", "#1A6BA8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: colors.radius }]}
        />
        <Ionicons name="people" size={28} color="rgba(255,255,255,0.9)" />
        <View style={{ flex: 1 }}>
          <Text style={styles.donateTitle}>Youth Fellowship</Text>
          <Text style={styles.donateSubtitle}>
            Donate to @DetroitMarThomaYF on Venmo
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={20} color="#fff" />
      </TouchableOpacity>

      {/* Live Streamed Events */}
      <TouchableOpacity
        onPress={() => void Linking.openURL(LIVESTREAM_URL)}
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

      <TouchableOpacity
        testID="live-sermon-translation"
        accessibilityRole="link"
        onPress={() => router.push({
          pathname: "/webview",
          params: {
            title: "Live Sermon Translation",
            url: "https://detroitmarthoma.org/home/live-translation/",
          },
        })}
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
        <View style={[styles.liveBadge, { backgroundColor: colors.primary + "15" }]}>
          <Ionicons name="language" size={18} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.liveTitle, { color: colors.foreground }]}>
            Live Sermon Translation
          </Text>
          <Text style={[styles.liveSubtitle, { color: colors.mutedForeground }]}>
            Follow the Malayalam sermon in English
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={20} color={colors.mutedForeground} />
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
                isPdf={"isPdf" in item ? item.isPdf : false}
                route={"route" in item ? item.route : undefined}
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
  venmoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    gap: 14,
    shadowColor: "#1A6BA8",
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
