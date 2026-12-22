import React, { useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import * as Linking from "expo-linking";

import { useColors } from "@/hooks/useColors";
import { DailyVerseCard } from "@/components/DailyVerseCard";
import { ServiceTimesCard } from "@/components/ServiceTimesCard";
import { EventCard } from "@/components/EventCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useEvents } from "@/hooks/useEvents";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { events, loading: eventsLoading } = useEvents();
  const upcomingEvents = events.slice(0, 3);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingBottom:
            Platform.OS === "web"
              ? 34 + 84
              : insets.bottom + 84,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Header */}
      <View
        style={styles.hero}
      >
        <LinearGradient
          colors={["#8B1A1A", "#5A0E0E"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <Image
          source={require("@/assets/images/exterior.jpeg")}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <View style={styles.heroLogoRow}>
            <Image
              source={require("@/assets/images/church-logo.png")}
              style={styles.heroLogo}
              resizeMode="contain"
              tintColor="#FFFFFF"
            />
            <Text style={styles.heroTitle} numberOfLines={2}>{"Detroit\nMar Thoma Church"}</Text>
          </View>
          <Text style={styles.heroTagline}>
            A Community of Faith, Hope & Love
          </Text>

          <View style={styles.quickActions}>
            <TouchableOpacity
              style={[styles.quickBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
              onPress={() => router.push("/(tabs)/events")}
              activeOpacity={0.8}
            >
              <Ionicons name="calendar-outline" size={18} color="#fff" />
              <Text style={styles.quickBtnText}>Events</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.quickBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
              onPress={() => router.push("/(tabs)/resources")}
              activeOpacity={0.8}
            >
              <Ionicons name="heart-outline" size={18} color="#fff" />
              <Text style={styles.quickBtnText}>Give</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.quickBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
              onPress={() => void Linking.openURL("https://youtube.com/@detroitmarthomachurch?feature=shared")}
              activeOpacity={0.8}
            >
              <Ionicons name="play-circle-outline" size={18} color="#fff" />
              <Text style={styles.quickBtnText}>Live</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.quickBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
              onPress={() => void Linking.openURL("https://us02web.zoom.us/j/81166791004?pwd=NU40ZGZmL2hSa29BSEhKMGZ4MTRqQT09")}
              activeOpacity={0.8}
            >
              <Ionicons name="videocam-outline" size={18} color="#fff" />
              <Text style={styles.quickBtnText}>Zoom</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Daily Verse */}
      <View style={styles.section}>
        <DailyVerseCard />
      </View>

      {/* Service Times */}
      <View style={styles.section}>
        <SectionHeader title="Service Times" />
        <ServiceTimesCard />
      </View>

      {/* Upcoming Events */}
      <View style={styles.section}>
        <SectionHeader
          title="Upcoming Events"
          onSeeAll={() => router.push("/(tabs)/events")}
        />
        {eventsLoading && (
          <View style={{ alignItems: "center", paddingVertical: 20 }}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        )}
        {!eventsLoading && upcomingEvents.map((event) => (
          <EventCard
            key={event.id}
            title={event.title}
            date={event.date}
            time={event.time}
            location={event.location}
            type={event.type}
            description={event.description}
            link={event.link}
            allDay={event.allDay}
            start={event.start}
            end={event.end}
          />
        ))}
      </View>

      {/* Address Banner */}
      <View style={[styles.section, { paddingHorizontal: 20 }]}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push({ pathname: "/(tabs)/connect", params: { scrollTo: "findUs" } })}
          style={[
            styles.addressBanner,
            {
              backgroundColor: colors.secondary,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <Ionicons name="location" size={22} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text
              style={[styles.addressTitle, { color: colors.foreground }]}
            >
              Find Us
            </Text>
            <Text
              style={[styles.addressText, { color: colors.mutedForeground }]}
            >
              Detroit Metropolitan Area, Michigan
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.mutedForeground}
          />
        </TouchableOpacity>
      </View>

      {/* Announcements Banner */}
      <View style={[styles.section, { paddingHorizontal: 20 }]}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            router.push({
              pathname: "/webview",
              params: {
                url: "https://detroitmarthoma.org/home/#e-n-accordion-item-1806",
                title: "Announcements",
              },
            })
          }
          style={[
            styles.addressBanner,
            {
              backgroundColor: colors.secondary,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <Ionicons name="megaphone" size={22} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text
              style={[styles.addressTitle, { color: colors.foreground }]}
            >
              Announcements
            </Text>
            <Text
              style={[styles.addressText, { color: colors.mutedForeground }]}
            >
              Read the latest weekly announcements
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.mutedForeground}
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    gap: 0,
  },
  hero: {
    height: 240,
    overflow: "hidden",
    position: "relative",
    marginBottom: 24,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.35,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(90, 14, 14, 0.5)",
  },
  heroContent: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 20,
    paddingBottom: 24,
  },
  heroLogoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  heroLogo: {
    width: 64,
    height: 64,
    marginRight: 12,
    flexShrink: 0,
  },
  heroTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    lineHeight: 28,
    flex: 1,
  },
  heroTagline: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.8)",
    marginBottom: 20,
  },
  quickActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  quickBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  quickBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "#FFFFFF",
  },
  section: {
    marginBottom: 24,
  },
  addressBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    gap: 12,
  },
  addressTitle: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  addressText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
});
