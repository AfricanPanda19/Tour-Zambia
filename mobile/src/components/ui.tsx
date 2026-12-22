import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { Destination } from "@/lib/types";
import { photoFor } from "~/lib/repo";
import { colors, radius, shadow } from "~/theme";

/** A scrolling page. `top` adds space for the status bar on screens without a header. */
export function Page({ children, top = false, style }: { children: ReactNode; top?: boolean; style?: ViewStyle }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.white }} contentContainerStyle={[{ paddingTop: top ? insets.top + 8 : 12, paddingBottom: 32 }, style]} keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

export const Section = ({ title, action, children }: { title: string; action?: { label: string; onPress: () => void }; children: ReactNode }) => (
  <View style={{ marginTop: 24 }}>
    <View style={s.sectionHead}>
      <Text style={s.h2}>{title}</Text>
      {action && <Pressable onPress={action.onPress} hitSlop={8}><Text style={s.link}>{action.label}</Text></Pressable>}
    </View>
    {children}
  </View>
);

export const Title = ({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) => (
  <View style={{ paddingHorizontal: 16 }}>
    {eyebrow && <Text style={s.eyebrow}>{eyebrow.toUpperCase()}</Text>}
    <Text style={s.h1}>{title}</Text>
    {intro && <Text style={s.intro}>{intro}</Text>}
  </View>
);

export function Chip({ label, active, onPress, icon }: { label: string; active?: boolean; onPress?: () => void; icon?: string }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, active && s.chipOn]} accessibilityRole="button" accessibilityState={{ selected: !!active }}>
      <Text style={[s.chipText, active && { color: colors.white }]}>{icon ? `${icon} ` : ""}{label}</Text>
    </Pressable>
  );
}

export const Button = ({ label, onPress, kind = "primary" }: { label: string; onPress: () => void; kind?: "primary" | "ghost" | "accent" }) => (
  <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [s.btn, kind === "primary" && { backgroundColor: colors.green }, kind === "accent" && { backgroundColor: colors.orange }, kind === "ghost" && s.btnGhost, pressed && { opacity: 0.85 }]}>
    <Text style={[s.btnText, kind === "ghost" && { color: colors.ink }]}>{label}</Text>
  </Pressable>
);

/** Photo when there is one, else a gradient with the place's emoji. */
export function Visual({ d, height, rounded = true }: { d: Destination; height: number; rounded?: boolean }) {
  const photo = photoFor(d);
  const corners = rounded ? { borderTopLeftRadius: radius.card, borderTopRightRadius: radius.card } : null;
  if (photo) return <Image source={photo} contentFit="cover" transition={150} accessibilityLabel={d.name} style={[{ height, width: "100%" }, corners]} />;
  return (
    <LinearGradient colors={d.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[{ height, width: "100%", alignItems: "center", justifyContent: "center" }, corners]}>
      <Text style={{ fontSize: 44 }}>{d.icon}</Text>
    </LinearGradient>
  );
}

export function DestinationCard({ d, width }: { d: Destination; width?: number }) {
  return (
    <Pressable onPress={() => router.push(`/destinations/${d.slug}`)} style={({ pressed }) => [s.card, width ? { width } : { flex: 1 }, pressed && { opacity: 0.9 }]} accessibilityRole="link">
      <View>
        <Visual d={d} height={width ? 110 : 104} />
        {d.significance === "major" && <View style={s.badge}><Text style={s.badgeText}>★ MAJOR</Text></View>}
      </View>
      <View style={{ padding: 12 }}>
        <Text style={s.province}>{d.province.toUpperCase()} PROVINCE</Text>
        <Text style={s.cardTitle} numberOfLines={2}>{d.name}</Text>
        <Text style={s.cardSub} numberOfLines={2}>{d.tagline}</Text>
      </View>
    </Pressable>
  );
}

/** Two cards per row. */
export function Grid({ items }: { items: Destination[] }) {
  const rows: Destination[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return (
    <View style={{ paddingHorizontal: 16, gap: 12 }}>
      {rows.map((r) => (
        <View key={r[0].id} style={{ flexDirection: "row", gap: 12 }}>
          {r.map((d) => <DestinationCard key={d.id} d={d} />)}
          {r.length === 1 && <View style={{ flex: 1 }} />}
        </View>
      ))}
    </View>
  );
}

export const s = StyleSheet.create({
  h1: { fontSize: 26, fontWeight: "800", color: colors.ink, marginTop: 2 },
  h2: { fontSize: 18, fontWeight: "800", color: colors.ink },
  eyebrow: { fontSize: 12, fontWeight: "700", letterSpacing: 1, color: colors.orange },
  intro: { fontSize: 15, lineHeight: 22, color: colors.muted, marginTop: 6 },
  link: { fontSize: 14, fontWeight: "700", color: colors.green },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", paddingHorizontal: 16, marginBottom: 10 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white },
  chipOn: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { fontSize: 14, fontWeight: "600", color: colors.text },
  btn: { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 20, paddingVertical: 12, borderRadius: radius.pill },
  btnGhost: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  btnText: { color: colors.white, fontSize: 15, fontWeight: "700" },
  card: { backgroundColor: colors.white, borderRadius: radius.card, borderWidth: 1, borderColor: "#f3f4f6", overflow: "hidden", ...shadow },
  cardTitle: { fontSize: 15, fontWeight: "800", color: colors.ink, marginTop: 2 },
  cardSub: { fontSize: 13, color: colors.muted, marginTop: 3 },
  province: { fontSize: 10.5, fontWeight: "700", letterSpacing: 0.6, color: colors.orange },
  badge: { position: "absolute", left: 8, top: 8, backgroundColor: "rgba(255,255,255,0.92)", borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 10, fontWeight: "800", color: colors.orangeDark },
});
