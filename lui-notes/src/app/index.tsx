// app/index.tsx
import { Redirect } from "expo-router";
import { useAuth } from "../../hooks/useAuth";

export default function Index() {
  const { session, isInitialLoading } = useAuth();

  if (isInitialLoading) return null;

  if (session) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/(auth)/login" />;
}
