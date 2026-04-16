import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { useColors } from "@/hooks/useColors";

interface ChurchCardProps {
  title?: string;
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  accent?: boolean;
}

export function ChurchCard({
  title,
  children,
  style,
  onPress,
  accent = false,
}: ChurchCardProps) {
  const colors = useColors();

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.card,
        {
          backgroundColor: accent ? colors.primary : colors.card,
          borderRadius: colors.radius,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      {title && (
        <Text
          style={[
            styles.title,
            { color: accent ? colors.primaryForeground : colors.foreground },
          ]}
        >
          {title}
        </Text>
      )}
      {children}
    </Container>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 10,
  },
});
