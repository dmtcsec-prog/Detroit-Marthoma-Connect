import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  Dimensions,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");
const IMAGE_SIZE = (width - 48) / 2;

const GALLERY_ITEMS = [
  {
    id: "1",
    title: "Sunday Worship",
    category: "Worship",
    source: require("@/assets/images/gallery-1.png"),
  },
  {
    id: "2",
    title: "Choir Ministry",
    category: "Worship",
    source: require("@/assets/images/gallery-2.png"),
  },
  {
    id: "3",
    title: "Sunday School",
    category: "Children",
    source: require("@/assets/images/gallery-3.png"),
  },
  {
    id: "4",
    title: "Church Fellowship",
    category: "Community",
    source: require("@/assets/images/gallery-4.png"),
  },
  {
    id: "5",
    title: "The Altar",
    category: "Church",
    source: require("@/assets/images/gallery-5.png"),
  },
  {
    id: "6",
    title: "Youth Fellowship",
    category: "Youth",
    source: require("@/assets/images/gallery-6.png"),
  },
  {
    id: "7",
    title: "Our Church",
    category: "Church",
    source: require("@/assets/images/church-exterior.png"),
  },
  {
    id: "8",
    title: "Sanctuary",
    category: "Church",
    source: require("@/assets/images/church-interior.png"),
  },
];

const CATEGORIES = ["All", "Worship", "Children", "Youth", "Community", "Church"];

type GalleryItem = (typeof GALLERY_ITEMS)[number];

export default function GalleryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: topPad + 16,
            paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.pageTitle, { color: colors.foreground }]}>
          Gallery
        </Text>
        <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
          Moments from our church community
        </Text>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              activeOpacity={0.8}
              style={[
                styles.filterPill,
                {
                  backgroundColor:
                    activeCategory === cat ? colors.primary : colors.secondary,
                  borderColor:
                    activeCategory === cat ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color:
                      activeCategory === cat
                        ? colors.primaryForeground
                        : colors.foreground,
                  },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Grid */}
        <View style={styles.grid}>
          {filtered.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setSelectedItem(item)}
              activeOpacity={0.85}
              style={[
                styles.gridItem,
                {
                  width: IMAGE_SIZE,
                  height: IMAGE_SIZE,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <Image
                source={item.source}
                style={[
                  styles.gridImage,
                  { borderRadius: colors.radius },
                ]}
                resizeMode="cover"
              />
              <View
                style={[
                  styles.gridOverlay,
                  { borderRadius: colors.radius },
                ]}
              >
                <Text style={styles.gridTitle} numberOfLines={1}>
                  {item.title}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Lightbox Modal */}
      <Modal
        visible={selectedItem !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedItem(null)}
      >
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={styles.modalClose}
            onPress={() => setSelectedItem(null)}
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={24} color="#fff" />
          </TouchableOpacity>
          {selectedItem && (
            <View style={styles.modalContent}>
              <Image
                source={selectedItem.source}
                style={styles.modalImage}
                resizeMode="contain"
              />
              <Text style={styles.modalTitle}>{selectedItem.title}</Text>
              <Text style={styles.modalCategory}>{selectedItem.category}</Text>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 16 },
  pageTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  filters: {
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  gridItem: {
    overflow: "hidden",
  },
  gridImage: {
    width: "100%",
    height: "100%",
  },
  gridOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  gridTitle: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "#FFFFFF",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.92)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalClose: {
    position: "absolute",
    top: 60,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  modalContent: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 12,
  },
  modalImage: {
    width: "100%",
    height: 340,
    borderRadius: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    color: "#FFFFFF",
  },
  modalCategory: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.6)",
  },
});
