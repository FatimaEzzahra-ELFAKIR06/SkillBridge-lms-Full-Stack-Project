// import { useEffect, useState } from "react";
// import {
//   View, Text, StyleSheet, TouchableOpacity,
//   SafeAreaView, ScrollView, Alert
// } from "react-native";
// import { getUser, clearStorage } from "../services/storage";

// export default function ProfileScreen({ navigation }) {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     getUser().then(setUser);
//   }, []);

//   const getInitials = () => {
//     if (!user?.full_name) return "S";
//     return user.full_name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
//   };

//   const handleLogout = () => {
//     Alert.alert("Logout", "Are you sure?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Logout",
//         style: "destructive",
//         onPress: async () => {
//           await clearStorage();
//           navigation.replace("Login");
//         },
//       },
//     ]);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

//         {/* HEADER */}
//         <View style={styles.header}>
//           <View style={styles.avatar}>
//             <Text style={styles.avatarText}>{getInitials()}</Text>
//           </View>
//           <Text style={styles.name}>{user?.full_name}</Text>
//           <Text style={styles.email}>{user?.email}</Text>
//         </View>

//         {/* INFO CARDS */}
//         <View style={styles.card}>
//           <Text style={styles.cardLabel}>Full Name</Text>
//           <Text style={styles.cardValue}>{user?.full_name || "—"}</Text>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.cardLabel}>Email</Text>
//           <Text style={styles.cardValue}>{user?.email || "—"}</Text>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.cardLabel}>Bio</Text>
//           <Text style={styles.cardValue}>{user?.bio || "No bio added yet"}</Text>
//         </View>

//         {/* LOGOUT */}
//         <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
//           <Text style={styles.logoutText}>🚪 Logout</Text>
//         </TouchableOpacity>

//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f3f0ff" },
//   header: {
//     backgroundColor: "#130364", alignItems: "center",
//     padding: 30, marginBottom: 20,
//   },
//   avatar: {
//     width: 80, height: 80, borderRadius: 40,
//     backgroundColor: "rgba(255,255,255,0.2)",
//     borderWidth: 3, borderColor: "rgba(255,255,255,0.5)",
//     alignItems: "center", justifyContent: "center", marginBottom: 12,
//   },
//   avatarText: { color: "#fff", fontSize: 28, fontWeight: "800" },
//   name: { color: "#fff", fontSize: 20, fontWeight: "700" },
//   email: { color: "rgba(255,255,255,0.7)", fontSize: 14, marginTop: 4 },
//   card: {
//     backgroundColor: "#fff", marginHorizontal: 16,
//     marginBottom: 10, borderRadius: 14, padding: 16,
//     elevation: 2,
//   },
//   cardLabel: { color: "#888", fontSize: 12, marginBottom: 4 },
//   cardValue: { color: "#222", fontSize: 15, fontWeight: "600" },
//   logoutBtn: {
//     marginHorizontal: 16, marginTop: 20,
//     backgroundColor: "#fff", borderRadius: 14,
//     padding: 16, alignItems: "center",
//     borderWidth: 1.5, borderColor: "#ff4444",
//   },
//   logoutText: { color: "#ff4444", fontWeight: "700", fontSize: 16 },
// });


// import { useEffect, useState } from "react";
// import {
//   View, Text, TouchableOpacity, StyleSheet,
//   SafeAreaView, ScrollView, Alert, Image
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

// export default function ProfileScreen({ navigation }) {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     AsyncStorage.getItem("user").then(u => {
//       if (u) setUser(JSON.parse(u));
//     });
//   }, []);

//   const getInitials = (name) => {
//     if (!name) return "?";
//     return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
//   };

//   const handleLogout = () => {
//     Alert.alert("Logout", "Are you sure you want to logout?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Logout",
//         style: "destructive",
//         onPress: async () => {
//           await AsyncStorage.clear();
//           navigation.replace("Login");
//         }
//       }
//     ]);
//   };

//   const menuItems = [
//     { icon: "book-open", label: "My Learning", onPress: () => navigation.navigate("MyLearning") },
//     { icon: "settings-outline", label: "Account Settings", ionicon: true, onPress: () => {} },
//     { icon: "notifications-outline", label: "Notifications", ionicon: true, onPress: () => {} },
//     { icon: "language-outline", label: "Language", ionicon: true, onPress: () => {} },
//   ];

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

//         {/* HEADER */}
//         <View style={styles.header}>
//           <View style={styles.avatar}>
//             <Text style={styles.avatarText}>{getInitials(user?.full_name)}</Text>
//           </View>
//           <Text style={styles.name}>{user?.full_name || "Student"}</Text>
//           <Text style={styles.email}>{user?.email || ""}</Text>
//         </View>

//         {/* MENU */}
//         <View style={styles.section}>
//           {menuItems.map((item, i) => (
//             <TouchableOpacity key={i} style={styles.menuItem} onPress={item.onPress}>
//               <View style={styles.menuIcon}>
//                 {item.ionicon
//                   ? <Ionicons name={item.icon} size={18} color="#130364" />
//                   : <FontAwesome5 name={item.icon} size={16} color="#130364" />
//                 }
//               </View>
//               <Text style={styles.menuLabel}>{item.label}</Text>
//               <Ionicons name="chevron-forward" size={16} color="#ccc" />
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* LOGOUT */}
//         <View style={styles.section}>
//           <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
//             <View style={[styles.menuIcon, { backgroundColor: "#fee2e2" }]}>
//               <Ionicons name="log-out-outline" size={18} color="#dc2626" />
//             </View>
//             <Text style={[styles.menuLabel, { color: "#dc2626" }]}>Logout</Text>
//           </TouchableOpacity>
//         </View>

