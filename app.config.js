import "dotenv/config";

export default {
  expo: {
    name: "Task Manager",
    slug: "task-manager-mobile",
    version: "1.0.0",
    orientation: "portrait",
    scheme: "taskmanager",
    userInterfaceStyle: "light",
    icon: "./assets/icon.png",
    splash: {
      backgroundColor: "#3b6fed",
    },
    ios: {
      supportsTablet: false,
      bundleIdentifier: "com.yourname.taskmanager",
    },
    android: {
      adaptiveIcon: {
        backgroundColor: "#3b6fed",
      },
      package: "com.yourname.taskmanager",
    },
    plugins: ["expo-router"],
    extra: {
      // Set EXPO_PUBLIC_API_URL in .env to override
      apiUrl: process.env.EXPO_PUBLIC_API_URL || "https://task-manager-120m.onrender.com/api",
    },
  },
};
