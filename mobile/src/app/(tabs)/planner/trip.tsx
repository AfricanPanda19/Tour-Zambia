import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Share, Switch, Text, View } from "react-native";
import { DESTINATIONS } from "@/data/destinations";
import { nodeById } from "@/data/roads";
import { TOURS } from "@/data/tours";
import { VEHICLES } from "@/lib/config";
import { describePrice, formatZMW } from "@/lib/currency";
import { addDays, buildPlan, type Stop } from "@/lib/itinerary";
import { formatHours } from "@/lib/routing";
import { STAYS } from "@/lib/stays";
import type { Tier } from "@/lib/types";
import { PlacePicker } from "~/components/PlacePicker";
import { Button, Chip, Page, Title, s } from "~/components/ui";
import { openUrl } from "~/lib/maps";
import { DESTINATION_ITEMS, NODE_ITEMS } from "~/lib/places";
import { colors, radius } from "~/theme";

const KEY = "tz-plan";
const fmtDate = (d: Date) => d.toLocaleDateString("en-ZM", { weekday: "short", day: "numeric", month: "short" });
const today = () => { const d = new Date(); d.setHours(8, 0, 0, 0); return d; };

export default function TripPlanner() {
  const params = useLocalSearchParams<{ add?: string }>();
  const [start, setStart] = useState("lusaka");
  const [startDate, setStartDate] = useState(() => addDays(today(), 14));
  const [vehicleId, setVehicleId] = useState("pickup");
  const [people, setPeople] = useState(2);
  const [style, setStyle] = useState<Tier>("mid");
  const [returnHome, setReturnHome] = useState(true);
  const [stops, setStops] = useState<Stop[]>([{ destId: "livingstone", nights: 3 }]);
  const [picking, setPicking] = useState<null | "start" | number | "new">(null);
  const [loaded, setLoaded] = useState(false);

  // Restore the last plan saved on this phone.
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      const p = raw ? JSON.parse(raw) : null;
      if (p?.stops) {
        setStart(p.start); setVehicleId(p.vehicleId); setPeople(p.people); setStyle(p.style); setReturnHome(p.returnHome);
        setStops(p.stops.filter((x: Stop) => DESTINATIONS.some((d) => d.id === x.destId)));
        const date = new Date(p.date);
        if (date >= today()) setStartDate(date);
      }
    }).catch(() => undefined).finally(() => setLoaded(true));
  }, []);

  // "Add to a trip" from a place's page.
  useEffect(() => {
    const id = params.add;
    if (!loaded || !id || !DESTINATIONS.some((d) => d.id === id)) return;
    setStops((cur) => (cur.some((x) => x.destId === id) ? cur : [...cur, { destId: id, nights: 2 }]));
    router.setParams({ add: undefined });
  }, [loaded, params.add]);

  // Every change is kept, so the plan is still there next time.
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify({ start, vehicleId, people, style, returnHome, stops, date: startDate.toISOString() })).catch(() => undefined);
  }, [loaded, start, startDate, vehicleId, people, style, returnHome, stops]);

  const vehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0];
  const plan = useMemo(() => buildPlan({ start, stops, returnHome, vehicle, startDate, people, style, destinations: DESTINATIONS, stays: STAYS, tours: TOURS }), [start, stops, returnHome, vehicle, startDate, people, style]);

  const update = (i: number, patch: Partial<Stop>) => setStops(stops.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const move = (i: number, dir: -1 | 1) => { const n = [...stops]; [n[i], n[i + dir]] = [n[i + dir], n[i]]; setStops(n); };
  const moveDate = (days: number) => { const d = addDays(startDate, days); if (d >= today()) setStartDate(d); };
  const startNode = nodeById(start)!;

  const openInMaps = () => {
    const pts = plan.segments.map((g) => `${g.d.coordinates.lat},${g.d.coordinates.lng}`);
    const home = `${startNode.lat},${startNode.lng}`;
    const dest = returnHome ? home : pts[pts.length - 1];
    const way = (returnHome ? pts : pts.slice(0, -1)).slice(0, 9).join("%7C");
    openUrl(`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${home}&destination=${dest}${way ? `&waypoints=${way}` : ""}`);
  };
  const share = () => Share.share({
    message: [`My Zambia trip from ${startNode.name}, ${fmtDate(startDate)} (${plan.totalDays} days)`,
      ...plan.segments.map((g, i) => `${i + 1}. ${g.d.name}: ${fmtDate(g.arrive)}, ${g.stop.nights} night(s)`),
      `Distance ${Math.round(plan.km)} km · fuel about ${formatZMW(plan.fuelCost)} · stays about ${formatZMW(plan.stayCost)}`].join("\n"),
  }).catch(() => undefined);

  return (
    <Page>
      <Stack.Screen options={{ title: "Trip planner" }} />
      <Title eyebrow="Planner" title="Plan your trip" intro="Choose your stops and nights. We'll work out the route, driving days, fuel, season warnings and a rough budget." />

      <View style={{ padding: 16, gap: 10 }}>
        <Text style={lbl}>Starting from</Text>
        <Pressable onPress={() => setPicking("start")} style={box}><Text style={val}>{startNode.name}</Text><Text style={{ color: colors.faint }}>▾</Text></Pressable>

        <Text style={lbl}>Start date</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Step label="−7" onPress={() => moveDate(-7)} /><Step label="−1" onPress={() => moveDate(-1)} />
          <Text style={[val, { flex: 1, textAlign: "center" }]}>{fmtDate(startDate)} {startDate.getFullYear()}</Text>
          <Step label="+1" onPress={() => moveDate(1)} /><Step label="+7" onPress={() => moveDate(7)} />
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={val}>Travellers</Text>
          <Counter value={people} onChange={setPeople} max={30} />
        </View>

        <Text style={lbl}>Vehicle</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {VEHICLES.map((v) => <Chip key={v.id} label={v.label.split(" (")[0]} active={v.id === vehicleId} onPress={() => setVehicleId(v.id)} />)}
        </ScrollView>

        <Text style={lbl}>Stay style</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {(["budget", "mid", "luxury"] as Tier[]).map((t) => <Chip key={t} label={t === "mid" ? "Mid-range" : t[0].toUpperCase() + t.slice(1)} active={style === t} onPress={() => setStyle(t)} />)}
        </View>

        <Text style={[s.h2, { marginTop: 8 }]}>Stops</Text>
        {stops.map((st, i) => (
          <View key={`${st.destId}-${i}`} style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.card, padding: 10, gap: 8 }}>
            <Pressable onPress={() => setPicking(i)} style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
              <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.orange, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.white, fontWeight: "800", fontSize: 12 }}>{i + 1}</Text></View>
              <Text style={[val, { flex: 1 }]} numberOfLines={2}>{DESTINATIONS.find((d) => d.id === st.destId)?.name}</Text>
              <Text style={{ color: colors.faint }}>▾</Text>
            </Pressable>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Counter value={st.nights} onChange={(n) => update(i, { nights: n })} max={30} suffix={st.nights === 1 ? "night" : "nights"} />
              <View style={{ flex: 1 }} />
              <Step label="▲" disabled={i === 0} onPress={() => move(i, -1)} />
              <Step label="▼" disabled={i === stops.length - 1} onPress={() => move(i, 1)} />
              <Step label="✕" onPress={() => setStops(stops.filter((_, j) => j !== i))} />
            </View>
          </View>
        ))}
        <Button kind="ghost" label="+ Add a stop" onPress={() => setPicking("new")} />
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={val}>Return to start</Text>
          <Switch value={returnHome} onValueChange={setReturnHome} trackColor={{ true: colors.green, false: colors.border }} thumbColor={colors.white} />
        </View>
      </View>

      {stops.length === 0 ? (
        <Text style={[s.cardSub, { textAlign: "center", padding: 16 }]}>Add your first stop to start planning.</Text>
      ) : (
        <View style={{ paddingHorizontal: 16, gap: 12 }}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <Stat label="Days" value={`${plan.totalDays}`} /><Stat label="Distance" value={`${Math.round(plan.km)} km`} />
            <Stat label="Fuel" value={formatZMW(plan.fuelCost)} /><Stat label="Stays (est.)" value={formatZMW(plan.stayCost)} />
          </View>
          <Text style={s.cardSub}>About {formatZMW(plan.fuelCost + plan.stayCost)} for fuel and accommodation for {people} {people === 1 ? "traveller" : "travellers"}. Park fees, food and activities are extra. Prices are demo placeholders.</Text>
          {plan.tripRainy && <Warn text="Your trip starts in the rainy season (Nov–Apr). We've avoided dry-season-only tracks where possible. Some parks and camps may be closed, so check before you travel." />}

          {plan.segments.map((g, i) => {
            const price = g.pick?.priceFrom ? describePrice(g.pick.priceFrom) : null;
            return (
              <View key={i} style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.card, padding: 14, gap: 6 }}>
                {g.hop.route && g.hop.route.km > 0 && <Text style={s.cardSub}>🚗 Drive {Math.round(g.hop.route.km)} km, about {formatHours(g.hop.route.hours)}{g.driveDays > 1 ? ` (split over ${g.driveDays} days)` : ""}</Text>}
                <Text style={s.province}>{fmtDate(g.arrive).toUpperCase()} – {fmtDate(g.leave).toUpperCase()} · {g.stop.nights} {g.stop.nights === 1 ? "NIGHT" : "NIGHTS"}</Text>
                <Pressable onPress={() => router.push(`/destinations/${g.d.slug}`)}><Text style={s.cardTitle}>{g.d.icon} {g.d.name}</Text></Pressable>
                {g.rainy && g.d.rainySeason !== "open" && <Warn text={`Rainy season: access is ${g.d.rainySeason}. ${g.d.rainyNote ?? ""}`} />}
                {g.pick && price ? <Text style={{ fontSize: 14, color: colors.text }}>🛏️ {g.pick.name} · <Text style={{ fontWeight: "700" }}>{price.primary}</Text></Text> : <Text style={s.cardSub}>No stays listed here yet.</Text>}
                {g.things.slice(0, 3).map((t) => <Text key={t.id} style={{ fontSize: 13, color: colors.muted }}>• {t.name}</Text>)}
              </View>
            );
          })}
          {plan.finalHop?.route && plan.finalHop.route.km > 0 && <Text style={s.cardSub}>🏁 {fmtDate(addDays(startDate, plan.totalDays - 1))}: drive home, {Math.round(plan.finalHop.route.km)} km, about {formatHours(plan.finalHop.route.hours)}.</Text>}
          <Button label="Open whole trip in Google Maps" onPress={openInMaps} />
          <Button kind="ghost" label="Share this plan" onPress={share} />
        </View>
      )}

      <PlacePicker visible={picking !== null} title={picking === "start" ? "Start from" : "Choose a place"} items={picking === "start" ? NODE_ITEMS : DESTINATION_ITEMS} onClose={() => setPicking(null)}
        onPick={(id) => {
          if (picking === "start") setStart(id);
          else if (picking === "new") setStops([...stops, { destId: id, nights: 2 }]);
          else if (typeof picking === "number") update(picking, { destId: id });
          setPicking(null);
        }} />
    </Page>
  );
}