//         <Text style={styles.version}>SkillBridge Mobile · v1.0.0</Text>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f8f9fc" },
//   header: { backgroundColor: "#130364", alignItems: "center", paddingVertical: 40, paddingHorizontal: 20 },
//   avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", marginBottom: 12 },
//   avatarText: { fontSize: 28, fontWeight: "700", color: "#130364" },
//   name: { fontSize: 20, fontWeight: "700", color: "#fff", marginBottom: 4 },
//   email: { fontSize: 13, color: "rgba(255,255,255,0.7)" },
//   section: { backgroundColor: "#fff", borderRadius: 16, margin: 16, marginBottom: 0, overflow: "hidden" },
//   menuItem: { flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#f3f4f6", gap: 12 },
//   menuIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: "#eff6ff", alignItems: "center", justifyContent: "center" },
//   menuLabel: { flex: 1, fontSize: 15, color: "#333", fontWeight: "500" },
//   version: { textAlign: "center", color: "#ccc", fontSize: 12, marginTop: 24 },
// });



import { useEffect, useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, Alert
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem("user").then(u => {
      if (u) setUser(JSON.parse(u));
    });
  }, []);

  const getInitials = (name) => {
    if (!name) return "?";
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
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

  // ✅ Fixed: each item has a real working onPress
  const menuItems = [
    {
      icon: "book-open", label: "My Learning",
      sub: "View your enrolled courses",
      color: "#130364", bg: "#e8f0ff", ionicon: false,
      onPress: () => navigation.navigate("MyLearning"),
    },
    {
      icon: "settings-outline", label: "Account Settings",
      sub: "Update your profile info",
      color: "#130364", bg: "#e8f0ff", ionicon: true,
      onPress: () => Alert.alert("Coming soon", "Account Settings will be available soon."),
    },
    {
      icon: "notifications-outline", label: "Notifications",
      sub: "Manage notification preferences",
      color: "#7c3aed", bg: "#f5f0ff", ionicon: true,
      onPress: () => Alert.alert("Coming soon", "Notifications settings will be available soon."),
    },
    {
      icon: "language-outline", label: "Language",
      sub: "Change app language",
      color: "#0891b2", bg: "#e0f7fa", ionicon: true,
      onPress: () => Alert.alert("Coming soon", "Language settings will be available soon."),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(user?.full_name)}</Text>
          </View>
          <Text style={styles.name}>{user?.full_name || "Student"}</Text>
          <Text style={styles.email}>{user?.email || ""}</Text>
          <View style={styles.badge}>
            <Ionicons name="school" size={12} color="#130364" />
            <Text style={styles.badgeText}>Student</Text>
          </View>
        </View>

        {/* MENU */}
        <View style={styles.section}>
          {menuItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.menuItem, i < menuItems.length - 1 && styles.menuBorder]}
              onPress={item.onPress}  // ✅ this works now
              activeOpacity={0.7}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.bg }]}>
                {item.ionicon
                  ? <Ionicons name={item.icon} size={19} color={item.color} />
                  : <FontAwesome5 name={item.icon} size={16} color={item.color} />
                }
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color="#dc2626" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SkillBridge Mobile · v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fc" },
  header: {
    backgroundColor: "#130364", alignItems: "center",
    paddingVertical: 40, paddingHorizontal: 20,
  },
  avatar: {
    width: 84, height: 84, borderRadius: 42,
    backgroundColor: "#C7D9DD",
    alignItems: "center", justifyContent: "center", marginBottom: 12,
  },
  avatarText: { fontSize: 30, fontWeight: "700", color: "#130364" },
  name: { fontSize: 20, fontWeight: "700", color: "#fff", marginBottom: 4 },
  email: { fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 10 },
  badge: {
    flexDirection: "row", alignItems: "center", gap: 4,
    backgroundColor: "#C7D9DD", borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 4,
  },
  badgeText: { fontSize: 11, fontWeight: "700", color: "#130364" },
  section: {
    backgroundColor: "#fff", borderRadius: 16,
    margin: 16, marginBottom: 12,
    elevation: 2, overflow: "hidden",
  },
  menuItem: { flexDirection: "row", alignItems: "center", padding: 16, gap: 12 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: "#f3f4f6" },
  menuIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  menuLabel: { fontSize: 15, color: "#1e1e2e", fontWeight: "600" },
  menuSub: { fontSize: 12, color: "#aaa", marginTop: 1 },
  logoutBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
    backgroundColor: "#fff", borderRadius: 16, margin: 16,
    padding: 16, elevation: 1,
    borderWidth: 1, borderColor: "#fee2e2",
  },
  logoutText: { color: "#dc2626", fontWeight: "700", fontSize: 15 },
  version: { textAlign: "center", color: "#ccc", fontSize: 12, marginTop: 8 },
});