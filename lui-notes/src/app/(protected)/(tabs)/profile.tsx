// app/(protected)/(tabs)/profile.tsx
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useAuth } from "../../../../hooks/useAuth";
import { router } from "expo-router";
import { Ionicons, Feather } from "@expo/vector-icons";

// ===========================================================================
// Profile Screen Component
// ===========================================================================

export default function ProfileScreen() {
  // Hooks
  // -------------------------------------------------------------------------
  const { user, signOut, isLoading } = useAuth();

  // Loading State
  // -------------------------------------------------------------------------
  if (isLoading) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  // Not Logged In State
  // -------------------------------------------------------------------------
  if (!user) {
    return (
      <View className="flex-1 bg-black justify-center items-center p-6">
        {/* Avatar Icon */}
        <View className="w-20 h-20 rounded-full bg-zinc-800 items-center justify-center mb-4">
          <Ionicons name="person-outline" size={40} color="#71717a" />
        </View>

        {/* Message */}
        <Text className="text-white text-2xl font-bold mb-2">
          Not Logged In
        </Text>
        <Text className="text-zinc-400 text-center mb-8">
          Please log in to view your profile
        </Text>

        {/* Login Button */}
        <Pressable
          onPress={() => router.push("/(auth)/login")}
          className="bg-white py-3 px-8 rounded-xl flex-row items-center gap-2"
        >
          <Feather name="log-in" size={18} color="black" />
          <Text className="text-black font-semibold text-base">
            Go to Login
          </Text>
        </Pressable>
      </View>
    );
  }

  // Logged In State
  // -------------------------------------------------------------------------
  return (
    <View className="flex-1 bg-black">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card Section */}
        <View className="mx-4 mt-6 p-6">
          <View className="items-center">
            {/* Avatar */}
            <View className="relative">
              <View className="w-24 h-24 rounded-full bg-zinc-700 items-center justify-center">
                <Text className="text-white text-3xl font-bold">
                  {user?.email?.[0]?.toUpperCase() || "U"}
                </Text>
              </View>
            </View>

            {/* Username */}
            <Text className="text-white text-xl font-semibold mt-4">
              {user?.email?.split("@")[0] || "User"}
            </Text>

            {/* Email */}
            <Text className="text-zinc-500 text-sm mt-1">{user?.email}</Text>
          </View>
        </View>

        {/* Sign Out Button Section */}
        <View className="mx-4 mt-8 mb-8">
          <Pressable
            onPress={signOut}
            className="py-4 rounded-2xl flex-row items-center justify-center gap-3 border border-red-500/30 active:bg-red-500/5"
          >
            <Feather name="log-out" size={20} color="#ef4444" />
            <Text className="font-medium text-base text-red-500">Sign Out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}