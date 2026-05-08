import { useEffect, useState, useRef } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, ScrollView, Alert, Share
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

export default function CertificateScreen({ route, navigation }) {
  const { score, quizTitle } = route.params;
  const [user, setUser] = useState(null);

  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric"
  });

  useEffect(() => {
    AsyncStorage.getItem("user").then(u => {
      if (u) setUser(JSON.parse(u));
    });
  }, []);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `🎓 I just completed "${quizTitle}" on SkillBridge with a score of ${score}%! #SkillBridge #LearningAchievement`,
      });
    } catch (err) {
      Alert.alert("Error", "Could not share certificate.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("App")} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Certificate</Text>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <Ionicons name="share-social-outline" size={22} color="#FFD700" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>

        {/* CERTIFICATE CARD */}
        <View style={styles.cert}>

          {/* TOP BAND */}
          <View style={styles.certBand}>
            <View style={styles.certLogoBox}>
              <Ionicons name="school" size={18} color="#FFD700" />
            </View>
            <Text style={styles.certBandText}>SKILLBRIDGE ACADEMY</Text>
          </View>

          {/* DECORATIVE LINE */}
          <View style={styles.goldLine} />

          {/* BODY */}
          <Text style={styles.certPresents}>
            This certificate is proudly presented to
          </Text>

          <Text style={styles.certTitle}>Certificate of Achievement</Text>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <FontAwesome5 name="star" size={10} color="#C8A84B" />
            <View style={styles.dividerLine} />
          </View>

          <Text style={styles.certAwardedTo}>AWARDED TO</Text>

          <Text style={styles.certName}>
            {user?.full_name || "Student"}
          </Text>

          <Text style={styles.certCompleted}>
            for successfully completing
          </Text>

          <Text style={styles.certCourse}>"{quizTitle}"</Text>

          {/* SCORE ROW */}
          <View style={styles.scoreRow}>
            <View style={styles.scoreBadge}>
              <FontAwesome5 name="trophy" size={12} color="#FFD700" />
              <Text style={styles.scoreBadgeText}>Score: {score}%</Text>
            </View>
            <View style={styles.dateBadge}>
              <Ionicons name="calendar-outline" size={12} color="#888" />
              <Text style={styles.dateBadgeText}>{today}</Text>
            </View>
          </View>

          {/* GOLD LINE */}
          <View style={styles.goldLine} />

          {/* FOOTER */}
          <View style={styles.certFooter}>
            <View style={styles.certSig}>
              <Text style={styles.certSigName}>SkillBridge</Text>
              <Text style={styles.certSigRole}>Platform Director</Text>
            </View>
            <View style={styles.certSeal}>
              <FontAwesome5 name="graduation-cap" size={28} color="#130364" />
              <Text style={styles.certSealText}>Verified</Text>
            </View>
            <View style={styles.certSig}>
              <Text style={styles.certSigName}>{user?.full_name?.split(" ")[0] || "Instructor"}</Text>
              <Text style={styles.certSigRole}>Course Instructor</Text>
            </View>
          </View>
        </View>

        {/* BUTTONS */}
        <TouchableOpacity style={styles.shareFullBtn} onPress={handleShare}>
          <Ionicons name="share-social" size={18} color="#fff" />
          <Text style={styles.shareFullBtnText}>Share Certificate</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dashBtn}
          onPress={() => navigation.navigate("App")}
        >
          <Ionicons name="home-outline" size={18} color="#130364" />
          <Text style={styles.dashBtnText}>Back to Dashboard</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0e2a" },

  header: {
    flexDirection: "row", alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#130364", padding: 16,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerTitle: { color: "#fff", fontWeight: "700", fontSize: 17 },
  shareBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },

  cert: {
    backgroundColor: "#fdfaf3",
    borderRadius: 16, overflow: "hidden",
    marginBottom: 20,
    borderWidth: 1, borderColor: "#C8A84B",
    elevation: 6,
  },

  certBand: {
    backgroundColor: "#130364",
    flexDirection: "row", alignItems: "center",
    justifyContent: "center", gap: 10,
    paddingVertical: 16,
  },
  certLogoBox: {
    width: 32, height: 32, borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center", justifyContent: "center",
  },
  certBandText: {
    color: "#FFD700", fontWeight: "700",
    fontSize: 13, letterSpacing: 3,
  },

  goldLine: { height: 1, backgroundColor: "#C8A84B", marginHorizontal: 16 },

  certPresents: {
    textAlign: "center", color: "#888",
    fontSize: 11, letterSpacing: 2,
    textTransform: "uppercase", marginTop: 20, marginBottom: 6,
  },
  certTitle: {
    textAlign: "center", color: "#130364",
    fontSize: 22, fontStyle: "italic",
    fontWeight: "700", marginBottom: 14,
  },

  divider: { flexDirection: "row", alignItems: "center", gap: 8, marginHorizontal: 40, marginBottom: 14 },
  dividerLine: { flex: 1, height: 1, backgroundColor: "#C8A84B" },

  certAwardedTo: {
    textAlign: "center", color: "#aaa",
    fontSize: 10, letterSpacing: 3,
    textTransform: "uppercase", marginBottom: 6,
  },
  certName: {
    textAlign: "center", color: "#1a0080",
    fontSize: 26, fontWeight: "700", marginBottom: 10,
  },
  certCompleted: {
    textAlign: "center", color: "#666",
    fontSize: 13, marginBottom: 6,
  },
  certCourse: {
    textAlign: "center", color: "#130364",
    fontSize: 17, fontWeight: "700",
    marginBottom: 16, paddingHorizontal: 20,
  },

  scoreRow: {
    flexDirection: "row", justifyContent: "center",
    gap: 12, marginBottom: 16,
  },
  scoreBadge: {
    flexDirection: "row", alignItems: "center", gap: 5,
    backgroundColor: "#130364",
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6,
  },
  scoreBadgeText: { color: "#FFD700", fontSize: 12, fontWeight: "700" },
  dateBadge: {
    flexDirection: "row", alignItems: "center", gap: 5,
    backgroundColor: "#f0f0f0",
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6,
  },
  dateBadgeText: { color: "#666", fontSize: 12 },

  certFooter: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", padding: 16, paddingTop: 14,
  },
  certSig: { alignItems: "center", minWidth: 80 },
  certSigName: { fontSize: 12, fontWeight: "700", color: "#130364", fontStyle: "italic" },
  certSigRole: { fontSize: 9, color: "#aaa", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 },
  certSeal: { alignItems: "center", gap: 2 },
  certSealText: { fontSize: 9, color: "#130364", fontWeight: "700", letterSpacing: 1.5, textTransform: "uppercase" },

  shareFullBtn: {
    backgroundColor: "#130364", borderRadius: 14,
    padding: 16, flexDirection: "row",
    alignItems: "center", justifyContent: "center",
    gap: 8, marginBottom: 12,
  },
  shareFullBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  dashBtn: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: 16, flexDirection: "row",
    alignItems: "center", justifyContent: "center",
    gap: 8, borderWidth: 1.5, borderColor: "#130364",
  },
  dashBtnText: { color: "#130364", fontWeight: "700", fontSize: 15 },
});