const lbl = { fontSize: 12, fontWeight: "700" as const, letterSpacing: 0.5, color: colors.muted, textTransform: "uppercase" as const };
const val = { fontSize: 15, fontWeight: "600" as const, color: colors.ink };
const box = { flexDirection: "row" as const, justifyContent: "space-between" as const, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11 };

const Step = ({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) => (
  <Pressable onPress={onPress} disabled={disabled} hitSlop={4} style={{ minWidth: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center", opacity: disabled ? 0.3 : 1 }}>
    <Text style={val}>{label}</Text>
  </Pressable>
);
const Counter = ({ value, onChange, max, suffix }: { value: number; onChange: (n: number) => void; max: number; suffix?: string }) => (
  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
    <Step label="−" disabled={value <= 1} onPress={() => onChange(value - 1)} />
    <Text style={[val, { minWidth: 24, textAlign: "center" }]}>{value}{suffix ? ` ${suffix}` : ""}</Text>
    <Step label="+" disabled={value >= max} onPress={() => onChange(value + 1)} />
  </View>
);
const Stat = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flexBasis: "47%", flexGrow: 1, padding: 10, borderRadius: 12, backgroundColor: colors.greenLight }}>
    <Text style={{ fontSize: 11, color: colors.muted, fontWeight: "700" }}>{label.toUpperCase()}</Text>
    <Text style={{ fontSize: 17, fontWeight: "800", color: colors.greenDark }}>{value}</Text>
  </View>
);
const Warn = ({ text }: { text: string }) => (
  <View style={{ padding: 10, borderRadius: 12, backgroundColor: colors.orangeLight }}><Text style={{ fontSize: 13, lineHeight: 19, color: colors.orangeDark }}>🌧️ {text}</Text></View>
);
