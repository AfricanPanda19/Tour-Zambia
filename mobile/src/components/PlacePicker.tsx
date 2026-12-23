import { useState } from "react";
import { FlatList, Modal, Pressable, SafeAreaView, Text, TextInput, View } from "react-native";
import { colors } from "~/theme";
import { s } from "./ui";

export interface PickItem { id: string; name: string; detail: string }

export const inputStyle = { borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11, fontSize: 15, color: colors.ink };

/** Full-screen searchable list. */
export function PlacePicker({ visible, title, items, onClose, onPick }: { visible: boolean; title: string; items: PickItem[]; onClose: () => void; onPick: (id: string) => void }) {
  const [q, setQ] = useState("");
  const list = items.filter((n) => n.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <View style={{ padding: 16, gap: 10 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={s.h2}>{title}</Text>
            <Pressable onPress={() => { setQ(""); onClose(); }} hitSlop={10}><Text style={s.link}>Close</Text></Pressable>
          </View>
          <TextInput value={q} onChangeText={setQ} placeholder="Search" placeholderTextColor={colors.faint} autoFocus style={inputStyle} />
        </View>
        <FlatList data={list} keyExtractor={(n) => n.id} keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable onPress={() => { setQ(""); onPick(item.id); }} style={{ paddingHorizontal: 16, paddingVertical: 13, borderTopWidth: 1, borderTopColor: colors.border }}>
              <Text style={{ fontSize: 15, color: colors.ink, fontWeight: "600" }}>{item.name}</Text>
              <Text style={{ fontSize: 12, color: colors.muted }}>{item.detail}</Text>
            </Pressable>
          )} />
      </SafeAreaView>
    </Modal>
  );
}
