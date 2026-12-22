import React, { useState, useEffect, useRef, useCallback } from "react";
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
  FlatList,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { getApiUrl } from "@/lib/api";
import * as MediaLibrary from "expo-media-library";
import * as FileSystem from "expo-file-system/legacy";
import * as ScreenOrientation from "expo-screen-orientation";
import ZoomableImage from "@/components/ZoomableImage";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const PHOTO_SIZE = (SCREEN_WIDTH - 48) / 2;
const FOLDER_CARD_WIDTH = SCREEN_WIDTH - 40;
const FOLDER_CARD_HEIGHT = 180;

interface Folder {
  id: string;
  name: string;
  photoCount: number;
  coverUrl: string | null;
}

interface Photo {
  id: string;
  name: string;
  thumbnailUrl: string;
  viewUrl: string;
  downloadUrl: string;
  mimeType: string;
}

export default function GalleryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const [folders, setFolders] = useState<Folder[]>([]);
  const [foldersLoading, setFoldersLoading] = useState(true);
  const [foldersRefreshing, setFoldersRefreshing] = useState(false);
  const [foldersError, setFoldersError] = useState<string | null>(null);

  const [activeFolder, setActiveFolder] = useState<Folder | null>(null);
  const [folderPhotos, setFolderPhotos] = useState<Photo[]>([]);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [photosRefreshing, setPhotosRefreshing] = useState(false);
  const [photosError, setPhotosError] = useState<string | null>(null);

  const [viewerVisible, setViewerVisible] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [viewerSize, setViewerSize] = useState({
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  });

  const viewerRef = useRef<FlatList<Photo>>(null);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  useEffect(() => {
    fetchFolders();
  }, []);

  const fetchFolders = async (bypassCache = false) => {
    setFoldersLoading(true);
    setFoldersError(null);
    const url = bypassCache
      ? `${getApiUrl()}/photos?refresh=1`
      : `${getApiUrl()}/photos`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail ?? `HTTP ${res.status}`);
      }
      const data = (await res.json()) as { folders: Folder[] };
      setFolders(data.folders ?? []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setFoldersError(`${msg}\n(${url})`);
    } finally {
      setFoldersLoading(false);
    }
  };

  const onRefreshFolders = useCallback(async () => {
    setFoldersRefreshing(true);
    await fetchFolders(true);
    setFoldersRefreshing(false);
  }, []);

  const fetchPhotos = async (folder: Folder, bypassCache = false) => {
    setPhotosError(null);
    setPhotosLoading(true);
    try {
      const url = bypassCache
        ? `${getApiUrl()}/photos/${folder.id}?refresh=1`
        : `${getApiUrl()}/photos/${folder.id}`;
      const res = await fetch(url);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail ?? `HTTP ${res.status}`);
      }
      const data = (await res.json()) as { photos: Photo[] };
      setFolderPhotos(data.photos ?? []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setPhotosError(msg);
    } finally {
      setPhotosLoading(false);
    }
  };

  const onRefreshPhotos = useCallback(async () => {
    if (!activeFolder) return;
    setPhotosRefreshing(true);
    await fetchPhotos(activeFolder, true);
    setPhotosRefreshing(false);
  }, [activeFolder]);

  const openFolder = async (folder: Folder) => {
    setActiveFolder(folder);
    setFolderPhotos([]);
    await fetchPhotos(folder);
  };

  const closeFolder = () => {
    setActiveFolder(null);
    setFolderPhotos([]);
    setPhotosError(null);
  };

  const openViewer = (index: number) => {
    setViewerIndex(index);
    setIsZoomed(false);
    setViewerVisible(true);
    // FlatList's initialScrollIndex is only honored on first mount; explicitly
    // scroll on open so reopening at a new index lands on the right photo.
    requestAnimationFrame(() => {
      viewerRef.current?.scrollToIndex({ index, animated: false });
    });
  };

  const closeViewer = () => {
    setViewerVisible(false);
    setIsZoomed(false);
  };

  // Centralized orientation + dimensions lifecycle tied to viewerVisible.
  // Guarantees we relock to portrait on close, unmount, or app backgrounding.
  const viewerIndexRef = useRef(viewerIndex);
  useEffect(() => {
    viewerIndexRef.current = viewerIndex;
  }, [viewerIndex]);

  useEffect(() => {
    if (!viewerVisible) return;

    let cancelled = false;

    if (Platform.OS !== "web") {
      ScreenOrientation.unlockAsync().catch(() => {
        // ignore
      });
    }

    const win = Dimensions.get("window");
    setViewerSize({ width: win.width, height: win.height });

    const sub = Dimensions.addEventListener("change", ({ window }) => {
      if (cancelled) return;
      setViewerSize({ width: window.width, height: window.height });
      requestAnimationFrame(() => {
        viewerRef.current?.scrollToOffset({
          offset: window.width * viewerIndexRef.current,
          animated: false,
        });
      });
    });

    return () => {
      cancelled = true;
      sub.remove();
      if (Platform.OS !== "web") {
        ScreenOrientation.lockAsync(
          ScreenOrientation.OrientationLock.PORTRAIT_UP,
        ).catch(() => {
          // ignore
        });
      }
    };
  }, [viewerVisible]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const downloadPhoto = async (photo: Photo) => {
    try {
      setDownloading(true);
      const { status } = await MediaLibrary.requestPermissionsAsync(true);
      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "Please grant camera roll access to save photos.",
        );
        return;
      }

      const fileUri = FileSystem.cacheDirectory + `dmtc_${photo.id}.jpg`;
      const downloadResult = await FileSystem.downloadAsync(
        photo.downloadUrl,
        fileUri,
      );
      if (downloadResult.status !== 200) {
        throw new Error("Download failed");
      }
      await MediaLibrary.saveToLibraryAsync(downloadResult.uri);
      showToast("Photo saved to camera roll!");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      Alert.alert("Download Failed", msg);
    } finally {
      setDownloading(false);
    }
  };

  const onViewerScroll = useCallback(
    (e: { nativeEvent: { contentOffset: { x: number } } }) => {
      const idx = Math.round(e.nativeEvent.contentOffset.x / viewerSize.width);
      setViewerIndex((prev) => {
        if (prev !== idx) {
          setIsZoomed(false);
        }
        return idx;
      });
    },
    [viewerSize.width],
  );

  const renderViewerItem = ({ item, index }: { item: Photo; index: number }) => {
    const active = index === viewerIndex;
    return (
      <View
        style={[
          styles.viewerPage,
          { width: viewerSize.width, height: viewerSize.height },
        ]}
      >
        <ZoomableImage
          uri={item.viewUrl}
          width={viewerSize.width}
          height={viewerSize.height}
          isActive={active}
          onZoomChange={active ? setIsZoomed : undefined}
        />
      </View>
    );
  };

  const renderFoldersView = () => (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPad + 16,
          paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84,
        },
      ]}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={foldersRefreshing}
          onRefresh={onRefreshFolders}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
    >
      <Text style={[styles.pageTitle, { color: colors.foreground }]}>
        Gallery
      </Text>
      <Text style={[styles.pageSubtitle, { color: colors.mutedForeground }]}>
        Moments from our church community
      </Text>

      {foldersLoading && (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
            Loading albums…
          </Text>
        </View>
      )}

      {!foldersLoading && foldersError && (
        <View style={styles.centerBox}>
          <Ionicons
            name="cloud-offline-outline"
            size={48}
            color={colors.mutedForeground}
          />
          <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
            Could not load albums
          </Text>
          <Text style={[styles.errorDetail, { color: colors.mutedForeground }]}>
            {foldersError}
          </Text>
          <TouchableOpacity
            onPress={() => fetchFolders()}
            style={[styles.retryButton, { backgroundColor: colors.primary }]}
            activeOpacity={0.8}
          >
            <Text
              style={[styles.retryText, { color: colors.primaryForeground }]}
            >
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!foldersLoading && !foldersError && folders.length === 0 && (
        <View style={styles.centerBox}>
          <Ionicons
            name="images-outline"
            size={48}
            color={colors.mutedForeground}
          />
          <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
            No albums yet
          </Text>
        </View>
      )}

      {!foldersLoading && !foldersError && folders.length > 0 && (
        <View style={styles.foldersList}>
          {folders.map((folder) => (
            <TouchableOpacity
              key={folder.id}
              activeOpacity={0.85}
              onPress={() => openFolder(folder)}
              style={[
                styles.folderCard,
                {
                  width: FOLDER_CARD_WIDTH,
                  height: FOLDER_CARD_HEIGHT,
                  borderRadius: colors.radius,
                  backgroundColor: colors.secondary,
                },
              ]}
            >
              {folder.coverUrl ? (
                <Image
                  source={{ uri: folder.coverUrl }}
                  style={[
                    styles.folderCover,
                    { borderRadius: colors.radius },
                  ]}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={[
                    styles.folderCover,
                    styles.folderCoverFallback,
                    {
                      backgroundColor: colors.muted,
                      borderRadius: colors.radius,
                    },
                  ]}
                >
                  <Ionicons
                    name="folder"
                    size={48}
                    color={colors.mutedForeground}
                  />
                </View>
              )}
              <View
                style={[
                  styles.folderOverlay,
                  { borderRadius: colors.radius },
                ]}
              >
                <Text style={styles.folderName} numberOfLines={2}>
                  {folder.name}
                </Text>
                <View style={styles.folderMeta}>
                  <Ionicons name="images" size={13} color="#fff" />
                  <Text style={styles.folderCount}>
                    {folder.photoCount}{" "}
                    {folder.photoCount === 1 ? "photo" : "photos"}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );

  const renderPhotosView = () => (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPad + 16,
          paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84,
        },
      ]}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={photosRefreshing}
          onRefresh={onRefreshPhotos}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
    >
      <TouchableOpacity
        onPress={closeFolder}
        activeOpacity={0.7}
        style={styles.backRow}
      >
        <Ionicons name="chevron-back" size={22} color={colors.primary} />
        <Text style={[styles.backText, { color: colors.primary }]}>
          All Albums
        </Text>
      </TouchableOpacity>

      <Text style={[styles.pageTitle, { color: colors.foreground }]}>
        {activeFolder?.name}
      </Text>
      {activeFolder && (
        <Text
          style={[styles.pageSubtitle, { color: colors.mutedForeground }]}
        >
          {activeFolder.photoCount}{" "}
          {activeFolder.photoCount === 1 ? "photo" : "photos"}
        </Text>
      )}

      {!photosLoading && !photosError && folderPhotos.length > 0 && (
        <View style={[styles.noteRow, { backgroundColor: colors.secondary }]}>
          <Ionicons
            name="information-circle-outline"
            size={16}
            color={colors.mutedForeground}
          />
          <Text style={[styles.noteText, { color: colors.mutedForeground }]}>
            Tap a photo to view it full screen. It may take a few seconds to
            load.
          </Text>
        </View>
      )}

      {photosLoading && (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
            Loading photos…
          </Text>
        </View>
      )}

      {!photosLoading && photosError && (
        <View style={styles.centerBox}>
          <Ionicons
            name="cloud-offline-outline"
            size={48}
            color={colors.mutedForeground}
          />
          <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
            Could not load photos
          </Text>
          <Text style={[styles.errorDetail, { color: colors.mutedForeground }]}>
            {photosError}
          </Text>
          <TouchableOpacity
            onPress={() => activeFolder && fetchPhotos(activeFolder)}
            style={[styles.retryButton, { backgroundColor: colors.primary }]}
            activeOpacity={0.8}
          >
            <Text
              style={[styles.retryText, { color: colors.primaryForeground }]}
            >
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!photosLoading && !photosError && folderPhotos.length === 0 && (
        <View style={styles.centerBox}>
          <Ionicons
            name="images-outline"
            size={48}
            color={colors.mutedForeground}
          />
          <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
            No photos in this album
          </Text>
        </View>
      )}

      {!photosLoading && !photosError && folderPhotos.length > 0 && (
        <View style={styles.grid}>
          {folderPhotos.map((photo, index) => (
            <TouchableOpacity
              key={photo.id}
              onPress={() => openViewer(index)}
              activeOpacity={0.85}
              style={[
                styles.gridItem,
                {
                  width: PHOTO_SIZE,
                  height: PHOTO_SIZE,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <Image
                source={{ uri: photo.thumbnailUrl }}
                style={[styles.gridImage, { borderRadius: colors.radius }]}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {activeFolder ? renderPhotosView() : renderFoldersView()}

      {/* Full-Screen Swipeable Viewer */}
      <Modal
        visible={viewerVisible}
        transparent
        animationType="fade"
        onRequestClose={closeViewer}
        statusBarTranslucent
        supportedOrientations={[
          "portrait",
          "landscape",
          "landscape-left",
          "landscape-right",
        ]}
      >
        <GestureHandlerRootView style={styles.viewerBackdrop}>
          <View
            style={[
              styles.viewerHeader,
              { paddingTop: insets.top + 12 },
            ]}
          >
            <Text style={styles.viewerCounter}>
              {folderPhotos.length > 0
                ? `${viewerIndex + 1} / ${folderPhotos.length}`
                : ""}
            </Text>
            <TouchableOpacity
              style={styles.viewerClose}
              onPress={closeViewer}
              activeOpacity={0.8}
            >
              <Ionicons name="close" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <FlatList
            ref={viewerRef}
            data={folderPhotos}
            keyExtractor={(item) => item.id}
            renderItem={renderViewerItem}
            horizontal
            pagingEnabled
            scrollEnabled={!isZoomed}
            showsHorizontalScrollIndicator={false}
            initialScrollIndex={viewerIndex}
            getItemLayout={(_, index) => ({
              length: viewerSize.width,
              offset: viewerSize.width * index,
              index,
            })}
            onScroll={onViewerScroll}
            scrollEventThrottle={16}
            extraData={`${viewerSize.width}x${viewerSize.height}-${viewerIndex}`}
          />

          <View
            style={[
              styles.viewerFooter,
              { paddingBottom: insets.bottom + 20 },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.downloadButton,
                downloading && styles.downloadButtonDisabled,
              ]}
              onPress={() =>
                folderPhotos[viewerIndex] &&
                downloadPhoto(folderPhotos[viewerIndex])
              }
              activeOpacity={0.8}
              disabled={downloading}
            >
              {downloading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Ionicons name="download-outline" size={20} color="#fff" />
              )}
              <Text style={styles.downloadText}>
                {downloading ? "Saving…" : "Save to Camera Roll"}
              </Text>
            </TouchableOpacity>
          </View>
        </GestureHandlerRootView>

        {toastMessage && (
          <View style={styles.toast}>
            <Ionicons name="checkmark-circle" size={18} color="#fff" />
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        )}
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
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    marginLeft: -6,
  },
  backText: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
  noteRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 16,
  },
  centerBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: 12,
  },
  statusText: {
    fontSize: 16,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  errorDetail: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 4,
  },
  retryText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  foldersList: {
    gap: 12,
  },
  folderCard: {
    overflow: "hidden",
  },
  folderCover: {
    width: "100%",
    height: "100%",
  },
  folderCoverFallback: {
    alignItems: "center",
    justifyContent: "center",
  },
  folderOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 14,
    backgroundColor: "rgba(0,0,0,0.45)",
    gap: 4,
  },
  folderName: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  folderMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  folderCount: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    color: "rgba(255,255,255,0.85)",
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
  viewerBackdrop: {
    flex: 1,
    backgroundColor: "#000",
  },
  viewerHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  viewerCounter: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    color: "#fff",
  },
  viewerClose: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  viewerPage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  viewerImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  viewerFooter: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 10,
  },
  downloadButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  downloadButtonDisabled: {
    opacity: 0.6,
  },
  downloadText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
  toast: {
    position: "absolute",
    bottom: 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(0,0,0,0.8)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  toastText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    color: "#fff",
  },
});
