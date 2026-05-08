import {
  View, Text, TouchableOpacity, StyleSheet, Image
} from "react-native";
import { useEffect, useState } from "react";
import { getUser, clearStorage } from "../services/storage";

export default function DrawerContent({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser().then(setUser);
  }, []);

  const getInitials = () => {
    if (!user?.full_name) return "S";
    return user.full_name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
  };

  const handleLogout = async () => {
    await clearStorage();
    navigation.replace("Login");
  };

  const items = [
    { label: "🏠  Dashboard", screen: "MainTabs" },
    { label: "💬  Messages", screen: "Messages" },
    { label: "👤  Profile", screen: "Profile" },
  ];

  return (
    <View style={styles.container}>
      {/* USER HEADER */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials()}</Text>
        </View>
        <Text style={styles.name}>{user?.full_name || "Student"}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      {/* MENU ITEMS */}
      <View style={styles.menu}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.screen}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={styles.menuText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>🚪  Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f0ff" },
  header: {
    backgroundColor: "#130364", padding: 28,
    paddingTop: 50, alignItems: "center",
  },
  avatar: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 2, borderColor: "rgba(255,255,255,0.4)",
    alignItems: "center", justifyContent: "center", marginBottom: 10,
  },
  avatarText: { color: "#fff", fontSize: 22, fontWeight: "800" },
  name: { color: "#fff", fontSize: 17, fontWeight: "700" },
  email: { color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 4 },
  menu: { flex: 1, padding: 16, paddingTop: 24 },
  menuItem: {
    paddingVertical: 16, paddingHorizontal: 12,
    borderRadius: 12, marginBottom: 4,
    backgroundColor: "#fff", elevation: 1, marginBottom: 8,
  },
  menuText: { fontSize: 15, fontWeight: "600", color: "#130364" },
  logoutBtn: {
    margin: 16, padding: 16, backgroundColor: "#fff",
    borderRadius: 12, alignItems: "center",
    borderWidth: 1.5, borderColor: "#ff4444",
  },
  logoutText: { color: "#ff4444", fontWeight: "700", fontSize: 15 },
});