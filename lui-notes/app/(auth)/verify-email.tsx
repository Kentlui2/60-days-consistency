// app/(auth)/verify-email.tsx
import { useState, useEffect } from "react";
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
import { router, useLocalSearchParams } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { supabase } from "../../src/lib/supabase";
import { TextInput } from "../../src/components/TextInput";
import { ErrorMessage } from "../../src/components/ErrorMessage";
import { SuccessMessage } from "../../src/components/SuccessMessage";

// ============================================================================
// Verify Email Screen Component
// ============================================================================

export default function VerifyEmailScreen() {
  // State Management
  // --------------------------------------------------------------------------
  const { email: paramEmail } = useLocalSearchParams<{ email: string }>();
  const [email, setEmail] = useState(paramEmail || "");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  // Side Effects
  // --------------------------------------------------------------------------

  // Auto-send verification email when screen loads
  useEffect(() => {
    if (email && !success && !error) {
      handleResendVerification();
    }
  }, []);

  // Timer countdown effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (cooldown > 0) {
      timer = setTimeout(() => {
        setCooldown(cooldown - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [cooldown]);

  // Event Handlers
  // --------------------------------------------------------------------------

  const handleResendVerification = async () => {
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    if (cooldown > 0) {
      setError(
        `Please wait ${cooldown} seconds before requesting another email`,
      );
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email: email,
      });

      if (resendError) throw resendError;

      setSuccess(
        `Verification email sent to ${email}! Please check your inbox.`,
      );
      setCooldown(30); // Start 30-second cooldown
    } catch (err: any) {
      setError(err.message || "Failed to send verification email");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoToLogin = () => {
    router.push("/(auth)/login");
  };

  // Main Render
  // --------------------------------------------------------------------------

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView className="flex-1 bg-black">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <View className="flex-1 px-6 justify-center">
            {/* Icon Section */}
            <View className="items-center mb-8">
              <View className="w-20 h-20 rounded-3xl bg-white items-center justify-center">
                <Feather name="mail" size={40} color="black" />
              </View>
              <Text className="text-white text-3xl font-bold mt-4">
                Verify Email
              </Text>
            </View>

            {/* Form Section */}
            <View className="space-y-4">
              <Text className="text-zinc-400 text-center mb-4">
                Please verify your email address to continue. Check your inbox
                for the verification link.
              </Text>

              {/* Email Input */}
              <TextInput
                label="Email Address"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />

              {/* Error and Success Messages */}
              {error && (
                <ErrorMessage
                  message={error}
                  onDismiss={() => setError(null)}
                />
              )}

              {success && (
                <SuccessMessage
                  message={success}
                  onDismiss={() => setSuccess(null)}
                />
              )}

              {/* Resend Button */}
              <Pressable
                onPress={handleResendVerification}
                disabled={isLoading || cooldown > 0}
                className={`mt-4 py-3 rounded-xl ${
                  cooldown > 0 ? "bg-zinc-700" : "bg-white"
                }`}
              >
                {isLoading ? (
                  <ActivityIndicator color="black" />
                ) : (
                  <Text
                    className={`text-center font-semibold ${
                      cooldown > 0 ? "text-zinc-400" : "text-black"
                    }`}
                  >
                    {cooldown > 0
                      ? `Resend available in ${cooldown}s`
                      : "Resend Verification Email"}
                  </Text>
                )}
              </Pressable>

              {/* Back to Login Link */}
              <Pressable onPress={handleGoToLogin} className="mt-4 py-3">
                <Text className="text-center text-zinc-400">Back to Login</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}