import { Stack } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { CONTACT_GROUPS } from "@/data/contacts";
import { Page, Title, s } from "~/components/ui";
import { openUrl } from "~/lib/maps";
import { colors, radius } from "~/theme";

export default function Contacts() {
  return (
    <Page>
      <Stack.Screen options={{ title: "Important contacts" }} />
      <Title eyebrow="Planner" title="Important contacts" intro="Tap a number to open your phone's dialler. Numbers come from published sources and have not been test-called, so please confirm them." />
      {CONTACT_GROUPS.map((g) => (
        <View key={g.title} style={{ marginTop: 20, paddingHorizontal: 16, gap: 10 }}>
          <Text style={s.h2}>{g.title}</Text>
          {g.note && <View style={{ padding: 10, borderRadius: 12, backgroundColor: colors.orangeLight }}><Text style={{ fontSize: 13, color: colors.orangeDark, lineHeight: 19 }}>{g.note}</Text></View>}
          {g.contacts.map((c) => (
            <View key={c.name} style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.card, padding: 14 }}>
              <Pressable onPress={() => openUrl(`tel:${c.dial}`)} accessibilityRole="button" accessibilityLabel={`Call ${c.name}, ${c.number}`}>
                <Text style={s.cardTitle}>{c.name}</Text>
                <Text style={{ fontSize: 24, fontWeight: "800", color: colors.green, marginTop: 2 }}>📞 {c.number}</Text>
              </Pressable>
              {c.note && <Text style={[s.cardSub, { marginTop: 4 }]}>{c.note}</Text>}
              <Pressable onPress={() => openUrl(c.sourceUrl)}><Text style={{ fontSize: 12, color: colors.faint, marginTop: 6 }}>Source ↗</Text></Pressable>
            </View>
          ))}
        </View>
      ))}
    </Page>
  );
}
