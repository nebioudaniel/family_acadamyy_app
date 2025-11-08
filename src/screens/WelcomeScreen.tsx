import React, { useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity 
} from "react-native";
import * as ScreenCapture from "expo-screen-capture";
import { useNavigation } from "@react-navigation/native";

// --- Theme Constants ---
const PRIMARY_GREEN = '#4CAF50';
const BACKGROUND_LIGHT = '#F5F5F5';
const TEXT_PRIMARY = '#212121';
const WHITE = '#FFFFFF';

export default function WelcomeScreen() {
  const navigation = useNavigation<any>();

  useEffect(() => {
    // Block screenshots & screen recording
    ScreenCapture.preventScreenCaptureAsync();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* Modern App Logo Placeholder */}
        <Text style={styles.logoText}>🎓</Text>
      </View>
      <Text style={styles.title}>Welcome to Family Academy</Text>
      <Text style={styles.subtitle}>
        Your secure platform for exclusive learning content.
      </Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: BACKGROUND_LIGHT,
    padding: 30,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 25,
    backgroundColor: PRIMARY_GREEN,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    // Add subtle elevation for depth
    elevation: 8,
    shadowColor: PRIMARY_GREEN,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  logoText: {
    fontSize: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: TEXT_PRIMARY,
    marginBottom: 10,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 18,
    color: '#757575',
    marginBottom: 50,
    textAlign: "center",
    lineHeight: 25,
  },
  button: {
    width: '80%', // Make the button take up a good portion of the width
    backgroundColor: PRIMARY_GREEN,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    // Subtle shadow for lift
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    color: WHITE,
    fontSize: 20,
    fontWeight: '700',
  },
});