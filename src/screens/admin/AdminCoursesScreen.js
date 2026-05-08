// import { useEffect, useState } from "react";
// import {
//   View, Text, FlatList, TouchableOpacity,
//   StyleSheet, ActivityIndicator, SafeAreaView, Alert, Image
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import API from "../../services/api";

// const BASE_URL = API.defaults.baseURL.replace("/api", "");

// export default function AdminCoursesScreen({ navigation }) {
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => { fetchCourses(); }, []);

// const fetchCourses = async () => {
//   try {
//     const token = await AsyncStorage.getItem("auth_token"); 
//     const res = await API.get("/admin/courses", {
//       headers: { Authorization: `Bearer ${token}` }
//     });
//     setCourses(res.data.courses || []);
//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(false);
//   }
// };

//   const handleApprove = async (id) => {
//     try {
//       await API.put(`/admin/courses/${id}/approve`);
//       Alert.alert("Approved", "Course is now published!");
//       fetchCourses();
//     } catch { Alert.alert("Error", "Could not approve."); }
//   };

//   const handleReject = async (id) => {
//     Alert.alert("Reject", "Reject this course?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Reject", style: "destructive",
//         onPress: async () => {
//           try {
//             await API.put(`/admin/courses/${id}/reject`);
//             fetchCourses();
//           } catch { Alert.alert("Error", "Could not reject."); }
//         }
//       }
//     ]);
//   };

//   const handleDelete = async (id) => {
//     Alert.alert("Delete", "Permanently delete this course?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Delete", style: "destructive",
//         onPress: async () => {
//           try {
//             await API.delete(`/admin/courses/${id}`);
//             fetchCourses();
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
//         <Text style={styles.headerTitle}>Courses ({courses.length})</Text>
//         <View style={{ width: 22 }} />
//       </View>

//       <FlatList
//         data={courses}
//         keyExtractor={(item) => String(item.course_id)}
//         contentContainerStyle={{ padding: 16 }}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Image
//               source={{ uri: `${BASE_URL}/courses/${item.image}` }}
//               style={styles.thumb}
//             />
//             <View style={{ flex: 1 }}>
//               <Text style={styles.courseTitle} numberOfLines={2}>{item.course_title}</Text>
//               <Text style={styles.instructor}>{item.instructor?.full_name || "Instructor"}</Text>
//               <View style={[
//                 styles.badge,
//                 { backgroundColor: item.status === "published" ? "#dcfce7" : item.status === "rejected" ? "#fee2e2" : "#fef9c3" }
//               ]}>
//                 <Text style={[
//                   styles.badgeText,
//                   { color: item.status === "published" ? "#059669" : item.status === "rejected" ? "#dc2626" : "#b45309" }
//                 ]}>
//                   {item.status?.toUpperCase()}
//                 </Text>
//               </View>
//             </View>

//             <View style={styles.actions}>
//               {item.status !== "published" && (
//                 <TouchableOpacity
//                   style={[styles.actionBtn, { backgroundColor: "#dcfce7" }]}
//                   onPress={() => handleApprove(item.course_id)}
//                 >
//                   <Ionicons name="checkmark" size={18} color="#059669" />
//                 </TouchableOpacity>
//               )}
//               {item.status !== "rejected" && (
//                 <TouchableOpacity
//                   style={[styles.actionBtn, { backgroundColor: "#fef9c3" }]}
//                   onPress={() => handleReject(item.course_id)}
//                 >
//                   <Ionicons name="close" size={18} color="#b45309" />
//                 </TouchableOpacity>
//               )}
//               <TouchableOpacity
//                 style={[styles.actionBtn, { backgroundColor: "#fee2e2" }]}
//                 onPress={() => handleDelete(item.course_id)}
//               >
//                 <Ionicons name="trash-outline" size={16} color="#dc2626" />
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//         ListEmptyComponent={
//           <Text style={styles.empty}>No courses found.</Text>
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
//   card: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 14, padding: 12, marginBottom: 12, elevation: 2, gap: 12 },
//   thumb: { width: 70, height: 60, borderRadius: 10, backgroundColor: "#C7D9DD" },
//   courseTitle: { fontSize: 13, fontWeight: "700", color: "#1e1e2e", marginBottom: 2 },
//   instructor: { fontSize: 11, color: "#888", marginBottom: 4 },
//   badge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
//   badgeText: { fontSize: 9, fontWeight: "700" },
//   actions: { flexDirection: "column", gap: 6 },
//   actionBtn: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
//   empty: { textAlign: "center", color: "#aaa", marginTop: 40 },
// });


