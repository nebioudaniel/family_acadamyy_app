import React, { useState } from "react";
import { 
  View, 
  StyleSheet, 
  Text, 
  ActivityIndicator, 
  TextInput, 
  Alert,
  TouchableOpacity
} from "react-native";
import { useNavigation } from "@react-navigation/native";
// --- NEW IMPORT ---
import DeviceInfo from 'react-native-device-info'; 
// -------------------
import { verifyTelegramMember } from "../utils/telegramAuth"; 

// --- Theme Constants (Unchanged) ---
const PRIMARY_GREEN = '#4CAF50';
const DARK_GREEN = '#388E3C';
const TEXT_PRIMARY = '#212121';
const TEXT_SECONDARY = '#757575';
const ERROR_RED = '#D32F2F';
const BACKGROUND_LIGHT = '#F5F5F5';
const WHITE = '#FFFFFF';

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const [userIdInput, setUserIdInput] = useState<string>('');
  const [accessDenied, setAccessDenied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerifyMembership = async () => {
    setAccessDenied(false); 
    
    // 1. Basic Input Validation
    const trimmedId = userIdInput.trim();
    if (!trimmedId || isNaN(Number(trimmedId))) {
      Alert.alert(
        "Invalid ID", 
        "Please enter a valid numeric Telegram User ID.",
        [{ text: "OK" }]
      );
      setUserIdInput('');
      return;
    }

    setIsLoading(true);

    // --- LOGIC ADDED: 1. Get Unique Device ID ---
    let deviceId: string;
    try {
        deviceId = await DeviceInfo.getUniqueId();
    } catch (e) {
        console.error("Failed to get unique device ID:", e);
        Alert.alert("Error", "Could not read device information. Please try again.");
        setIsLoading(false);
        return;
    }
    // ---------------------------------------------
    
    try {
        // 2. Verify Membership using both the input ID and the Device ID
        // The verifyTelegramMember now sends both to your Next.js API Route
        const isMember = await verifyTelegramMember(trimmedId, deviceId);

        // 3. Conditional Navigation
        if (isMember) {
          navigation.replace("Home"); 
        } else {
          // This path should ideally only be hit if the Next.js API returns isAccessGranted: false
          setAccessDenied(true); 
        }
    } catch (error) {
        console.error("Verification process failed:", error);
        
        // Catch the specific error message thrown by the utility (including the device limit error)
        Alert.alert(
          "Access Error", 
          // error.message will contain the specific message from the Next.js backend
          error.message || "Could not complete login. Check connection or contact support.",
          [{ text: "OK" }]
        );
        setAccessDenied(true); 
    } finally {
        setIsLoading(false);
    }
  };

  // --- Rendering Logic (Unchanged) ---

  if (isLoading) {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={PRIMARY_GREEN} />
            <Text style={styles.loadingText}>Verifying membership...</Text>
        </View>
    );
  }

  return (
    <View style={styles.container}>
        
      <View style={styles.logoPlaceholder}>
        <Text style={styles.logoText}>🔒</Text>
      </View>

      <Text style={styles.title}>Member Login</Text>
      
      <View style={styles.card}>
        <Text style={styles.instructionText}>
          Enter your ( Numeric Telegram User ID) for private channel verification.
        </Text>
        
        <Text style={styles.helperLinkText}>
            Find your ID using "@userinfobot" on Telegram. or contact us on Telegram : @family_acadmayadmin
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Telegram User ID"
          placeholderTextColor={TEXT_SECONDARY}
          keyboardType="numeric"
          value={userIdInput}
          onChangeText={setUserIdInput}
          autoCapitalize="none"
          maxLength={15} 
        />
        
        <TouchableOpacity
          style={[styles.button, !userIdInput.trim() && styles.buttonDisabled]}
          onPress={handleVerifyMembership} 
          disabled={!userIdInput.trim()}
        >
          <Text style={styles.buttonText}>Verify and Access</Text>
        </TouchableOpacity>
      </View>
      
      {/* Access Denied Message */}
      {accessDenied && (
        <View style={styles.deniedBox}>
          <Text style={styles.deniedText}>🚫 Access Denied</Text>
          <Text style={styles.subText}>The User ID is not a verified member. Please check the ID or contact support.</Text>
        </View>
      )}
    </View>
  );
}

// --- Styles (Unchanged) ---
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    padding: 20,
    backgroundColor: BACKGROUND_LIGHT, 
  },
  loadingContainer: {
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: BACKGROUND_LIGHT,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 20, 
    backgroundColor: PRIMARY_GREEN,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 5,
    shadowColor: DARK_GREEN,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  logoText: {
    fontSize: 40,
  },
  title: {
    fontSize: 28,
    marginBottom: 40,
    fontWeight: '900',
    color: TEXT_PRIMARY, 
    letterSpacing: 0.5,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: WHITE,
    borderRadius: 15,
    padding: 30, 
    elevation: 5, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  instructionText: {
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 16,
    color: TEXT_PRIMARY,
    lineHeight: 24,
  },
  helperLinkText: {
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 14,
    color: DARK_GREEN, 
    fontWeight: '600',
  },
  input: {
    width: '100%',
    height: 55,
    borderColor: '#E0E0E0', 
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 20,
    marginBottom: 25,
    fontSize: 18,
    backgroundColor: WHITE, 
    color: TEXT_PRIMARY,
    shadowColor: PRIMARY_GREEN,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  button: {
    backgroundColor: PRIMARY_GREEN,
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: DARK_GREEN,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: '#A5D6A7', 
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: '700',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 18,
    color: PRIMARY_GREEN,
    fontWeight: '600',
  },
  deniedBox: {
    marginTop: 30,
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#FFEBEE', 
    borderWidth: 2,
    borderColor: ERROR_RED, 
    alignItems: 'center',
    width: '90%',
    shadowColor: ERROR_RED,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  deniedText: {
    color: ERROR_RED, 
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 5,
  },
  subText: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 20,
  }
});