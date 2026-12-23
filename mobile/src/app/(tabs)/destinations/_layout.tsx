import { Stack } from "expo-router";
import { colors } from "~/theme";

export const stackOptions = {
  headerStyle: { backgroundColor: colors.white },
  headerTintColor: colors.green,
  headerTitleStyle: { color: colors.ink, fontWeight: "700" as const },
  headerShadowVisible: false,
  headerBackTitle: "Back",
  contentStyle: { backgroundColor: colors.white },
};

export default function DestinationsLayout() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="index" options={{ headerShown: false, title: "Back" }} />
    </Stack>
  );
}
