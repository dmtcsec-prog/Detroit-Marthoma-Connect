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
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/useColors";

const ORGANIZATIONS = [
  {
    id: "1",
    name: "Choir",
    description:
      "Malayalam & English choirs that lead Sunday worship, Passion Week services, parish convention, and the Christmas carol service. Hold regular practices and an annual Choir Sunday.",
    icon: "musical-notes-outline" as const,
    url: "https://detroitmarthoma.org/home/choir/",
  },
  {
    id: "2",
    name: "Edavaka Mission",
    description:
      "Registered with the Mar Thoma Voluntary Evangelists' Association (Thiruvalla). Leads intercessory prayer, Bible study, house visits, the Good Samaritan Mission, and church maintenance. Meets the third Saturday of each month.",
    icon: "globe-outline" as const,
    url: "https://detroitmarthoma.org/home/edavaka-mission/",
  },
  {
    id: "3",
    name: "Senior Fellowship",
    description:
      "Diocese-approved organization for seniors. Hosts monthly meetings, visits home-bound members, sponsors fellowship events, and organizes health and community programs.",
    icon: "heart-outline" as const,
    url: "https://detroitmarthoma.org/home/senior-fellowship/",
  },
  {
    id: "4",
    name: "Sevika Sanghom",
    description:
      "Women's fellowship rooted in prayer, service, and community outreach within the parish.",
    icon: "hand-left-outline" as const,
    url: "https://detroitmarthoma.org/home/sevika-sanghom/",
  },
  {
    id: "5",
    name: "Sunday School",
    description:
      "Children from Preschool through 12th grade with dedicated teachers. Weekly classes, VBS, Junior Camp, anniversary, Diocesan exams, and Christmas carol service.",
    icon: "school-outline" as const,
    url: "https://detroitmarthoma.org/home/sunday-school/",
  },
  {
    id: "6",
    name: "Yuvajana Sakhyam",
    description:
      "Mar Thoma Yuvajana Sakhyam (organized 1933) — young people's fellowship built on worship, study, witness, and service.",
    icon: "people-outline" as const,
    url: "https://detroitmarthoma.org/home/yuvajana-sakhyam/",
  },
  {
    id: "7",
    name: "Youth Group",
    description:
      "Youth fellowship (ages 13–35) for Bible studies, worship, small groups, community service, and fun activities.",
    icon: "flash-outline" as const,
    url: "https://detroitmarthoma.org/home/youth-group/",
  },
  {
    id: "8",
    name: "Young Families Fellowship",
    description:
      "Fellowship for young families in the parish, focused on building community, mutual support, and growing together in faith.",
    icon: "home-outline" as const,
    url: "https://detroitmarthoma.org/home/elementor-page-48014/",
  },
];

export default function OrganizationsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topPad = Platform.OS === "web" ? 0 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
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
          Organizations
        </Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom:
              Platform.OS === "web" ? 34 + 84 : insets.bottom + 32,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.orgList}>
          {ORGANIZATIONS.map((org) => (
            <View
              key={org.id}
              style={[
                styles.orgCard,
                {
                  backgroundColor: colors.card,
                  borderRadius: colors.radius,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={styles.orgTop}>
                <View
                  style={[
                    styles.orgIconBox,
                    { backgroundColor: colors.primary + "18" },
                  ]}
                >
                  <Ionicons name={org.icon} size={22} color={colors.primary} />
                </View>
                <Text style={[styles.orgName, { color: colors.foreground }]}>
                  {org.name}
                </Text>
              </View>
              <Text
                style={[styles.orgDesc, { color: colors.mutedForeground }]}
              >
                {org.description}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/webview",
                    params: { url: org.url, title: org.name },
                  })
                }
                activeOpacity={0.8}
                style={[
                  styles.viewBtn,
                  {
                    backgroundColor: colors.primary + "14",
                    borderRadius: colors.radius - 4,
                  },
                ]}
              >
                <Ionicons
                  name="globe-outline"
                  size={15}
                  color={colors.primary}
                />
                <Text style={[styles.viewBtnText, { color: colors.primary }]}>
                  View on website
                </Text>
                <Ionicons
                  name="chevron-forward"
                  size={15}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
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
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  orgList: { gap: 12 },
  orgCard: {
    padding: 16,
    borderWidth: 1,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  orgTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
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
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    flex: 1,
  },
  orgDesc: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
  },
  viewBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignSelf: "stretch",
  },
  viewBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    flex: 1,
  },
});
