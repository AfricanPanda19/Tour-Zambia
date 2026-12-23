import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ColorValue } from "react-native";
import { colors } from "~/theme";

type IconName = keyof typeof Ionicons.glyphMap;
const tab = (title: string, on: IconName, off: IconName) => ({
  title,
  tabBarIcon: ({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) => <Ionicons name={focused ? on : off} size={size} color={color as string} />,
});

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.green, tabBarInactiveTintColor: colors.muted, tabBarLabelStyle: { fontSize: 11, fontWeight: "600" }, tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.border } }}>
      <Tabs.Screen name="index" options={tab("Home", "home", "home-outline")} />
      <Tabs.Screen name="destinations" options={tab("Destinations", "compass", "compass-outline")} />
      <Tabs.Screen name="activities" options={tab("Activities", "sparkles", "sparkles-outline")} />
      <Tabs.Screen name="planner" options={tab("Planner", "calendar", "calendar-outline")} />
    </Tabs>
  );
}
