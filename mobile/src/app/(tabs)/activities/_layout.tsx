import { Stack } from "expo-router";
import { stackOptions } from "../destinations/_layout";

export default function ActivitiesLayout() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="index" options={{ headerShown: false, title: "Back" }} />
    </Stack>
  );
}
