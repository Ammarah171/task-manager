// src/components/FilterTabs.jsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, spacing, radius } from "../theme";

const FILTERS = ["All", "To Do", "In Progress", "Done"];

export default function FilterTabs({ active, onChange, counts }) {
  return (
    <View style={styles.wrapper}>
      {FILTERS.map((f) => (
        <TouchableOpacity
          key={f}
          style={[styles.tab, active === f && styles.tabActive]}
          onPress={() => onChange(f)}
        >
          <Text style={[styles.tabText, active === f && styles.tabTextActive]}>
            {f}
          </Text>
          <View style={[styles.count, active === f && styles.countActive]}>
            <Text style={[styles.countText, active === f && styles.countTextActive]}>
              {counts[f] ?? 0}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary,
    gap: spacing.xs,
  },
  tab: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: "rgba(255,255,255,0.15)",
    gap: 2,
  },
  tabActive: {
    backgroundColor: "#fff",
  },
  tabText: {
    fontSize: 11,
    fontWeight: "600",
    color: "rgba(255,255,255,0.85)",
  },
  tabTextActive: { color: colors.primary },
  count: {
    borderRadius: radius.full,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 20,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  countActive: { backgroundColor: colors.primary },
  countText: { fontSize: 11, fontWeight: "700", color: "#fff" },
  countTextActive: { color: "#fff" },
});