import { Stack } from "expo-router";
import { stackOptions } from "../destinations/_layout";

// Keep the Planner overview underneath when another screen links straight to a tool.
export const unstable_settings = { initialRouteName: "index" };

export default function PlannerLayout() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="index" options={{ headerShown: false, title: "Back" }} />
    </Stack>
  );
}
