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
import { useColors } from "@/hooks/useColors";
import { EventCard } from "@/components/EventCard";

const ALL_EVENTS = [
  {
    id: "1",
    title: "Holy Qurbana Service",
    date: "Apr 20",
    time: "9:00 AM",
    location: "Main Sanctuary",
    type: "service" as const,
    description: "Weekly Sunday Holy Qurbana Service in Malayalam and English",
    category: "Sunday",
  },
  {
    id: "2",
    title: "Sunday School",
    date: "Apr 20",
    time: "10:30 AM",
    location: "Education Building",
    type: "meeting" as const,
    description: "Classes for all ages from kindergarten through high school",
    category: "Sunday",
  },
  {
    id: "3",
    title: "Bible Study",
    date: "Apr 23",
    time: "7:00 PM",
    location: "Fellowship Hall",
    type: "meeting" as const,
    description: "Wednesday evening Bible study and discussion",
    category: "Weekly",
  },
  {
    id: "4",
    title: "Prayer Meeting",
    date: "Apr 25",
    time: "7:00 PM",
    location: "Main Sanctuary",
    type: "service" as const,
    description: "Friday evening prayer in Malayalam",
    category: "Weekly",
  },
  {
    id: "5",
    title: "VBS Planning Meeting",
    date: "Apr 26",
    time: "6:00 PM",
    location: "Church Office",
    type: "meeting" as const,
    description: "Vacation Bible School planning committee meeting",
    category: "Special",
  },
  {
    id: "6",
    title: "Youth Fellowship",
    date: "Apr 27",
    time: "5:00 PM",
    location: "Youth Room",
    type: "event" as const,
    description: "MMVS Youth group gathering and activities",
    category: "Special",
  },
  {
    id: "7",
    title: "Holy Qurbana Service",
    date: "Apr 27",
    time: "9:00 AM",
    location: "Main Sanctuary",
    type: "service" as const,
    description: "Weekly Sunday Holy Qurbana Service",
    category: "Sunday",
  },
  {
    id: "8",
    title: "Women's Fellowship",
    date: "May 3",
    time: "10:00 AM",
    location: "Fellowship Hall",
    type: "event" as const,
    description: "Martha Mariam Samajam monthly meeting and prayer",
    category: "Special",
  },
];

const FILTERS = ["All", "Sunday", "Weekly", "Special"];

export default function EventsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? ALL_EVENTS
      : ALL_EVENTS.filter((e) => e.category === activeFilter);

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
        Events & Services
      </Text>
      <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
        Join us in worship and fellowship
      </Text>

      {/* Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        style={{ marginBottom: 16 }}
      >
        {FILTERS.map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => setActiveFilter(filter)}
            activeOpacity={0.8}
            style={[
              styles.filterPill,
              {
                backgroundColor:
                  activeFilter === filter ? colors.primary : colors.secondary,
                borderColor:
                  activeFilter === filter ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    activeFilter === filter
                      ? colors.primaryForeground
                      : colors.foreground,
                },
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Events List */}
      {filtered.map((event) => (
        <EventCard
          key={event.id}
          title={event.title}
          date={event.date}
          time={event.time}
          location={event.location}
          type={event.type}
          description={event.description}
        />
      ))}

      {filtered.length === 0 && (
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
            No events in this category
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { gap: 0 },
  pageTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    paddingHorizontal: 20,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filters: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  empty: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
});
