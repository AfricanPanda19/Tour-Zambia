import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { DESTINATION_CATEGORIES } from "@/data/categories";
import { CEREMONIES } from "@/data/ceremonies";
import { BRAND } from "@/lib/config";
import { Button, DestinationCard, Page, Section, s } from "~/components/ui";
import { inCategory } from "~/lib/repo";
import { colors, MONTHS, radius } from "~/theme";

const logo = require("../../../assets/splash-icon.png");

export default function Home() {
  const month = new Date().getMonth() + 1;
  // This month's ceremonies, or the next month that has any.
  const upcoming = [0, 1, 2, 3].map((i) => ((month - 1 + i) % 12) + 1).map((m) => ({ m, list: CEREMONIES.filter((c) => c.month === m) })).find((x) => x.list.length);
  const majorWaterfalls = inCategory("waterfalls").filter((d) => d.significance === "major");

  return (
    <Page top>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16 }}>
        <Image source={logo} contentFit="contain" style={{ width: 44, height: 44 }} accessibilityLabel="Zambia Moves You" />
        <Text style={{ fontSize: 22, fontWeight: "800", color: colors.green }}>Tour <Text style={{ color: colors.orange }}>Zambia</Text></Text>
      </View>

      <LinearGradient colors={[colors.greenLight, colors.orangeLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ margin: 16, padding: 20, borderRadius: radius.card }}>
        <Text style={{ fontSize: 13, fontWeight: "700", color: colors.orangeDark }}>Muli shani? Welcome 👋</Text>
        <Text style={{ fontSize: 28, fontWeight: "800", color: colors.ink, marginTop: 6, lineHeight: 34 }}>Explore <Text style={{ color: colors.green }}>your Zambia</Text>, from <Text style={{ color: colors.orange }}>the Falls</Text> to Lake Tanganyika</Text>
        <Text style={{ fontSize: 15, color: colors.muted, marginTop: 8, lineHeight: 22 }}>{BRAND.tagline}. Plan the drive and the fuel in Kwacha.</Text>
        <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
          <Button label="Explore" onPress={() => router.push("/destinations")} />
          <Button label="⛽ Fuel calculator" kind="ghost" onPress={() => router.push("/planner/fuel", { withAnchor: true })} />
        </View>
      </LinearGradient>

      <Section title="Destination types">
        <View style={{ paddingHorizontal: 16, flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {DESTINATION_CATEGORIES.map((c) => (
            <Pressable key={c.id} onPress={() => router.push(`/destinations/${c.slug}`)} style={{ width: "47.8%" }} accessibilityRole="link">
              <LinearGradient colors={c.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: radius.card, padding: 14, minHeight: 92, justifyContent: "space-between" }}>
                <Text style={{ fontSize: 28 }}>{c.icon}</Text>
                <Text style={{ color: colors.white, fontWeight: "800", fontSize: 14 }} numberOfLines={2}>{c.label}</Text>
              </LinearGradient>
            </Pressable>
          ))}
        </View>
      </Section>

      <Section title="Major waterfalls" action={{ label: "See all", onPress: () => router.push("/destinations/waterfalls") }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
          {majorWaterfalls.map((d) => <DestinationCard key={d.id} d={d} width={220} />)}
        </ScrollView>
      </Section>

      {upcoming && (
        <Section title={`Ceremonies in ${MONTHS[upcoming.m - 1]}`} action={{ label: "Calendar", onPress: () => router.push("/activities/ceremonies") }}>
          <View style={{ paddingHorizontal: 16, gap: 8 }}>
            {upcoming.list.slice(0, 4).map((c) => (
              <View key={c.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: radius.card, borderWidth: 1, borderColor: colors.border }}>
                <Text style={{ fontSize: 22 }}>🥁</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: "800", color: colors.ink }}>{c.name}</Text>
                  <Text style={s.cardSub}>{c.people} · {c.district}, {c.province}</Text>
                </View>
              </View>
            ))}
            {upcoming.list.length > 4 && <Text style={[s.cardSub, { textAlign: "center" }]}>+ {upcoming.list.length - 4} more in the calendar</Text>}
          </View>
        </Section>
      )}

      <Text style={[s.cardSub, { textAlign: "center", marginTop: 28, paddingHorizontal: 24 }]}>Demo version. Prices and fuel costs are placeholders for demonstration. Content based on zambiatourism.com.</Text>
    </Page>
  );
}
