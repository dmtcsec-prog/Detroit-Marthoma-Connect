import React, { useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import { Image } from "react-native";
import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  runOnJS,
} from "react-native-reanimated";

interface Props {
  uri: string;
  width: number;
  height: number;
  isActive?: boolean;
  onZoomChange?: (zoomed: boolean) => void;
}

const MAX_SCALE = 4;
const MIN_SCALE = 1;
const DOUBLE_TAP_SCALE = 2.5;

export default function ZoomableImage({
  uri,
  width,
  height,
  isActive = true,
  onZoomChange,
}: Props) {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  // Track active state in a ref so worklet callbacks can guard against
  // firing onZoomChange after the page becomes inactive.
  const activeRef = useRef(isActive);
  useEffect(() => {
    activeRef.current = isActive;
  }, [isActive]);

  const notify = (zoomed: boolean) => {
    if (!activeRef.current) return;
    onZoomChange?.(zoomed);
  };

  // Reset zoom when this page becomes inactive (swiped away).
  useEffect(() => {
    if (!isActive) {
      scale.value = withTiming(1);
      savedScale.value = 1;
      translateX.value = withTiming(0);
      translateY.value = withTiming(0);
      savedTranslateX.value = 0;
      savedTranslateY.value = 0;
    }
  }, [isActive, scale, savedScale, translateX, translateY, savedTranslateX, savedTranslateY]);

  const reset = () => {
    "worklet";
    scale.value = withTiming(1);
    savedScale.value = 1;
    translateX.value = withTiming(0);
    translateY.value = withTiming(0);
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
    runOnJS(notify)(false);
  };

  const clampTranslation = () => {
    "worklet";
    const maxX = (width * (scale.value - 1)) / 2;
    const maxY = (height * (scale.value - 1)) / 2;
    if (translateX.value > maxX) translateX.value = withTiming(maxX);
    if (translateX.value < -maxX) translateX.value = withTiming(-maxX);
    if (translateY.value > maxY) translateY.value = withTiming(maxY);
    if (translateY.value < -maxY) translateY.value = withTiming(-maxY);
    savedTranslateX.value = translateX.value;
    savedTranslateY.value = translateY.value;
  };

  const pinch = Gesture.Pinch()
    .onStart(() => {
      savedScale.value = scale.value;
      // Notify the parent immediately so the FlatList disables horizontal
      // paging before Android's ScrollView can steal the touch.
      runOnJS(notify)(true);
    })
    .onUpdate((e) => {
      const next = savedScale.value * e.scale;
      scale.value = Math.min(Math.max(next, MIN_SCALE * 0.8), MAX_SCALE);
    })
    .onEnd(() => {
      if (scale.value < MIN_SCALE) {
        reset();
      } else {
        savedScale.value = scale.value;
        runOnJS(notify)(scale.value > 1.05);
        clampTranslation();
      }
    });

  // Only activate pan once user has moved a meaningful distance — otherwise
  // a quick horizontal swipe to change photos gets stolen by this handler.
  const pan = Gesture.Pan()
    .minPointers(1)
    .maxPointers(2)
    .averageTouches(true)
    .onStart(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    })
    .onUpdate((e) => {
      if (scale.value <= 1.01) return;
      translateX.value = savedTranslateX.value + e.translationX;
      translateY.value = savedTranslateY.value + e.translationY;
    })
    .onEnd(() => {
      clampTranslation();
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (scale.value > 1.05) {
        reset();
      } else {
        scale.value = withTiming(DOUBLE_TAP_SCALE);
        savedScale.value = DOUBLE_TAP_SCALE;
        runOnJS(notify)(true);
      }
    });

  const composed = Gesture.Simultaneous(pinch, pan, doubleTap);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.container, { width, height }]}>
        <Animated.View style={[styles.imageWrap, animatedStyle]}>
          <Image
            source={{ uri }}
            style={{ width, height }}
            resizeMode="contain"
          />
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  imageWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
});
