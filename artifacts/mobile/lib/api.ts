import { Platform } from "react-native";

const PRODUCTION_API = "https://detroit-marthoma-connect.replit.app/api";

export function getApiUrl(): string {
  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (domain) return `https://${domain}/api`;
  if (Platform.OS !== "web") return PRODUCTION_API;
  return "/api";
}