import { useEffect, useState } from "react";
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, SafeAreaView, Alert, Image
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../../services/api";

const BASE_URL = API.defaults.baseURL.replace("/api", "");

export default function AdminCoursesScreen({ navigation }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchCourses(); }, []);

  const fetchCourses = async () => {
    try {
      const token = await AsyncStorage.getItem("auth_token");
      const res = await API.get("/admin/courses", {
        headers: { Authorization: `Bearer ${token}` }
      });
      // ✅ Handle all possible response shapes
      const data = res.data;
      const list = data.courses || data.data || (Array.isArray(data) ? data : []);
      setCourses(list);
    } catch (err) {
      Alert.alert("Error", "Could not load courses.");
    } finally {
      setLoading(false);
    }
  };

  const getToken = () => AsyncStorage.getItem("auth_token");

  const handleApprove = async (id) => {
    try {
      const token = await getToken();
      await API.put(`/admin/courses/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      Alert.alert("Approved!", "Course is now published.");
      fetchCourses();
    } catch { Alert.alert("Error", "Could not approve."); }
  };

  const handleReject = async (id) => {
    Alert.alert("Reject", "Reject this course?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reject", style: "destructive",
        onPress: async () => {
          try {
            const token = await getToken();
            await API.put(`/admin/courses/${id}/reject`, {}, {
              headers: { Authorization: `Bearer ${token}` }
            });
            fetchCourses();
          } catch { Alert.alert("Error", "Could not reject."); }
        }
      }
    ]);
  };

  const handleDelete = async (id) => {
    Alert.alert("Delete", "Permanently delete this course?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete", style: "destructive",
        onPress: async () => {
          try {
            const token = await getToken();
            await API.delete(`/admin/courses/${id}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            fetchCourses();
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
        <Text style={styles.headerTitle}>Courses ({courses.length})</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={courses}
        keyExtractor={(item) => String(item.course_id)}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: `${BASE_URL}/courses/${item.image}` }}
              style={styles.thumb}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.courseTitle} numberOfLines={2}>
                {item.course_title}
              </Text>
              <Text style={styles.instructor}>
                {item.instructor?.full_name || "Instructor"}
              </Text>
              <View style={[
                styles.badge,
                { backgroundColor: item.status === "published" ? "#dcfce7" : item.status === "rejected" ? "#fee2e2" : "#fef9c3" }
              ]}>
                <Text style={[
                  styles.badgeText,
                  { color: item.status === "published" ? "#059669" : item.status === "rejected" ? "#dc2626" : "#b45309" }
                ]}>
                  {item.status?.toUpperCase()}
                </Text>
              </View>
            </View>
            <View style={styles.actions}>
              {item.status !== "published" && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#dcfce7" }]} onPress={() => handleApprove(item.course_id)}>
                  <Ionicons name="checkmark" size={18} color="#059669" />
                </TouchableOpacity>
              )}
              {item.status !== "rejected" && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#fef9c3" }]} onPress={() => handleReject(item.course_id)}>
                  <Ionicons name="close" size={18} color="#b45309" />
                </TouchableOpacity>
              )}
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#fee2e2" }]} onPress={() => handleDelete(item.course_id)}>
                <Ionicons name="trash-outline" size={16} color="#dc2626" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="book-outline" size={48} color="#C7D9DD" />
            <Text style={styles.empty}>No courses found.</Text>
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
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 14, padding: 12, marginBottom: 12, elevation: 2, gap: 12 },
  thumb: { width: 70, height: 60, borderRadius: 10, backgroundColor: "#C7D9DD" },
  courseTitle: { fontSize: 13, fontWeight: "700", color: "#1e1e2e", marginBottom: 2 },
  instructor: { fontSize: 11, color: "#888", marginBottom: 4 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
  badgeText: { fontSize: 9, fontWeight: "700" },
  actions: { flexDirection: "column", gap: 6 },
  actionBtn: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  emptyBox: { alignItems: "center", marginTop: 60, gap: 10 },
  empty: { color: "#aaa", fontSize: 15 },
});