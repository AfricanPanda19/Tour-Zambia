import { Stack, router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { OPERATORS, TOURS } from "@/data/tours";
import { describePrice } from "@/lib/currency";
import { ContactButtons } from "~/components/ContactButtons";
import { Page, Title, s } from "~/components/ui";
import { destinationById } from "~/lib/repo";
import { colors, radius } from "~/theme";

const SORTED = [...OPERATORS].sort((a, b) => a.name.localeCompare(b.name));

export default function Operators() {
  return (
    <Page>
      <Stack.Screen options={{ title: "Tour operators" }} />
      <Title eyebrow="Planner" title="Tour operators" intro="Zambian tour operators and what they run. Demo listings: details are not yet verified." />
      <View style={{ padding: 16, gap: 12 }}>
        {SORTED.map((o) => {
          const place = destinationById(o.destinationId);
          return (
            <View key={o.id} style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.card, padding: 14 }}>
              <Text style={s.cardTitle}>{o.name}</Text>
              {place && <Pressable onPress={() => router.push(`/destinations/${place.slug}`)}><Text style={[s.link, { fontSize: 13, marginTop: 2 }]}>{place.name}</Text></Pressable>}
              <Text style={{ fontSize: 14, color: colors.text, marginTop: 6, lineHeight: 20 }}>{o.summary}</Text>
              {TOURS.filter((t) => t.operatorId === o.id).map((t) => (
                <Text key={t.id} style={[s.cardSub, { marginTop: 6 }]}>• {t.name}, from {describePrice(t.price).primary}</Text>
              ))}
              <ContactButtons contact={o.contact} />
            </View>
          );
        })}
      </View>
    </Page>
  );
}
