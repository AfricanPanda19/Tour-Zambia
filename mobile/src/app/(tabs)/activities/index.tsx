import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { CEREMONIES } from "@/data/ceremonies";
import { TOURS } from "@/data/tours";
import { Page, Title } from "~/components/ui";
import { colors, radius, shadow } from "~/theme";

const ITEMS = [
  { href: "/activities/tours", label: "Tours & activities", icon: "🦒", gradient: ["#5b7d1f", "#9cc04a"] as [string, string], description: "Safaris, rafting, fishing, scenic flights, culture and city tours from Zambian operators.", count: `${TOURS.length} tours` },
  { href: "/activities/ceremonies", label: "Traditional ceremonies", icon: "🥁", gradient: ["#6b2f8a", "#a865c9"] as [string, string], description: "Zambia's annual traditional ceremonies by month and province, from the Ministry of Tourism calendar.", count: `${CEREMONIES.length} ceremonies` },
] as const;

export default function Activities() {
  return (
    <Page top>
      <Title eyebrow="Activities" title="Things to do in Zambia" intro="Track wildlife on foot, raft the Zambezi, cast for tigerfish, or join thousands at a royal ceremony. Choose an activity type to start." />
      <View style={{ padding: 16, gap: 14 }}>
        {ITEMS.map((a) => (
          <Pressable key={a.href} onPress={() => router.push(a.href)} accessibilityRole="link" style={({ pressed }) => [{ backgroundColor: colors.white, borderRadius: radius.card, overflow: "hidden", borderWidth: 1, borderColor: "#f3f4f6", ...shadow }, pressed && { opacity: 0.9 }]}>
            <LinearGradient colors={a.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ height: 96, alignItems: "center", justifyContent: "center" }}>
              <Text style={{ fontSize: 44 }}>{a.icon}</Text>
              <View style={{ position: "absolute", right: 10, top: 10, backgroundColor: "rgba(255,255,255,0.92)", borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
                <Text style={{ fontSize: 12, fontWeight: "800", color: colors.ink }}>{a.count}</Text>
              </View>
            </LinearGradient>
            <View style={{ padding: 16 }}>
              <Text style={{ fontSize: 17, fontWeight: "800", color: colors.ink }}>{a.label}</Text>
              <Text style={{ fontSize: 14, color: colors.muted, marginTop: 4, lineHeight: 20 }}>{a.description}</Text>
              <Text style={{ fontSize: 14, fontWeight: "700", color: colors.green, marginTop: 10 }}>Explore {a.label.toLowerCase()} →</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </Page>
  );
}
