// src/components/TaskCard.jsx
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { colors, spacing, radius, statusColors } from "../theme";

const STATUSES = ["To Do", "In Progress", "Done"];

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const sc = statusColors(task.status);

  function confirmDelete() {
    Alert.alert(
      "Delete Task",
      `Are you sure you want to delete "${task.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => onDelete(task.id) },
      ]
    );
  }

  function cycleStatus() {
    const currentIndex = STATUSES.indexOf(task.status);
    const nextStatus = STATUSES[(currentIndex + 1) % STATUSES.length];
    onStatusChange(task.id, nextStatus);
  }

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.taskTitle} numberOfLines={2}>{task.title}</Text>
        <TouchableOpacity onPress={confirmDelete} style={styles.deleteBtn} hitSlop={8}>
          <Text style={styles.deleteBtnText}>🗑</Text>
        </TouchableOpacity>
      </View>

      {!!task.description && (
        <Text style={styles.description} numberOfLines={3}>{task.description}</Text>
      )}

      <View style={styles.bottomRow}>
        <TouchableOpacity
          style={[styles.statusBadge, { backgroundColor: sc.bg }]}
          onPress={cycleStatus}
          activeOpacity={0.7}
        >
          <Text style={[styles.statusText, { color: sc.text }]}>{task.status}</Text>
          <Text style={[styles.statusArrow, { color: sc.text }]}>›</Text>
        </TouchableOpacity>

        <Text style={styles.dateText}>
          {new Date(task.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  taskTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: colors.textPrimary,
    lineHeight: 22,
  },
  deleteBtn: { padding: 2 },
  deleteBtnText: { fontSize: 17 },
  description: {
    marginTop: spacing.xs,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.md,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  statusArrow: {
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 16,
  },
  dateText: {
    fontSize: 12,
    color: colors.textMuted,
  },
});
