import { Stack, router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { categoryById, categoryHref } from "@/data/categories";
import { nodeById } from "@/data/roads";
import { findRoute, formatHours } from "@/lib/routing";
import type { Destination } from "@/lib/types";
import { Button, Chip, DestinationCard, Page, Section, Visual, s } from "~/components/ui";
import { destinationById } from "~/lib/repo";
import { navigateTo, openUrl } from "~/lib/maps";
import { colors, MONTHS, radius } from "~/theme";

const MONTH_LETTERS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

export default function PlaceDetail({ d }: { d: Destination }) {
  const nearby = (d.nearby ?? []).map(destinationById).filter((x): x is Destination => !!x);
  const route = d.nodeId !== "lusaka" ? findRoute("lusaka", d.nodeId) : null;
  const lusaka = nodeById("lusaka")!;
  const rainy = { open: "Open all year", limited: "Some places closed in the rains", closed: "Mostly closed in the rains" }[d.rainySeason];

  return (
    <Page style={{ paddingTop: 0 }}>
      <Stack.Screen options={{ title: d.name }} />
      <Visual d={d} height={230} rounded={false} />
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: "row", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <Text style={s.province}>{d.province.toUpperCase()} PROVINCE</Text>
          {d.significance === "major" && <Text style={[s.badgeText, { backgroundColor: colors.orangeLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.pill }]}>★ MAJOR</Text>}
        </View>
        <Text style={[s.h1, { fontSize: 24 }]}>{d.name}</Text>
        <Text style={{ fontSize: 16, color: colors.green, fontWeight: "600", marginTop: 4 }}>{d.tagline}</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
          {d.categories.map((c) => { const cat = categoryById(c)!; return <Chip key={c} icon={cat.icon} label={cat.label} onPress={() => router.push(categoryHref(c))} />; })}
        </View>
        <Text style={{ fontSize: 15, lineHeight: 23, color: colors.text, marginTop: 14 }}>{d.summary}</Text>
        <View style={{ marginTop: 16, gap: 8 }}>
          <Button label="Navigate with Google Maps" onPress={() => navigateTo(d.coordinates)} />
          <Button kind="accent" label="Add to a trip" onPress={() => router.push({ pathname: "/planner/trip", params: { add: d.id } }, { withAnchor: true })} />
        </View>
        {d.sourceUrl && <Pressable onPress={() => openUrl(d.sourceUrl!)} style={{ marginTop: 12 }}><Text style={s.link}>Based on {new URL(d.sourceUrl).hostname.replace("www.", "")} ↗</Text></Pressable>}
      </View>

      <Card title="Highlights">
        {d.highlights.map((h) => <Text key={h} style={{ fontSize: 15, color: colors.text, marginBottom: 4 }}>•  {h}</Text>)}
        {d.facts && <View style={{ marginTop: 10, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }}>
          {d.facts.map((f) => (
            <View key={f.label} style={{ flexDirection: "row", justifyContent: "space-between", gap: 16, paddingVertical: 4 }}>
              <Text style={{ fontSize: 14, color: colors.muted }}>{f.label}</Text>
              <Text style={{ fontSize: 14, color: colors.ink, fontWeight: "600", flexShrink: 1, textAlign: "right" }}>{f.value}</Text>
            </View>
          ))}
        </View>}
      </Card>

      <Card title="When to go">
        <View style={{ flexDirection: "row", gap: 4 }}>
          {MONTH_LETTERS.map((m, i) => {
            const on = d.bestMonths.includes(i + 1);
            return (
              <View key={i} accessibilityLabel={`${MONTHS[i]}${on ? ", best time" : ""}`} style={{ flex: 1, alignItems: "center", paddingVertical: 7, borderRadius: 8, backgroundColor: on ? colors.green : colors.surface }}>
                <Text style={{ fontSize: 12, fontWeight: "700", color: on ? colors.white : colors.faint }}>{m}</Text>
              </View>
            );
          })}
        </View>
        <Text style={{ fontSize: 13, color: colors.muted, marginTop: 8 }}>Green months are the best time to visit.</Text>
        <Text style={{ fontSize: 14, color: colors.text, marginTop: 6 }}>Rainy season: <Text style={{ fontWeight: "700" }}>{rainy}</Text>{d.rainyNote ? `. ${d.rainyNote}` : ""}</Text>
      </Card>

      <Card title="Getting there">
        {d.access && <Text style={{ fontSize: 15, lineHeight: 22, color: colors.text, marginBottom: 8 }}>{d.access}</Text>}
        {route ? (
          <Text style={{ fontSize: 15, color: colors.text }}>From Lusaka by road: about <Text style={{ fontWeight: "800" }}>{Math.round(route.km)} km</Text>, roughly <Text style={{ fontWeight: "800" }}>{formatHours(route.hours)}</Text> of driving.</Text>
        ) : <Text style={{ fontSize: 15, color: colors.text }}>You're in the capital. Most road trips start here.</Text>}
        {d.locationApprox && <Text style={{ fontSize: 12, color: colors.orangeDark, marginTop: 6 }}>Map position and road distances are approximate.</Text>}
        <View style={{ marginTop: 12 }}>
          <Button kind="ghost" label={route ? "Directions from Lusaka" : "Directions"} onPress={() => navigateTo(d.coordinates, route ? lusaka : undefined)} />
        </View>
        <View style={{ marginTop: 8 }}>
          <Button kind="ghost" label="⛽ Fuel cost from Lusaka" onPress={() => router.push({ pathname: "/planner/fuel", params: { to: d.nodeId } }, { withAnchor: true })} />
        </View>
      </Card>

      {nearby.length > 0 && (
        <Section title="Nearby">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
            {nearby.map((n) => <DestinationCard key={n.id} d={n} width={200} />)}
          </ScrollView>
        </Section>
      )}
    </Page>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginHorizontal: 16, marginTop: 4, marginBottom: 12, padding: 16, borderRadius: radius.card, borderWidth: 1, borderColor: colors.border }}>
      <Text style={[s.h2, { marginBottom: 10 }]}>{title}</Text>
      {children}
    </View>
  );
}
