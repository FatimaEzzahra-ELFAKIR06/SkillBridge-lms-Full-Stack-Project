
import { View, Text, StyleSheet, Image } from "react-native";
import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function HeroBanner() {
  return (
    <View style={styles.wrapper}>
      {/* LEFT: Text card */}
      <View style={styles.textCard}>
        <Text style={styles.title}>Learning that goes{"\n"}beyond knowledge</Text>
        <Text style={styles.subtitle}>
          Skills that shape your present and build your future. Start learning with purpose.
        </Text>
      </View>

      {/* RIGHT: Real image */}
      <View style={styles.imageCard}>
        <Image
          source={require("../../assets/hero.png")}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginVertical: 12,
    gap: 10,
    height: 150,
  },
  textCard: {
    flex: 1.1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1e1b4b",
    lineHeight: 22,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 11,
    color: "#666",
    lineHeight: 16,
  },
  imageCard: {
    flex: 0.9,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#C7D9DD",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});