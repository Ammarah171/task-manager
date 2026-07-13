// src/theme.js
export const colors = {
  primary: "#3b6fed",
  primaryDark: "#2a56d4",
  background: "#f4f5f7",
  surface: "#ffffff",
  border: "#e2e5ea",
  textPrimary: "#1f2430",
  textSecondary: "#5b6270",
  textMuted: "#9aa0ad",
  error: "#c0392b",
  errorBg: "#fdeaea",
  deleteBg: "#fdeaea",
  deleteText: "#c0392b",
  todo: { bg: "#f0e6ff", text: "#6b2fd6" },
  inProgress: { bg: "#E3F2FD", text: "#0D47A1" },
  done: { bg: "#dcf6e3", text: "#1d8a4a" },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  full: 999,
};

export function statusColors(status) {
  if (status === "In Progress") return colors.inProgress;
  if (status === "Done") return colors.done;
  return colors.todo;
}
