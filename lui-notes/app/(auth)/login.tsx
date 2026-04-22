// app/(auth)/login.tsx
import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useAuth } from "../../hooks/useAuth";
import { TextInput } from "../../src/components/TextInput";
import { PasswordInput } from "../../src/components/PasswordInput";
import { ErrorMessage } from "../../src/components/ErrorMessage";
import { WarningMessage } from "@/components/WarningMessage";

// ============================================================================
// Login Screen Component
// ============================================================================

export default function LoginScreen() {
  // State Management
  // --------------------------------------------------------------------------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const {
    isLoading,
    errors,
    loginError,
    signIn,
    validateLoginEmail,
    validateLoginPassword,
    markTouched,
    shouldShowError,
    clearLoginError,
  } = useAuth();

  // Event Handlers
  // --------------------------------------------------------------------------

  const handleLogin = async () => {
    clearLoginError();
    markTouched("email");
    markTouched("password");
    await signIn(email, password);
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  // Render
  // --------------------------------------------------------------------------

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <SafeAreaView className="flex-1 bg-black">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <View className="flex-1 px-6 justify-center">
            {/* Logo Section */}
            <View className="items-center mb-12">
              <View className="w-20 h-20 rounded-3xl bg-white items-center justify-center">
                <Text className="text-black font-bold text-3xl">^o^</Text>
              </View>
              <Text className="text-white text-3xl font-bold mt-4">Notes</Text>
            </View>

            {/* Login Form Section */}
            <View className="space-y-4">
              {/* Email Input */}
              <TextInput
                label="Email"
                placeholder="Email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (text) validateLoginEmail(text);
                  clearLoginError();
                }}
                onBlur={() => {
                  markTouched("email");
                  validateLoginEmail(email);
                }}
                autoCapitalize="none"
                keyboardType="email-address"
                error={errors.email}
                showError={shouldShowError("email")}
                returnKeyType="next"
              />

              {/* Password Input */}
              <PasswordInput
                placeholder="Password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (text) validateLoginPassword(text);
                  clearLoginError();
                }}
                onBlur={() => {
                  markTouched("password");
                  validateLoginPassword(password);
                }}
                error={errors.password}
                showError={shouldShowError("password")}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />

              {/* Warning Message for Unverified Email */}
              {loginError?.type === "unverified" && (
                <WarningMessage
                  message={loginError.message}
                  onPress={() =>
                    router.push({
                      pathname: "/(auth)/verify-email",
                      params: { email: email },
                    })
                  }
                  buttonText="Verify Email Now"
                />
              )}

              {/* Regular Error Message */}
              {loginError && loginError.type !== "unverified" && (
                <ErrorMessage
                  message={loginError.message}
                  icon="alert-circle"
                  onDismiss={clearLoginError}
                />
              )}

              {/* Login Button */}
              <Pressable
                onPress={handleLogin}
                disabled={isLoading}
                className="mt-10 py-3 rounded-xl bg-white"
              >
                {isLoading ? (
                  <ActivityIndicator color="black" />
                ) : (
                  <Text className="text-center font-semibold text-base text-black">
                    Log in
                  </Text>
                )}
              </Pressable>
            </View>

            {/* Sign Up Link */}
            <View className="flex-row justify-center mt-8 pt-4">
              <Text className="text-zinc-500">Don't have an account? </Text>
              <Pressable onPress={() => router.push("/(auth)/signup")}>
                <Text className="text-white font-semibold">Sign up</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}