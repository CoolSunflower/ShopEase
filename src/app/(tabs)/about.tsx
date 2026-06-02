import {
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AboutScreen() {
  const githubUrl = "https://github.com/CoolSunflower";
  const openGithub = () => {
    Linking.openURL(githubUrl);
  };

  return (
    <View style={styles.container}>
      {/* App Name */}
      <Text style={styles.appName}>ShopEase</Text>

      {/* Developer Name */}
      <Text style={styles.name}>Developed by Adarsh Gupta</Text>

      {/* About App */}
      <Text style={styles.description}>
        ShopEase is a simple e-commerce mobile application inspired by Flipkart
        that allows users to browse products, explore categories, view product
        details, and manage a shopping cart using locally stored data.
      </Text>

      {/* Technologies */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Technologies Used</Text>

        <Text style={styles.techItem}>• React Native</Text>

        <Text style={styles.techItem}>• Expo Router</Text>

        <Text style={styles.techItem}>• TypeScript</Text>

        <Text style={styles.techItem}>• Context API</Text>

        <Text style={styles.techItem}>• Ionicons</Text>
      </View>

      {/* GitHub Button */}
      <TouchableOpacity style={styles.button} onPress={openGithub}>
        <Text style={styles.buttonText}>View GitHub Repository</Text>
      </TouchableOpacity>

      {/* Version */}
      <Text style={styles.version}>Version 1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 24,
    justifyContent: "center",
  },

  appName: {
    fontSize: 34,
    fontWeight: "700",
    color: "#4F46E5",
    textAlign: "center",
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    color: "#374151",
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    color: "#4B5563",
    marginBottom: 30,
  },

  section: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },

  techItem: {
    fontSize: 16,
    marginBottom: 8,
    color: "#374151",
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  version: {
    textAlign: "center",
    marginTop: 25,
    color: "#6B7280",
  },
});
