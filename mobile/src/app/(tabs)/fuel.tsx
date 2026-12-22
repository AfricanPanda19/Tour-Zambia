import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Modal, Pressable, SafeAreaView, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { NODES } from "@/data/roads";
import { fuelPrice, VEHICLES } from "@/lib/config";
import { formatZMW } from "@/lib/currency";
import { estimateFuel, findRoute, formatHours, isRainyMonth } from "@/lib/routing";
import { Button, Chip, Page, Title, s } from "~/components/ui";
import { navigateTo } from "~/lib/maps";
import { colors, radius } from "~/theme";

const SORTED = [...NODES].sort((a, b) => a.name.localeCompare(b.name));
const nodeName = (id: string) => NODES.find((n) => n.id === id)?.name ?? id;
const SURFACE = { tar: "Tar", gravel: "Gravel", "4x4": "4×4 track" } as const;

export default function Fuel() {
  const params = useLocalSearchParams<{ from?: string; to?: string }>();
  const [from, setFrom] = useState(NODES.some((n) => n.id === params.from) ? params.from! : "lusaka");
  const [to, setTo] = useState(NODES.some((n) => n.id === params.to) ? params.to! : "livingstone");
  // Opening the tab from a place's page ("Fuel cost from Lusaka") passes a new destination.
  const [seen, setSeen] = useState(params.to);
  if (params.to !== seen) { setSeen(params.to); if (params.to && NODES.some((n) => n.id === params.to)) { setFrom("lusaka"); setTo(params.to); } }
  const [vehicleId, setVehicleId] = useState("sedan");
  const [override, setOverride] = useState("");
  const [roundTrip, setRoundTrip] = useState(false);
  const [avoidSeasonal, setAvoidSeasonal] = useState(isRainyMonth(new Date().getMonth() + 1));
  const [picking, setPicking] = useState<null | "from" | "to">(null);
  const vehicle = VEHICLES.find((v) => v.id === vehicleId)!;

  const result = useMemo(() => {
    const route = findRoute(from, to, avoidSeasonal) ?? (avoidSeasonal ? findRoute(from, to, false) : null);
    if (!route) return null;
    const price = parseFloat(override.replace(",", "."));
    const est = estimateFuel(route, { litresPer100km: vehicle.litresPer100km, fuel: vehicle.fuel, tankLitres: vehicle.tankLitres, priceOverride: price > 0 ? price : undefined });
    const k = roundTrip ? 2 : 1;
    return { route, est, km: route.km * k, hours: route.hours * k, litres: est.litres * k, cost: est.cost * k };
  }, [from, to, avoidSeasonal, vehicle, override, roundTrip]);

  const fromNode = NODES.find((n) => n.id === from)!;
  const toNode = NODES.find((n) => n.id === to)!;

  return (
    <Page top>
      <Title eyebrow="Plan" title="Fuel calculator" intro="Work out distance, drive time and fuel cost between towns and destinations, in Kwacha." />
      <View style={{ padding: 16, gap: 12 }}>
        <Field label="From" value={nodeName(from)} onPress={() => setPicking("from")} />
        <Field label="To" value={nodeName(to)} onPress={() => setPicking("to")} />
        <Button kind="ghost" label="⇅  Swap" onPress={() => { setFrom(to); setTo(from); }} />

        <Text style={lbl}>Vehicle</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {VEHICLES.map((v) => <Chip key={v.id} label={v.label.split(" (")[0]} active={v.id === vehicleId} onPress={() => setVehicleId(v.id)} />)}
        </ScrollView>
        <Text style={{ fontSize: 13, color: colors.muted }}>{vehicle.litresPer100km} L/100 km · {vehicle.fuel} · {vehicle.tankLitres} L tank · about {formatZMW(fuelPrice(vehicle.fuel, fromNode.province))}/L in {fromNode.province}</Text>

        <Text style={lbl}>Fuel price per litre (optional)</Text>
        <TextInput value={override} onChangeText={setOverride} keyboardType="decimal-pad" placeholder="Leave blank to use typical prices" placeholderTextColor={colors.faint} style={input} />

        <Row label="Round trip" value={roundTrip} onChange={setRoundTrip} />
        <Row label="Avoid wet-season-only tracks" value={avoidSeasonal} onChange={setAvoidSeasonal} />
      </View>

      {result ? (
        <View style={{ marginHorizontal: 16, padding: 16, borderRadius: radius.card, backgroundColor: colors.greenLight, gap: 12 }}>
          <Text style={{ fontSize: 13, fontWeight: "700", color: colors.greenDark }}>ESTIMATED FUEL COST{roundTrip ? " (ROUND TRIP)" : ""}</Text>
          <Text style={{ fontSize: 36, fontWeight: "800", color: colors.greenDark }}>{formatZMW(result.cost)}</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Stat label="Distance" value={`${Math.round(result.km)} km`} />
            <Stat label="Driving" value={formatHours(result.hours)} />
            <Stat label="Fuel" value={`${Math.round(result.litres)} L`} />
          </View>
          {result.est.rangeWarning && <Warn text={`Fuel stops are far apart on this route. The longest stretch is about ${Math.round(result.est.longestDryStretchKm)} km and this vehicle's range is about ${Math.round(result.est.rangeKm)} km. Fill up whenever you can and carry spare fuel.`} />}
          {result.route.legs.some((l) => l.seasonal) && <Warn text="This route uses tracks that are only passable in the dry season." />}
          {result.est.bySurface.gravel + result.est.bySurface["4x4"] > 0 && <Text style={{ fontSize: 13, color: colors.text }}>Includes {Math.round(result.est.bySurface.gravel)} km of gravel and {Math.round(result.est.bySurface["4x4"])} km of 4×4 track, which use more fuel.</Text>}
          <Button label="Open route in Google Maps" onPress={() => navigateTo(toNode, fromNode)} />
        </View>
      ) : (
        <Warn text="We couldn't find a road route between those two places." margin />
      )}

      {result && result.route.legs.length > 0 && (
        <View style={{ margin: 16 }}>
          <Text style={[s.h2, { marginBottom: 8 }]}>Route</Text>
          {result.route.legs.map((l, i) => (
            <View key={i} style={{ flexDirection: "row", gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <Text style={{ width: 22, color: colors.faint, fontWeight: "700" }}>{i + 1}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: "700", color: colors.ink }}>{l.from.name} → {l.to.name}</Text>
                <Text style={{ fontSize: 12, color: colors.muted }}>{l.km} km · {SURFACE[l.surface]}{l.seasonal ? " · dry season only" : ""}{l.to.fuel ? " · ⛽ fuel" : ""}</Text>
                {l.note && <Text style={{ fontSize: 12, color: colors.muted }}>{l.note}</Text>}
              </View>
            </View>
          ))}
        </View>
      )}

      <PlacePicker visible={picking !== null} title={picking === "from" ? "Start from" : "Going to"} onClose={() => setPicking(null)}
        onPick={(id) => { (picking === "from" ? setFrom : setTo)(id); setPicking(null); }} />
    </Page>
  );
}

