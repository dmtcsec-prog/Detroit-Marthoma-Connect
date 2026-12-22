import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useColors } from "@/hooks/useColors";


const CONTACT_INFO = [
  {
    icon: "globe-outline" as const,
    label: "Website",
    value: "detroitmarthoma.org",
    url: "https://detroitmarthoma.org/home/",
    external: false,
  },
  {
    icon: "mail-outline" as const,
    label: "Vicar",
    value: "vicar@detroitmarthoma.org",
    url: "mailto:vicar@detroitmarthoma.org",
    external: true,
    copyValue: "vicar@detroitmarthoma.org",
  },
  {
    icon: "mail-outline" as const,
    label: "Vice President",
    value: "vp@detroitmarthoma.org",
    url: "mailto:vp@detroitmarthoma.org",
    external: true,
    copyValue: "vp@detroitmarthoma.org",
  },
  {
    icon: "mail-outline" as const,
    label: "Secretary",
    value: "sec@detroitmarthoma.org",
    url: "mailto:sec@detroitmarthoma.org",
    external: true,
    copyValue: "sec@detroitmarthoma.org",
  },
  {
    icon: "mail-outline" as const,
    label: "Trustees",
    value: "trustees@detroitmarthoma.org",
    url: "mailto:trustees@detroitmarthoma.org",
    external: true,
    copyValue: "trustees@detroitmarthoma.org",
  },
  {
    icon: "logo-facebook" as const,
    label: "Facebook",
    value: "Detroit Mar Thoma Church",
    url: "https://www.facebook.com/detroit.mar.thoma/",
    external: false,
  },
  {
    icon: "logo-youtube" as const,
    label: "YouTube",
    value: "DetroitMarthoma",
    url: "https://youtube.com/@detroitmarthomachurch?feature=shared",
    external: false,
  },
];

type QuickLinkRoute = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  route: "/(tabs)/devotionals" | "/(tabs)/events" | "/(tabs)/resources" | "/memory-verses";
  webviewUrl?: undefined;
};

type QuickLinkWebview = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  webviewUrl: string;
  route?: undefined;
};

const QUICK_LINKS: Array<QuickLinkRoute | QuickLinkWebview> = [
  {
    icon: "book-outline",
    label: "Devotionals",
    route: "/(tabs)/devotionals",
  },
  {
    icon: "bookmark-outline",
    label: "Memory Verses",
    route: "/memory-verses",
  },
  {
    icon: "folder-open-outline",
    label: "Resources",
    route: "/(tabs)/resources",
  },
  {
    icon: "megaphone-outline",
    label: "Announcements",
    webviewUrl: "https://detroitmarthoma.org/home/#e-n-accordion-item-1806",
  },
];

