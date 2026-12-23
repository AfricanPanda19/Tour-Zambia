import { Stack } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { LOGISTICS } from "@/data/logistics";
import { SERVICE_LABEL } from "@/data/services";
import { describePrice } from "@/lib/currency";
import { ContactButtons } from "~/components/ContactButtons";
import { Chip, Page, Title, s } from "~/components/ui";
import { colors, radius } from "~/theme";

const SERVICES = [...new Set(LOGISTICS.flatMap((l) => l.services))];

export default function Transport() {
  const [service, setService] = useState<string | null>(null);
  const shown = LOGISTICS.filter((l) => !service || l.services.includes(service as never));
  return (
    <Page>
      <Stack.Screen options={{ title: "Transport providers" }} />
      <Title eyebrow="Planner" title="Transport providers" intro="Car and 4x4 hire, intercity buses, domestic flights, charters and transfers. Demo listings: details and prices are not yet verified." />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingVertical: 14 }}>
        <Chip label="All" active={!service} onPress={() => setService(null)} />
        {SERVICES.map((x) => <Chip key={x} label={SERVICE_LABEL[x]} active={service === x} onPress={() => setService(x)} />)}
      </ScrollView>
      <View style={{ paddingHorizontal: 16, gap: 12 }}>
        {shown.map((l) => {
          const price = l.priceFrom ? describePrice(l.priceFrom) : null;
          return (
            <View key={l.id} style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.card, padding: 14 }}>
              <Text style={s.province}>{l.services.map((x) => SERVICE_LABEL[x]).join(" · ").toUpperCase()}</Text>
              <Text style={s.cardTitle}>{l.name}</Text>
              <Text style={{ fontSize: 14, color: colors.text, marginTop: 6, lineHeight: 20 }}>{l.summary}</Text>
              <Text style={[s.cardSub, { marginTop: 8 }]}>{price ? `From ${price.primary}${price.secondary ? ` (${price.secondary})` : ""}` : "Price on request"}</Text>
              <ContactButtons contact={l.contact} />
            </View>
          );
        })}
      </View>
    </Page>
  );
}
