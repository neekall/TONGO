export const colors = {
  primary: {
    blue: "#00C6FF",
    purple: "#7C3AED",
    deepBlue: "#1A237E",
    pink: "#FF4DBD",
    indigo: "#5B5CF6",
  },
  semantic: {
    success: "#22C55E",
    warning: "#FACC15",
    streak: "#FF8A00",
    error: "#EF4444",
    info: "#3882F6",
  },
  neutral: {
    textPrimary: "#0D132B",
    textSecondary: "#64748B",
    border: "#E2E8F0",
    surface: "#F8FAFC",
    background: "#FFFFFF",
  },
} as const;

export const gradients = {
  brand: ["#00C6FF", "#7C3AED"],
  purple: ["#7C3AED", "#A855F7"],
  blue: ["#00C6FF", "#5B5CF6"],
  pink: ["#FF4DBD", "#FF7EB7"],
} as const;
