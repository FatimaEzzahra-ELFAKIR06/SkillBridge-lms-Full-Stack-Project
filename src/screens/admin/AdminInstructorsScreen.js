// import { useEffect, useState } from "react";
// import {
//   View, Text, FlatList, TouchableOpacity,
//   StyleSheet, ActivityIndicator, SafeAreaView, Alert
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import API from "../../services/api";

// export default function AdminInstructorsScreen({ navigation }) {
//   const [instructors, setInstructors] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => { fetchInstructors(); }, []);

// // const fetchInstructors = async () => {
// //   try {
// //     const token = await AsyncStorage.getItem("auth_token"); 
// //     const res = await API.get("/admin/instructors", {
// //       headers: { Authorization: `Bearer ${token}` }
// //     });
// //     setInstructors(res.data.instructors || []);
// //   } catch (err) {
// //     console.error(err);
// //   } finally {
// //     setLoading(false);
// //   }
// // };

// const fetchInstructors = async () => {
//   try {
//     const token = await AsyncStorage.getItem("auth_token");
//     const res = await API.get("/admin/instructors", {
//       headers: { Authorization: `Bearer ${token}` }
//     });
//     console.log("INSTRUCTORS RESPONSE:", JSON.stringify(res.data)); // 🔍
//     setInstructors(res.data.instructors || []);
//   } catch (err) {
//     console.error("FETCH ERROR:", err.response?.data || err.message);
//   } finally {
//     setLoading(false);
//   }
// };
//   const handleApprove = async (id) => {
//     try {
//       await API.put(`/admin/instructors/${id}/approve`);
//       Alert.alert("Done", "Instructor approved!");
//       fetchInstructors();
//     } catch { Alert.alert("Error", "Could not approve."); }
//   };

//   const handleReject = async (id) => {
//     Alert.alert("Reject", "Reject this instructor?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Reject", style: "destructive",
//         onPress: async () => {
//           try {
//             await API.put(`/admin/instructors/${id}/reject`);
//             fetchInstructors();
//           } catch { Alert.alert("Error", "Could not reject."); }
//         }
//       }
//     ]);
//   };

//   const handleDelete = async (id) => {
//     Alert.alert("Delete", "Permanently delete this instructor?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Delete", style: "destructive",
//         onPress: async () => {
//           try {
//             await API.delete(`/admin/instructors/${id}`);
//             fetchInstructors();
//           } catch { Alert.alert("Error", "Could not delete."); }
//         }
//       }
//     ]);
//   };

//   if (loading) return (
//     <View style={styles.center}><ActivityIndicator size="large" color="#130364" /></View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Ionicons name="arrow-back" size={22} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Instructors ({instructors.length})</Text>
//         <View style={{ width: 22 }} />
//       </View>

//       <FlatList
//         data={instructors}
//         keyExtractor={(item) => String(item.instructor_id)}
//         contentContainerStyle={{ padding: 16 }}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             {/* Avatar */}
//             <View style={styles.avatar}>
//               <Text style={styles.avatarText}>
//                 {item.full_name?.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()}
//               </Text>
//             </View>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.name}>{item.full_name}</Text>
//               <Text style={styles.email}>{item.email}</Text>
//               {/* Status badge */}
//               <View style={[
//                 styles.badge,
//                 { backgroundColor: item.status === "approved" ? "#dcfce7" : item.status === "rejected" ? "#fee2e2" : "#fef9c3" }
//               ]}>
//                 <Text style={[
//                   styles.badgeText,
//                   { color: item.status === "approved" ? "#059669" : item.status === "rejected" ? "#dc2626" : "#b45309" }
//                 ]}>
//                   {item.status?.toUpperCase() || "PENDING"}
//                 </Text>
//               </View>
//             </View>

//             {/* Action buttons */}
//             <View style={styles.actions}>
//               {item.status !== "approved" && (
//                 <TouchableOpacity
//                   style={[styles.actionBtn, { backgroundColor: "#dcfce7" }]}
//                   onPress={() => handleApprove(item.instructor_id)}
//                 >
//                   <Ionicons name="checkmark" size={18} color="#059669" />
//                 </TouchableOpacity>
//               )}
//               {item.status !== "rejected" && (
//                 <TouchableOpacity
//                   style={[styles.actionBtn, { backgroundColor: "#fef9c3" }]}
//                   onPress={() => handleReject(item.instructor_id)}
//                 >
//                   <Ionicons name="close" size={18} color="#b45309" />
//                 </TouchableOpacity>
//               )}
//               <TouchableOpacity
//                 style={[styles.actionBtn, { backgroundColor: "#fee2e2" }]}
//                 onPress={() => handleDelete(item.instructor_id)}
//               >
//                 <Ionicons name="trash-outline" size={16} color="#dc2626" />
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//         ListEmptyComponent={
//           <Text style={styles.empty}>No instructors found.</Text>
//         }
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f8f9fc" },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#130364", padding: 16 },
//   headerTitle: { color: "#fff", fontWeight: "700", fontSize: 17 },
//   card: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 14, padding: 14, marginBottom: 12, elevation: 2, gap: 12 },
//   avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: "#130364", alignItems: "center", justifyContent: "center" },
//   avatarText: { color: "#C7D9DD", fontWeight: "700", fontSize: 14 },
//   name: { fontSize: 14, fontWeight: "700", color: "#1e1e2e" },
//   email: { fontSize: 12, color: "#888", marginBottom: 4 },
//   badge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
//   badgeText: { fontSize: 9, fontWeight: "700" },
//   actions: { flexDirection: "row", gap: 6 },
//   actionBtn: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
//   empty: { textAlign: "center", color: "#aaa", marginTop: 40 },
// });


