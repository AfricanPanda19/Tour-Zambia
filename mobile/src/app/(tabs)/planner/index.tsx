import { LinearGradient } from "expo-linear-gradient";
import { router, type Href } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { PLANNER_ITEMS } from "@/data/planner";
import { Page, Title } from "~/components/ui";
import { colors, radius, shadow } from "~/theme";

export default function PlannerHome() {
  return (
    <Page top>
      <Title eyebrow="Planner" title="Plan your journey" intro="Build your route, work out the fuel, find transport and tour operators, and keep the important numbers close." />
      <View style={{ padding: 16, gap: 12 }}>
        {PLANNER_ITEMS.map((p) => (
          <Pressable key={p.id} onPress={() => router.push(`/planner/${p.id}` as Href)} accessibilityRole="link" style={({ pressed }) => [{ flexDirection: "row", alignItems: "center", gap: 14, padding: 14, borderRadius: radius.card, backgroundColor: colors.white, borderWidth: 1, borderColor: "#f3f4f6", ...shadow }, pressed && { opacity: 0.9 }]}>
            <LinearGradient colors={p.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 56, height: 56, borderRadius: 14, alignItems: "center", justifyContent: "center" }}>
              <Text style={{ fontSize: 28 }}>{p.icon}</Text>
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: "800", color: colors.ink }}>{p.label}</Text>
              <Text style={{ fontSize: 13, color: colors.muted, marginTop: 2, lineHeight: 18 }}>{p.description}</Text>
            </View>
            <Text style={{ fontSize: 18, color: colors.green }}>›</Text>
          </Pressable>
        ))}
      </View>
    </Page>
  );
}
