import React, { useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { useColors } from "@/hooks/useColors";
import { DailyVerseCard } from "@/components/DailyVerseCard";
import { ServiceTimesCard } from "@/components/ServiceTimesCard";
import { EventCard } from "@/components/EventCard";
import { SectionHeader } from "@/components/SectionHeader";

const UPCOMING_EVENTS = [
  {
    id: "1",
    title: "Holy Qurbana — Malayalam",
    date: "Apr 19",
    time: "10:15 AM",
    location: "Main Sanctuary",
    type: "service" as const,
    description: "This Sunday's service in Malayalam. Services alternate Malayalam / English each week.",
  },
  {
    id: "2",
    title: "Intercessory Prayer (Online)",
    date: "Apr 22",
    time: "7:00 – 8:00 PM",
    location: "Online",
    type: "meeting" as const,
    description: "Weekly Wednesday intercessory prayer meeting held online",
    link: "https://us02web.zoom.us/j/81166791004?pwd=NU40ZGZmL2hSa29BSEhKMGZ4MTRqQT09",
  },
  {
    id: "3",
    title: "Fasting Prayer (Online)",
    date: "Apr 24",
    time: "10:30 – 11:30 AM",
    location: "Online",
    type: "service" as const,
    description: "Weekly Friday fasting prayer held online",
    link: "https://us02web.zoom.us/j/81166791004?pwd=NU40ZGZmL2hSa29BSEhKMGZ4MTRqQT09",
  },
];

export default function HomeScreen() {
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
        style={[styles.hero, { paddingTop: topPad + 16 }]}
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
          <Image
            source={require("@/assets/images/church-logo.png")}
            style={styles.heroLogo}
            resizeMode="contain"
            tintColor="#FFFFFF"
          />
          <Text style={styles.heroTitle}>Detroit Mar Thoma Church</Text>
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
              onPress={() => router.push("/(tabs)/gallery")}
              activeOpacity={0.8}
            >
              <Ionicons name="images-outline" size={18} color="#fff" />
              <Text style={styles.quickBtnText}>Gallery</Text>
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
        {UPCOMING_EVENTS.map((event) => (
          <EventCard
            key={event.id}
            title={event.title}
            date={event.date}
            time={event.time}
            location={event.location}
            type={event.type}
            description={event.description}
            link={(event as any).link}
          />
        ))}
      </View>

      {/* Address Banner */}
      <View style={[styles.section, { paddingHorizontal: 20 }]}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push("/(tabs)/connect")}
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
    height: 320,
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
  heroLogo: {
    width: 72,
    height: 72,
    marginBottom: 10,
  },
  heroTitle: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    lineHeight: 32,
    marginBottom: 6,
  },
  heroTagline: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.8)",
    marginBottom: 20,
  },
  quickActions: {
    flexDirection: "row",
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
