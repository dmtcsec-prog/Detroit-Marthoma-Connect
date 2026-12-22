import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";
import { useColors } from "@/hooks/useColors";
import { addEventToCalendar } from "@/lib/calendar";

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location?: string;
  description?: string;
  type?: "service" | "event" | "meeting";
  link?: string;
  allDay?: boolean;
  start?: string;
  end?: string;
  onPress?: () => void;
}

const TYPE_ICONS = {
  service: "star",
  event: "calendar",
  meeting: "people",
} as const;

export function EventCard({
  title,
  date,
  time,
  location,
  description,
  type = "event",
  link,
  allDay,
  start,
  end,
  onPress,
}: EventCardProps) {
  const colors = useColors();
  const [savingToCalendar, setSavingToCalendar] = useState(false);

  const handleAddToCalendar = async () => {
    if (!start || !end) return;
    try {
      setSavingToCalendar(true);
      await addEventToCalendar({
        title,
        start,
        end,
        allDay,
        location,
        description,
        link,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      Alert.alert("Couldn't add to calendar", msg);
    } finally {
      setSavingToCalendar(false);
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderRadius: colors.radius,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={[styles.dateBox, { backgroundColor: colors.secondary }]}>
        <Text style={[styles.dateMonth, { color: colors.primary }]}>
          {date.split(" ")[0].toUpperCase()}
        </Text>
        <Text style={[styles.dateDay, { color: colors.foreground }]}>
          {date.split(" ")[1]}
        </Text>
      </View>

      <View style={styles.content}>
        <Text
          style={[styles.title, { color: colors.foreground }]}
          numberOfLines={2}
        >
          {title}
        </Text>

        <View style={styles.meta}>
          <Ionicons name="time-outline" size={13} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            {time}
          </Text>
        </View>

        {location && (
          <View style={styles.meta}>
            <Ionicons
              name="location-outline"
              size={13}
              color={colors.mutedForeground}
            />
            <Text
              style={[styles.metaText, { color: colors.mutedForeground }]}
              numberOfLines={1}
            >
              {location}
            </Text>
          </View>
        )}

        {description && (
          <Text
            style={[styles.description, { color: colors.mutedForeground }]}
            numberOfLines={2}
          >
            {description}
          </Text>
        )}

        <View style={styles.actionRow}>
          {link && (
            <TouchableOpacity
              onPress={() => WebBrowser.openBrowserAsync(link)}
              activeOpacity={0.8}
              style={[styles.joinBtn, { backgroundColor: colors.primary }]}
            >
              <Ionicons name="videocam-outline" size={13} color="#fff" />
              <Text style={styles.joinBtnText}>Join Online</Text>
            </TouchableOpacity>
          )}

          {start && end && Platform.OS !== "web" && (
            <TouchableOpacity
              onPress={handleAddToCalendar}
              activeOpacity={0.8}
              disabled={savingToCalendar}
              style={[
                styles.calendarBtn,
                { borderColor: colors.primary, opacity: savingToCalendar ? 0.6 : 1 },
              ]}
            >
              <Ionicons name="calendar-outline" size={13} color={colors.primary} />
              <Text style={[styles.calendarBtnText, { color: colors.primary }]}>
                Add to Calendar
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View
        style={[styles.typeIndicator, { backgroundColor: colors.primary + "20" }]}
      >
        <Ionicons
          name={TYPE_ICONS[type] as any}
          size={16}
          color={colors.primary}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderWidth: 1,
    marginHorizontal: 20,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    gap: 12,
  },
  dateBox: {
    width: 48,
    height: 56,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  dateMonth: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.5,
  },
  dateDay: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    lineHeight: 26,
  },
  content: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 20,
    marginBottom: 2,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  description: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  joinBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  joinBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
  calendarBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
  },
  calendarBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  typeIndicator: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
});
