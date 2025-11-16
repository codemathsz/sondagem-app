
import { AuthProvider } from "@/contexts/AuthContext";
import { Routes } from "@/routes";
import { StatusBar } from "react-native";

export default function App() {
  return (
    <AuthProvider>
      <Routes />
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
    </AuthProvider>
  );
}