

import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert, ScrollView
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import API from "../services/api";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const roles = ["student", "instructor", "admin"];

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert("Error", "Fill in all fields");
    setLoading(true);
    try {
      const res = await API.post("/login", { email, password, role });
      const user = res.data.user;
      const token = res.data.token;

      // Save to storage
      await AsyncStorage.setItem("auth_token", token);
      await AsyncStorage.setItem("user", JSON.stringify(user));
      await AsyncStorage.setItem("role", role);

      // Route based on role
      if (role === "student") {
        await AsyncStorage.setItem("student_id", String(user.student_id));
        navigation.replace("StudentApp");
      } else if (role === "admin") {
        await AsyncStorage.setItem("admin_id", String(user.admin_id));
        navigation.replace("AdminApp");
      } else if (role === "instructor") {
        await AsyncStorage.setItem("instructor_id", String(user.instructor_id));
        Alert.alert("Info", "Instructor mobile app coming soon.");
      }

    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      Alert.alert("Login Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.logoBox}>
          <Ionicons name="school" size={22} color="#fff" />
        </View>
        <Text style={styles.logoText}>SkillBridge</Text>
      </View>

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to continue learning</Text>

      {/* ROLE SELECTOR */}
      <View style={styles.card}>
        <Text style={styles.label}>Sign in as</Text>
        <View style={styles.roleRow}>
          {roles.map((r) => (
            <TouchableOpacity
              key={r}
              style={[styles.roleBtn, role === r && styles.roleBtnActive]}
              onPress={() => setRole(r)}
            >
              <Ionicons
                name={r === "student" ? "school-outline" : r === "admin" ? "shield-outline" : "person-outline"}
                size={14}
                color={role === r ? "#130364" : "#aaa"}
              />
              <Text style={[styles.roleBtnText, role === r && styles.roleBtnTextActive]}>
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* EMAIL */}
        <Text style={styles.label}>Email Address</Text>
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={17} color="#9AAFC4" style={{ paddingLeft: 12 }} />
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholderTextColor="#aaa"
          />
        </View>

        {/* PASSWORD */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={17} color="#9AAFC4" style={{ paddingLeft: 12 }} />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            placeholderTextColor="#aaa"
          />
          <TouchableOpacity onPress={() => setShowPass(!showPass)} style={{ paddingRight: 12 }}>
            <Ionicons name={showPass ? "eye-outline" : "eye-off-outline"} size={17} color="#9AAFC4" />
          </TouchableOpacity>
        </View>

        {/* SUBMIT */}
        <TouchableOpacity style={styles.btn} onPress={handleLogin} disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.btnText}>Sign In</Text>
          }
        </TouchableOpacity>

        {/* DIVIDER */}
        <View style={styles.divider}>
          <View style={styles.divLine} />
          <Text style={styles.divText}>or</Text>
          <View style={styles.divLine} />
        </View>

        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.registerText}>
            No account? <Text style={{ color: "#130364", fontWeight: "700" }}>Get Started</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>Secured by SkillBridge · 2026</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: "#F4F8FB", padding: 22, paddingTop: 55 },
  header: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 28 },
  logoBox: { width: 38, height: 38, backgroundColor: "#130364", borderRadius: 9, alignItems: "center", justifyContent: "center" },
  logoText: { fontSize: 22, fontWeight: "700", color: "#130364" },
  title: { fontSize: 26, fontWeight: "700", color: "#0E1F3D", marginBottom: 5 },
  subtitle: { fontSize: 13, color: "#4A6FA5", marginBottom: 24 },
  card: { backgroundColor: "#fff", borderRadius: 18, padding: 22, elevation: 3, shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 10 },
  label: { fontSize: 12, fontWeight: "700", color: "#1A3263", marginBottom: 6, marginTop: 4 },
  roleRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  roleBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4, paddingVertical: 9, borderRadius: 10, borderWidth: 1.5, borderColor: "#E0E7FF", backgroundColor: "#F8F9FC" },
  roleBtnActive: { borderColor: "#130364", backgroundColor: "#EEF2FF" },
  roleBtnText: { fontSize: 12, color: "#aaa", fontWeight: "600" },
  roleBtnTextActive: { color: "#130364" },
  inputWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: "#f0f6fa", borderWidth: 1.5, borderColor: "#d4e8ef", borderRadius: 11, marginBottom: 14 },
  input: { flex: 1, padding: 12, fontSize: 14, color: "#0E1F3D" },
  btn: { backgroundColor: "#130364", borderRadius: 12, padding: 15, alignItems: "center", marginTop: 6 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  divider: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 18 },
  divLine: { flex: 1, height: 1, backgroundColor: "#d4e8ef" },
  divText: { color: "#9AAFC4", fontSize: 12 },
  registerBtn: { alignItems: "center" },
  registerText: { color: "#4A6FA5", fontSize: 14 },
  footer: { textAlign: "center", color: "#9AAFC4", fontSize: 11, marginTop: 22 },
});