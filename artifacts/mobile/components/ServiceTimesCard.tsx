import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";

interface ServiceTime {
  name: string;
  time: string;
  language?: string;
}

const SERVICE_TIMES: ServiceTime[] = [
  { name: "Sunday School", time: "9:00 AM", language: "Every Sunday" },
  { name: "Holy Qurbana (Communion)", time: "10:15 AM", language: "Alternates Malayalam / English" },
  { name: "Intercessory Prayer (Online)", time: "Wed 7:00 – 8:00 PM", language: "Every Wednesday" },
  { name: "Fasting Prayer (Online)", time: "Fri 10:30 – 11:30 AM", language: "Every Friday" },
];

export function ServiceTimesCard() {
  const colors = useColors();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderRadius: colors.radius,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.header}>
        <Ionicons name="time" size={20} color={colors.accent} />
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Service Times
        </Text>
      </View>

      {SERVICE_TIMES.map((service, index) => (
        <View key={index}>
          {index > 0 && (
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
          )}
          <View style={styles.serviceRow}>
            <View
              style={[styles.dot, { backgroundColor: colors.primary }]}
            />
            <View style={styles.serviceInfo}>
              <Text style={[styles.serviceName, { color: colors.foreground }]}>
                {service.name}
              </Text>
              {service.language && (
                <Text
                  style={[styles.language, { color: colors.mutedForeground }]}
                >
                  {service.language}
                </Text>
              )}
            </View>
            <Text style={[styles.serviceTime, { color: colors.primary }]}>
              {service.time}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    padding: 16,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  serviceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  language: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
  serviceTime: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
});
