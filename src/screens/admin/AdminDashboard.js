import { useEffect, useState } from "react";
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, SafeAreaView, Alert, ActivityIndicator
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import API from "../../services/api";

export default function AdminDashboard({ navigation }) {
  const [stats, setStats] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const u = await AsyncStorage.getItem("user");
      if (u) setUser(JSON.parse(u));

      const res = await API.get("/admin/dashboard");
      setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout", style: "destructive",
        onPress: async () => {
          await AsyncStorage.clear();
          navigation.replace("Login");
        }
      }
    ]);
  };

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#130364" />
    </View>
  );

  const statCards = [
    { label: "Students", value: stats?.total_students ?? 0, icon: "people-outline", color: "#130364" },
    { label: "Instructors", value: stats?.total_instructors ?? 0, icon: "person-outline", color: "#7c3aed" },
    { label: "Courses", value: stats?.total_courses ?? 0, icon: "book-outline", color: "#059669" },
    { label: "Enrollments", value: stats?.total_enrollments ?? 0, icon: "school-outline", color: "#dc2626" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerSub}>Welcome back 👋</Text>
            <Text style={styles.headerName}>{user?.full_name || "Admin"}</Text>
            <Text style={styles.headerRole}>SkillBridge Admin Panel</Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* STAT CARDS */}
        <View style={styles.statsGrid}>
          {statCards.map(({ label, value, icon, color }, i) => (
            <View key={i} style={[styles.statCard, { borderTopColor: color }]}>
              <Ionicons name={icon} size={24} color={color} />
              <Text style={styles.statNum}>{value}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          ))}
        </View>

        {/* QUICK ACTIONS */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity
          style={[styles.actionCard, { borderLeftColor: "#7c3aed" }]}
          onPress={() => navigation.navigate("AdminInstructors")}
        >
          <View style={[styles.actionIcon, { backgroundColor: "#f5f0ff" }]}>
            <Ionicons name="people-outline" size={22} color="#7c3aed" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Manage Instructors</Text>
            <Text style={styles.actionDesc}>Approve, reject or remove instructor accounts</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionCard, { borderLeftColor: "#059669" }]}
          onPress={() => navigation.navigate("AdminCourses")}
        >
          <View style={[styles.actionIcon, { backgroundColor: "#f0fdf4" }]}>
            <FontAwesome5 name="book-open" size={18} color="#059669" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Manage Courses</Text>
            <Text style={styles.actionDesc}>Review and approve submitted courses</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#ccc" />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fc" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    backgroundColor: "#130364", padding: 22, paddingTop: 30,
    flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start",
  },
  headerSub: { color: "rgba(255,255,255,0.65)", fontSize: 13 },
  headerName: { color: "#fff", fontSize: 22, fontWeight: "700", marginVertical: 2 },
  headerRole: { color: "#C7D9DD", fontSize: 12 },
  logoutBtn: { padding: 8, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 10 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", padding: 12, gap: 10 },
  statCard: {
    width: "47%", backgroundColor: "#fff", borderRadius: 14,
    padding: 18, alignItems: "center", gap: 6,
    borderTopWidth: 3, elevation: 2,
  },
  statNum: { fontSize: 28, fontWeight: "700", color: "#130364" },
  statLabel: { fontSize: 12, color: "#888" },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#130364", paddingHorizontal: 16, marginBottom: 10, marginTop: 6 },
  actionCard: {
    flexDirection: "row", alignItems: "center", gap: 14,
    backgroundColor: "#fff", marginHorizontal: 16, marginBottom: 12,
    borderRadius: 14, padding: 16, elevation: 2, borderLeftWidth: 4,
  },
  actionIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  actionTitle: { fontSize: 15, fontWeight: "700", color: "#1e1e2e", marginBottom: 2 },
  actionDesc: { fontSize: 12, color: "#888" },
});