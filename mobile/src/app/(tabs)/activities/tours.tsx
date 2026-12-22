import { Stack, router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View, Pressable } from "react-native";
import { OPERATORS, TOURS } from "@/data/tours";
import { describePrice } from "@/lib/currency";
import { Chip, Page, Title, s } from "~/components/ui";
import { destinationById } from "~/lib/repo";
import { colors, radius, shadow } from "~/theme";

const cap = (x: string) => x[0].toUpperCase() + x.slice(1).replace(/-/g, " ");
const CATEGORIES = [...new Set(TOURS.map((t) => t.category))].sort();

export default function Tours() {
  const [cat, setCat] = useState<string | null>(null);
  const shown = cat ? TOURS.filter((t) => t.category === cat) : TOURS;
  return (
    <Page>
      <Stack.Screen options={{ title: "Tours & activities" }} />
      <Title title="Tours & activities" intro="Safaris, rafting, fishing, culture and city tours from Zambian operators. Demo listings: prices are placeholders." />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingVertical: 14 }}>
        <Chip label="All" active={!cat} onPress={() => setCat(null)} />
        {CATEGORIES.map((c) => <Chip key={c} label={cap(c)} active={cat === c} onPress={() => setCat(c)} />)}
      </ScrollView>
      <View style={{ paddingHorizontal: 16, gap: 12 }}>
        {shown.map((t) => {
          const price = describePrice(t.price);
          const place = destinationById(t.destinationId);
          const op = OPERATORS.find((o) => o.id === t.operatorId);
          return (
            <Pressable key={t.id} onPress={() => place && router.push(`/destinations/${place.slug}`)} style={{ padding: 16, borderRadius: radius.card, backgroundColor: colors.white, borderWidth: 1, borderColor: "#f3f4f6", ...shadow }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 8 }}>
                <Text style={[s.province, { flex: 1 }]}>{cap(t.category).toUpperCase()} · {t.duration.toUpperCase()}</Text>
                {!t.verified && <Text style={{ fontSize: 10, fontWeight: "700", color: colors.faint }}>DEMO</Text>}
              </View>
              <Text style={s.cardTitle}>{t.name}</Text>
              <Text style={[s.cardSub, { marginTop: 2 }]}>{op?.name}{place ? ` · ${place.name}` : ""}</Text>
              <Text style={{ fontSize: 14, color: colors.text, marginTop: 8, lineHeight: 20 }}>{t.summary}</Text>
              <View style={{ marginTop: 10, flexDirection: "row", alignItems: "baseline", gap: 6, flexWrap: "wrap" }}>
                <Text style={{ fontSize: 13, color: colors.muted }}>from</Text>
                <Text style={{ fontSize: 17, fontWeight: "800", color: colors.ink }}>{price.primary}</Text>
                <Text style={{ fontSize: 13, color: colors.muted }}>per {t.price.unit.replace(/^per[ -]/, "")}</Text>
              </View>
              {price.secondary && <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>{price.secondary}</Text>}
            </Pressable>
          );
        })}
      </View>
    </Page>
  );
}
