import { Image } from "expo-image";
import { ActivityIndicator, Platform, Pressable, StyleSheet, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";
import { useDevices } from "@/hooks/use-zeroconf";

export default function HomeScreen() {
  const { devices, isScanning, error, startScan } = useDevices();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedView style={styles.sectionHeader}>
          <ThemedText type="subtitle">Discovered Devices</ThemedText>
          <Pressable onPress={startScan} disabled={isScanning}>
            <MaterialIcons
              name={isScanning ? "refresh" : "refresh"}
              size={24}
              color={isScanning ? "#888" : "#007AFF"}
              style={isScanning ? styles.spinning : undefined}
            />
          </Pressable>
        </ThemedView>

        {isScanning && devices.length === 0 && (
          <ThemedView style={styles.centerContent}>
            <ActivityIndicator size="small" />
            <ThemedText style={styles.marginTop}>Scanning...</ThemedText>
          </ThemedView>
        )}

        {error && (
          <ThemedView style={styles.errorContainer}>
            <MaterialIcons name="error-outline" size={20} color="#FF3B30" />
            <ThemedText style={styles.errorText}>{error}</ThemedText>
          </ThemedView>
        )}

        {devices.length > 0 ? (
          <ThemedView style={styles.deviceList}>
            {devices.map((device, index) => (
              <ThemedView
                key={`${device.name}-${device.ip}`}
                style={[
                  styles.deviceItem,
                  index < devices.length - 1 && styles.deviceItemBorder,
                ]}
              >
                <MaterialIcons
                  name="devices-other"
                  size={24}
                  color="#007AFF"
                />
                <View style={styles.deviceInfo}>
                  <ThemedText type="defaultSemiBold">{device.name}</ThemedText>
                  <ThemedText type="default" style={styles.deviceIp}>
                    {device.ip}
                    {device.port ? `:${device.port}` : ""}
                  </ThemedText>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#888" />
              </ThemedView>
            ))}
          </ThemedView>
        ) : !isScanning && !error ? (
          <ThemedText style={styles.noDevices}>
            No devices found. Tap refresh to scan again.
          </ThemedText>
        ) : null}
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>{" "}
          to see changes. Press{" "}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: "cmd + d",
              android: "cmd + m",
              web: "F12",
            })}
          </ThemedText>{" "}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction
              title="Action"
              icon="cube"
              onPress={() => alert("Action pressed")}
            />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert("Share pressed")}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert("Delete pressed")}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">
            npm run reset-project
          </ThemedText>{" "}
          to get a fresh <ThemedText type="defaultSemiBold">app</ThemedText>{" "}
          directory. This will move the current{" "}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{" "}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  section: {
    marginVertical: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  centerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 16,
  },
  marginTop: {
    marginTop: 4,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    backgroundColor: "#FF3B3010",
    borderRadius: 8,
    marginBottom: 8,
  },
  errorText: {
    color: "#FF3B30",
    flex: 1,
  },
  deviceList: {
    borderRadius: 12,
    overflow: "hidden",
  },
  deviceItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
  },
  deviceItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E550",
  },
  deviceInfo: {
    flex: 1,
  },
  deviceIp: {
    color: "#888",
    marginTop: 2,
  },
  noDevices: {
    color: "#888",
    textAlign: "center",
    paddingVertical: 16,
  },
  spinning: {
    opacity: 0.5,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});