import { Stack, router } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { CEREMONIES, CEREMONY_SOURCE } from "@/data/ceremonies";
import { CEREMONY_DESTINATIONS } from "@/data/ceremony-destinations";
import { Chip, Page, Title, s } from "~/components/ui";
import { openUrl } from "~/lib/maps";
import { colors, MONTHS, radius } from "~/theme";

export default function Ceremonies() {
  const [month, setMonth] = useState<number | null>(null);
  const withMonths = useMemo(() => MONTHS.map((_, i) => i + 1).filter((m) => CEREMONIES.some((c) => c.month === m)), []);
  const shown = useMemo(() => CEREMONIES.filter((c) => month === null || c.month === month).sort((a, b) => (a.month ?? 13) - (b.month ?? 13) || a.province.localeCompare(b.province) || a.name.localeCompare(b.name)), [month]);
  const groups = [...new Set(shown.map((c) => c.month))];

  return (
    <Page>
      <Stack.Screen options={{ title: "Ceremonies calendar" }} />
      <Title title="Traditional ceremonies calendar" intro="Zambia's annual ceremonies, from the Ministry of Tourism's calendar. Ceremonies marked ★ have their own page with travel details." />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingVertical: 14 }}>
        <Chip label={`All months (${CEREMONIES.length})`} active={month === null} onPress={() => setMonth(null)} />
        {withMonths.map((m) => <Chip key={m} label={`${MONTHS[m - 1].slice(0, 3)} (${CEREMONIES.filter((c) => c.month === m).length})`} active={month === m} onPress={() => setMonth(m)} />)}
      </ScrollView>
      <Text style={[s.cardSub, { paddingHorizontal: 16 }]}>{shown.length} {shown.length === 1 ? "ceremony" : "ceremonies"}{month ? ` in ${MONTHS[month - 1]}` : ""}</Text>
      {groups.map((g) => (
        <View key={g ?? "tbc"} style={{ marginTop: 16, paddingHorizontal: 16 }}>
          <Text style={[s.h2, { marginBottom: 8 }]}>{g ? MONTHS[g - 1] : "Month to be confirmed"}</Text>
          <View style={{ gap: 8 }}>
            {shown.filter((c) => c.month === g).map((c) => {
              const page = c.destinationId ? CEREMONY_DESTINATIONS.find((d) => d.id === c.destinationId) : undefined;
              return (
                <Pressable key={c.id} disabled={!page} onPress={() => page && router.push(`/destinations/${page.slug}`)} style={{ flexDirection: "row", gap: 12, padding: 12, borderRadius: radius.card, borderWidth: 1, borderColor: colors.border }}>
                  <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: colors.orangeLight, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ fontSize: 12, fontWeight: "800", color: colors.orangeDark }}>{g ? MONTHS[g - 1].slice(0, 3).toUpperCase() : "TBC"}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: "800", color: page ? colors.green : colors.ink }}>{c.name}{page ? " ★" : ""}</Text>
                    <Text style={{ fontSize: 13, color: colors.text, marginTop: 1 }}>{c.people} people · {c.chief}</Text>
                    <Text style={{ fontSize: 12, color: colors.muted, marginTop: 1 }}>{c.district} district, {c.province} Province</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
      <View style={{ margin: 16, padding: 14, borderRadius: radius.card, backgroundColor: colors.orangeLight }}>
        <Text style={{ fontSize: 13, color: colors.orangeDark, lineHeight: 19 }}>Exact dates change every year, and some depend on the moon, the rains or the floods. Always confirm with the Ministry of Tourism or the chief's palace before you travel.</Text>
        <Pressable onPress={() => openUrl(CEREMONY_SOURCE)} style={{ marginTop: 6 }}><Text style={[s.link, { color: colors.orangeDark }]}>Ministry of Tourism calendar ↗</Text></Pressable>
      </View>
    </Page>
  );
}