const lbl = { fontSize: 12, fontWeight: "700" as const, letterSpacing: 0.5, color: colors.muted, textTransform: "uppercase" as const };
const input = { borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11, fontSize: 15, color: colors.ink };

const Field = ({ label, value, onPress }: { label: string; value: string; onPress: () => void }) => (
  <View style={{ gap: 4 }}>
    <Text style={lbl}>{label}</Text>
    <Pressable onPress={onPress} accessibilityRole="button" style={[input, { flexDirection: "row", justifyContent: "space-between" }]}>
      <Text style={{ fontSize: 15, color: colors.ink, fontWeight: "600" }}>{value}</Text><Text style={{ color: colors.faint }}>▾</Text>
    </Pressable>
  </View>
);
const Row = ({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) => (
  <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
    <Text style={{ fontSize: 15, color: colors.ink }}>{label}</Text>
    <Switch value={value} onValueChange={onChange} trackColor={{ true: colors.green, false: colors.border }} thumbColor={colors.white} />
  </View>
);
const Stat = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flex: 1, padding: 10, borderRadius: 12, backgroundColor: colors.white }}>
    <Text style={{ fontSize: 11, color: colors.muted, fontWeight: "700" }}>{label.toUpperCase()}</Text>
    <Text style={{ fontSize: 16, fontWeight: "800", color: colors.ink, marginTop: 2 }}>{value}</Text>
  </View>
);
const Warn = ({ text, margin }: { text: string; margin?: boolean }) => (
  <View style={[{ padding: 12, borderRadius: 12, backgroundColor: colors.orangeLight }, margin && { margin: 16 }]}>
    <Text style={{ fontSize: 13, lineHeight: 19, color: colors.orangeDark }}>⚠️ {text}</Text>
  </View>
);

function PlacePicker({ visible, title, onClose, onPick }: { visible: boolean; title: string; onClose: () => void; onPick: (id: string) => void }) {
  const [q, setQ] = useState("");
  const list = SORTED.filter((n) => n.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <View style={{ padding: 16, gap: 10 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={s.h2}>{title}</Text>
            <Pressable onPress={onClose} hitSlop={10}><Text style={s.link}>Close</Text></Pressable>
          </View>
          <TextInput value={q} onChangeText={setQ} placeholder="Search towns and places" placeholderTextColor={colors.faint} autoFocus style={input} />
        </View>
        <FlatList data={list} keyExtractor={(n) => n.id} keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable onPress={() => { setQ(""); onPick(item.id); }} style={{ paddingHorizontal: 16, paddingVertical: 13, borderTopWidth: 1, borderTopColor: colors.border }}>
              <Text style={{ fontSize: 15, color: colors.ink, fontWeight: "600" }}>{item.name}</Text>
              <Text style={{ fontSize: 12, color: colors.muted }}>{item.province} Province{item.fuel ? " · ⛽ fuel" : ""}</Text>
            </Pressable>
          )} />
      </SafeAreaView>
    </Modal>
  );
}