import { useEffect, useState } from "react";
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, SafeAreaView, Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../../services/api";

export default function AdminInstructorsScreen({ navigation }) {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchInstructors(); }, []);

  const fetchInstructors = async () => {
    try {
      const token = await AsyncStorage.getItem("auth_token");
      const res = await API.get("/admin/instructors", {
        headers: { Authorization: `Bearer ${token}` }
      });
      // ✅ Handle all possible response shapes
      const data = res.data;
      const list = data.instructors || data.data || (Array.isArray(data) ? data : []);
      setInstructors(list);
    } catch (err) {
      Alert.alert("Error", "Could not load instructors.");
    } finally {
      setLoading(false);
    }
  };

  const getToken = () => AsyncStorage.getItem("auth_token");

  const handleApprove = async (id) => {
    try {
      const token = await getToken();
      await API.put(`/admin/instructors/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      Alert.alert("Done", "Instructor approved!");
      fetchInstructors();
    } catch { Alert.alert("Error", "Could not approve."); }
  };

  const handleReject = async (id) => {
    Alert.alert("Reject", "Reject this instructor?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reject", style: "destructive",
        onPress: async () => {
          try {
            const token = await getToken();
            await API.put(`/admin/instructors/${id}/reject`, {}, {
              headers: { Authorization: `Bearer ${token}` }
            });
            fetchInstructors();
          } catch { Alert.alert("Error", "Could not reject."); }
        }
      }
    ]);
  };

  const handleDelete = async (id) => {
    Alert.alert("Delete", "Permanently delete?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete", style: "destructive",
        onPress: async () => {
          try {
            const token = await getToken();
            await API.delete(`/admin/instructors/${id}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            fetchInstructors();
          } catch { Alert.alert("Error", "Could not delete."); }
        }
      }
    ]);
  };

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#130364" />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Instructors ({instructors.length})</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={instructors}
        keyExtractor={(item) => String(item.instructor_id)}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.full_name?.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.full_name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <View style={[
                styles.badge,
                { backgroundColor: item.status === "approved" ? "#dcfce7" : item.status === "rejected" ? "#fee2e2" : "#fef9c3" }
              ]}>
                <Text style={[
                  styles.badgeText,
                  { color: item.status === "approved" ? "#059669" : item.status === "rejected" ? "#dc2626" : "#b45309" }
                ]}>
                  {item.status?.toUpperCase() || "PENDING"}
                </Text>
              </View>
            </View>
            <View style={styles.actions}>
              {item.status !== "approved" && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#dcfce7" }]} onPress={() => handleApprove(item.instructor_id)}>
                  <Ionicons name="checkmark" size={18} color="#059669" />
                </TouchableOpacity>
              )}
              {item.status !== "rejected" && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#fef9c3" }]} onPress={() => handleReject(item.instructor_id)}>
                  <Ionicons name="close" size={18} color="#b45309" />
                </TouchableOpacity>
              )}
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#fee2e2" }]} onPress={() => handleDelete(item.instructor_id)}>
                <Ionicons name="trash-outline" size={16} color="#dc2626" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="people-outline" size={48} color="#C7D9DD" />
            <Text style={styles.empty}>No instructors found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fc" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#130364", padding: 16 },
  headerTitle: { color: "#fff", fontWeight: "700", fontSize: 17 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 14, padding: 14, marginBottom: 12, elevation: 2, gap: 12 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: "#130364", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#C7D9DD", fontWeight: "700", fontSize: 14 },
  name: { fontSize: 14, fontWeight: "700", color: "#1e1e2e" },
  email: { fontSize: 12, color: "#888", marginBottom: 4 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
  badgeText: { fontSize: 9, fontWeight: "700" },
  actions: { flexDirection: "row", gap: 6 },
  actionBtn: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  emptyBox: { alignItems: "center", marginTop: 60, gap: 10 },
  empty: { color: "#aaa", fontSize: 15 },
});