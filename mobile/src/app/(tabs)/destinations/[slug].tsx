import { Stack, router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { DESTINATION_CATEGORIES, categoryBySlug, type CategoryInfo } from "@/data/categories";
import { Chip, Grid, Page, Section, Title, s } from "~/components/ui";
import { destinationBySlug, inCategory } from "~/lib/repo";
import PlaceDetail from "~/screens/PlaceDetail";

/** /destinations/<type> lists a destination type; /destinations/<place> shows one place (same addresses as the website). */
export default function DestinationRoute() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const category = categoryBySlug(slug);
  if (category) return <CategoryList c={category} />;
  const place = destinationBySlug(slug);
  if (place) return <PlaceDetail d={place} />;
  return (
    <Page>
      <Stack.Screen options={{ title: "Not found" }} />
      <Title title="We couldn't find that place" />
    </Page>
  );
}

function CategoryList({ c }: { c: CategoryInfo }) {
  const places = inCategory(c.id);
  const levelled = places.length > 0 && places.every((d) => d.significance);
  return (
    <Page>
      <Stack.Screen options={{ title: c.label }} />
      <Title eyebrow="Destinations" title={`${c.icon} ${c.label}`} intro={c.description} />
      <Text style={[s.cardSub, { paddingHorizontal: 16, marginTop: 12 }]}>{places.length} {places.length === 1 ? "destination" : "destinations"}</Text>
      {levelled ? (
        (["major", "minor"] as const).map((level) => {
          const group = places.filter((d) => d.significance === level);
          return group.length ? (
            <Section key={level} title={`${level === "major" ? "★ Major" : "Minor"} ${c.label.toLowerCase()} (${group.length})`}><Grid items={group} /></Section>
          ) : null;
        })
      ) : (
        <View style={{ marginTop: 12 }}><Grid items={places} /></View>
      )}
      <Section title="Other destination types">
        <View style={{ paddingHorizontal: 16, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {DESTINATION_CATEGORIES.filter((o) => o.id !== c.id).map((o) => (
            <Chip key={o.id} icon={o.icon} label={o.label} onPress={() => router.replace(`/destinations/${o.slug}`)} />
          ))}
        </View>
      </Section>
    </Page>
  );
}