export default function ConnectScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { scrollTo } = useLocalSearchParams<{ scrollTo?: string }>();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const scrollViewRef = useRef<ScrollView>(null);
  const findUsSectionY = useRef<number | null>(null);
  const hasScrolledRef = useRef(false);
  const [findUsLayoutReady, setFindUsLayoutReady] = useState(false);

  useEffect(() => {
    if (scrollTo !== "findUs" || hasScrolledRef.current) return;
    if (!findUsLayoutReady || findUsSectionY.current === null) return;

    hasScrolledRef.current = true;
    const y = findUsSectionY.current;
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y, animated: true });
    }, 100);
    router.replace("/(tabs)/connect");
  }, [scrollTo, findUsLayoutReady]);

  async function handleCopy(value: string, key: string) {
    await Clipboard.setStringAsync(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  return (
    <ScrollView
      ref={scrollViewRef}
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
      {/* About Banner */}
      <View
        style={[
          styles.aboutBanner,
          { borderRadius: colors.radius, overflow: "hidden" },
        ]}
      >
        <LinearGradient
          colors={["#8B1A1A", "#5A0E0E"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.bannerLogoRow}>
          <Image
            source={require("@/assets/images/church-logo.png")}
            style={styles.bannerLogo}
            resizeMode="contain"
            tintColor="rgba(255,255,255,0.9)"
          />
          <Text style={styles.bannerTitle} numberOfLines={2}>{"Detroit\nMar Thoma Church"}</Text>
        </View>
        <Text style={styles.bannerText}>
          Part of the Mar Thoma Syrian Church of Malabar — a vibrant community
          of faith in the Detroit metropolitan area, dedicated to worship,
          fellowship, and service in Christ's name.
        </Text>
      </View>

      {/* Quick Links */}
      <View style={styles.quickGrid}>
        {QUICK_LINKS.map((link) => (
          <TouchableOpacity
            key={link.label}
            onPress={() => {
              if ("webviewUrl" in link) {
                router.push({ pathname: "/webview", params: { url: link.webviewUrl, title: link.label } });
              } else {
                router.push(link.route);
              }
            }}
            activeOpacity={0.8}
            style={[
              styles.quickCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                borderRadius: colors.radius,
              },
            ]}
          >
            <Ionicons name={link.icon} size={22} color={colors.primary} />
            <Text style={[styles.quickLabel, { color: colors.foreground }]}>
              {link.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Organizations */}
      <View>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          Ministries & Organizations
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/organizations")}
          activeOpacity={0.8}
          style={[
            styles.orgCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <View
            style={[
              styles.orgIconBox,
              { backgroundColor: colors.primary + "18" },
            ]}
          >
            <Ionicons name="people-outline" size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.orgName, { color: colors.foreground }]}>
              Organizations
            </Text>
            <Text style={[styles.orgDesc, { color: colors.mutedForeground }]}>
              Choir, Sunday School, Youth Group, and more — 7 active ministries
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.mutedForeground}
          />
        </TouchableOpacity>
      </View>

      {/* Location */}
      <View
        onLayout={(e) => {
          findUsSectionY.current = e.nativeEvent.layout.y;
          if (!findUsLayoutReady) setFindUsLayoutReady(true);
        }}
      >
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          Find Us
        </Text>
        <View
          style={[
            styles.locationCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.locationRow}>
            <Ionicons name="location" size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text
                style={[styles.locationLabel, { color: colors.mutedForeground }]}
              >
                Address
              </Text>
              <Text style={[styles.locationValue, { color: colors.foreground }]}>
                24518 Lahser Rd{"\n"}Southfield, MI 48033
              </Text>
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.locationRow}>
            <Ionicons name="time" size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text
                style={[styles.locationLabel, { color: colors.mutedForeground }]}
              >
                Sunday Service
              </Text>
              <Text style={[styles.locationValue, { color: colors.foreground }]}>
                9:00 AM — Sunday School{"\n"}10:15 AM — Holy Qurbana
              </Text>
            </View>
          </View>
          <View style={styles.directionsBtnRow}>
            {Platform.OS === "ios" && (
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(
                    "https://maps.apple.com/place?address=24518%20Lahser%20Rd,%20Southfield,%20MI%20%2048033,%20United%20States&coordinate=42.468832,-83.259745&name=Detroit%20Mar%20Thoma%20Church&place-id=IADD7D8ED6651A307&map=explore"
                  )
                }
                activeOpacity={0.8}
                style={[
                  styles.directionsBtn,
                  styles.directionsBtnFlex,
                  {
                    backgroundColor: colors.card,
                    borderRadius: colors.radius - 4,
                    borderWidth: 1,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons name="navigate" size={16} color={colors.primary} />
                <Text
                  style={[styles.directionsBtnText, { color: colors.foreground }]}
                >
                  Apple Maps
                </Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  "https://maps.google.com/?q=24518+Lahser+Rd,+Southfield,+MI+48033"
                )
              }
              activeOpacity={0.8}
              style={[
                styles.directionsBtn,
                styles.directionsBtnFlex,
                {
                  backgroundColor: colors.primary,
                  borderRadius: colors.radius - 4,
                },
              ]}
            >
              <Ionicons name="navigate-outline" size={16} color={colors.primaryForeground} />
              <Text
                style={[styles.directionsBtnText, { color: colors.primaryForeground }]}
              >
                Google Maps
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Contact & Social */}
      <View>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          Stay Connected
        </Text>
        <View
          style={[
            styles.contactCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          {CONTACT_INFO.map((item, index) => (
            <View key={item.icon}>
              {index > 0 && (
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              )}
              <View style={styles.contactRow}>
                <TouchableOpacity
                  onPress={() =>
                    item.external
                      ? Linking.openURL(item.url)
                      : router.push({ pathname: "/webview", params: { url: item.url, title: item.label } })
                  }
                  activeOpacity={0.7}
                  style={styles.contactRowInner}
                >
                  <View
                    style={[
                      styles.contactIconBox,
                      { backgroundColor: colors.primary + "18" },
                    ]}
                  >
                    <Ionicons name={item.icon} size={18} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[styles.contactLabel, { color: colors.mutedForeground }]}
                    >
                      {item.label}
                    </Text>
                    <Text
                      style={[styles.contactValue, { color: colors.foreground }]}
                    >
                      {item.value}
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={16}
                    color={colors.mutedForeground}
                  />
                </TouchableOpacity>

                {"copyValue" in item && item.copyValue && (
                  <TouchableOpacity
                    onPress={() => handleCopy(item.copyValue as string, item.label)}
                    activeOpacity={0.7}
                    style={[
                      styles.copyBtn,
                      {
                        backgroundColor:
                          copiedKey === item.label
                            ? colors.primary + "20"
                            : colors.secondary,
                        borderColor:
                          copiedKey === item.label
                            ? colors.primary
                            : colors.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name={copiedKey === item.label ? "checkmark" : "copy-outline"}
                      size={15}
                      color={
                        copiedKey === item.label
                          ? colors.primary
                          : colors.mutedForeground
                      }
                    />
                    <Text
                      style={[
                        styles.copyBtnText,
                        {
                          color:
                            copiedKey === item.label
                              ? colors.primary
                              : colors.mutedForeground,
                        },
                      ]}
                    >
                      {copiedKey === item.label ? "Copied!" : "Copy"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 24 },
  aboutBanner: {
    padding: 20,
    gap: 8,
  },
  bannerLogoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  bannerLogo: {
    width: 56,
    height: 56,
    marginRight: 12,
    flexShrink: 0,
  },
  bannerTitle: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    lineHeight: 26,
    flex: 1,
  },
  bannerText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.85)",
    lineHeight: 20,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  quickCard: {
    width: "47%",
    padding: 16,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  quickLabel: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    marginBottom: 12,
  },
  orgCard: {
    flexDirection: "row",
    gap: 14,
    padding: 16,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  orgIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  orgName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  orgDesc: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
  },
  locationCard: {
    padding: 16,
    borderWidth: 1,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  locationLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
  },
  locationValue: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    lineHeight: 20,
  },
  divider: { height: 1 },
  directionsBtnRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  directionsBtnFlex: {
    flex: 1,
  },
  directionsBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    gap: 6,
  },
  directionsBtnText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  contactCard: {
    padding: 4,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 12,
  },
  contactRowInner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    paddingRight: 8,
  },
  contactIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  contactLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  copyBtnText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
});
