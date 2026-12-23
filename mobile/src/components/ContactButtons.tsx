import { Text, View } from "react-native";
import type { Contact } from "@/lib/types";
import { openUrl } from "~/lib/maps";
import { Button, s } from "./ui";

/** Call / WhatsApp / email / website buttons for whatever a provider has. */
export function ContactButtons({ contact }: { contact: Contact }) {
  const actions = [
    contact.phone && { label: "Call", url: `tel:${contact.phone.replace(/\s/g, "")}` },
    contact.whatsapp && { label: "WhatsApp", url: `https://wa.me/${contact.whatsapp}` },
    contact.email && { label: "Email", url: `mailto:${contact.email}` },
    contact.website && { label: "Website", url: contact.website },
  ].filter((x): x is { label: string; url: string } => !!x);
  if (!actions.length) return <Text style={[s.cardSub, { marginTop: 8, fontStyle: "italic" }]}>Contact details coming soon.</Text>;
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
      {actions.map((a) => <Button key={a.label} kind="ghost" label={a.label} onPress={() => openUrl(a.url)} />)}
    </View>
  );
}
