import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { DESTINATION_CATEGORIES } from "@/data/categories";
import { Page, Title } from "~/components/ui";
import { inCategory } from "~/lib/repo";
import { colors, radius, shadow } from "~/theme";

export default function Destinations() {
  return (
    <Page top>
      <Title eyebrow="Explore" title="Destinations across Zambia"
        intro="From the thunder of Victoria Falls to quiet northern waterfalls, from big-game national parks to royal ceremonies on the floodplain, Zambia has something for every traveller. Choose a type of destination to start exploring." />
      <View style={{ padding: 16, gap: 14 }}>
        {DESTINATION_CATEGORIES.map((c) => {
          const n = inCategory(c.id).length;
          return (
            <Pressable key={c.id} onPress={() => router.push(`/destinations/${c.slug}`)} accessibilityRole="link" style={({ pressed }) => [{ backgroundColor: colors.white, borderRadius: radius.card, overflow: "hidden", borderWidth: 1, borderColor: "#f3f4f6", ...shadow }, pressed && { opacity: 0.9 }]}>
              <LinearGradient colors={c.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ height: 96, alignItems: "center", justifyContent: "center" }}>
                <Text style={{ fontSize: 44 }}>{c.icon}</Text>
                <View style={{ position: "absolute", right: 10, top: 10, backgroundColor: "rgba(255,255,255,0.92)", borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
                  <Text style={{ fontSize: 12, fontWeight: "800", color: colors.ink }}>{n} {n === 1 ? "place" : "places"}</Text>
                </View>
              </LinearGradient>
              <View style={{ padding: 16 }}>
                <Text style={{ fontSize: 17, fontWeight: "800", color: colors.ink }}>{c.label}</Text>
                <Text style={{ fontSize: 14, color: colors.muted, marginTop: 4, lineHeight: 20 }}>{c.description}</Text>
                <Text style={{ fontSize: 14, fontWeight: "700", color: colors.green, marginTop: 10 }}>Explore {c.label.toLowerCase()} →</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </Page>
  );
}
