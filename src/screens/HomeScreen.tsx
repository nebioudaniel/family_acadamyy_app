import React, { useEffect } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { WebView } from "react-native-webview";
import * as ScreenCapture from "expo-screen-capture";

export default function HomeScreen() {
  useEffect(() => {
    ScreenCapture.preventScreenCaptureAsync(); // block screenshots
  }, []);

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: "https://telegram-miniapp-family-u2eb.vercel.app" }} 
        style={{ flex: 1 }}
        javaScriptEnabled
        domStorageEnabled
        startInLoadingState
        renderLoading={() => <ActivityIndicator size="large" style={styles.loader} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
});
