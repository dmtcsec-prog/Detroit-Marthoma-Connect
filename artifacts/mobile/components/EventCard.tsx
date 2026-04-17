import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";
import { useColors } from "@/hooks/useColors";

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location?: string;
  description?: string;
  type?: "service" | "event" | "meeting";
  link?: string;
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
  onPress,
}: EventCardProps) {
  const colors = useColors();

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
  joinBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  joinBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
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
