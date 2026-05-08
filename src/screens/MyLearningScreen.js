// import { useEffect, useState } from "react";
// import {
//   View, Text, FlatList, TouchableOpacity,
//   Image, StyleSheet, ActivityIndicator, SafeAreaView
// } from "react-native";
// import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
// import API from "../services/api";
// import { getToken, getStudentId } from "../services/storage";

// export default function MyLearningScreen({ navigation }) {
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const BASE_URL = API.defaults.baseURL.replace("/api", "");

//   useEffect(() => { fetchMyCourses(); }, []);

//   const fetchMyCourses = async () => {
//     try {
//       const studentId = await getStudentId();
//       const token = await getToken();
//       const res = await API.get(`/student/${studentId}/my-courses`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setCourses(res.data.courses || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return (
//     <View style={styles.center}>
//       <ActivityIndicator size="large" color="#130364" />
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Ionicons name="arrow-back" size={24} color="#130364" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>My Learning</Text>
//         <View style={{ width: 24 }} />
//       </View>

//       {/* STATS */}
//       <View style={styles.statsRow}>
//         <View style={styles.statCard}>
//           <FontAwesome5 name="book-open" size={18} color="#130364" />
//           <Text style={styles.statNum}>{courses.length}</Text>
//           <Text style={styles.statLabel}>Enrolled</Text>
//         </View>
//         <View style={styles.statCard}>
//           <FontAwesome5 name="check-circle" size={18} color="#16a34a" />
//           <Text style={styles.statNum}>
//             {courses.filter(c => c.completed_status).length}
//           </Text>
//           <Text style={styles.statLabel}>Completed</Text>
//         </View>
//       </View>

//       {courses.length === 0 ? (
//         <View style={styles.empty}>
//           <FontAwesome5 name="graduation-cap" size={48} color="#ccc" />
//           <Text style={styles.emptyText}>No courses yet</Text>
//           <Text style={styles.emptySubText}>Start learning something new!</Text>
//           <TouchableOpacity
//             style={styles.browseBtn}
//             onPress={() => navigation.navigate("Dashboard")}
//           >
//             <Text style={styles.browseBtnText}>Browse Courses</Text>
//           </TouchableOpacity>
//         </View>
//       ) : (
//         <FlatList
//           data={courses}
//           keyExtractor={(item) => String(item.course_id)}
//           contentContainerStyle={{ padding: 16 }}
//           renderItem={({ item }) => (
//             <TouchableOpacity
//               style={styles.card}
//               onPress={() => navigation.navigate("CourseLearn", { courseId: item.course_id })}
//             >
//               <Image
//                 source={{ uri: `${BASE_URL}/courses/${item.image}` }}
//                 style={styles.cardImage}
//               />
//               <View style={styles.cardBody}>
//                 <Text style={styles.cardTitle} numberOfLines={2}>
//                   {item.course_title}
//                 </Text>
//                 <Text style={styles.cardCategory}>
//                   {item.category?.category_name}
//                 </Text>
//                 <View style={styles.cardMeta}>
//                   <Ionicons name="time-outline" size={13} color="#888" />
//                   <Text style={styles.metaText}>{item.duration_hours} hrs</Text>
//                 </View>
//                 <TouchableOpacity
//                   style={styles.continueBtn}
//                   onPress={() => navigation.navigate("CourseLearn", { courseId: item.course_id })}
//                 >
//                   <Ionicons name="play-circle" size={14} color="#fff" />
//                   <Text style={styles.continueBtnText}>Continue Learning</Text>
//                 </TouchableOpacity>
//               </View>
//             </TouchableOpacity>
//           )}
//         />
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f8f9fc" },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#eee" },
//   headerTitle: { fontSize: 18, fontWeight: "700", color: "#130364" },
//   statsRow: { flexDirection: "row", gap: 12, padding: 16 },
//   statCard: { flex: 1, backgroundColor: "#fff", borderRadius: 14, padding: 16, alignItems: "center", gap: 6, elevation: 2 },
//   statNum: { fontSize: 24, fontWeight: "700", color: "#130364" },
//   statLabel: { fontSize: 12, color: "#888" },
//   empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40, gap: 10 },
//   emptyText: { fontSize: 18, fontWeight: "700", color: "#333" },
//   emptySubText: { fontSize: 14, color: "#888" },
//   browseBtn: { backgroundColor: "#130364", borderRadius: 12, paddingHorizontal: 24, paddingVertical: 12, marginTop: 10 },
//   browseBtnText: { color: "#fff", fontWeight: "700" },
//   card: { backgroundColor: "#fff", borderRadius: 16, marginBottom: 14, overflow: "hidden", elevation: 2 },
//   cardImage: { width: "100%", height: 130 },
//   cardBody: { padding: 12 },
//   cardTitle: { fontSize: 15, fontWeight: "700", color: "#130364", marginBottom: 4 },
//   cardCategory: { fontSize: 12, color: "#5B5FEF", marginBottom: 6 },
//   cardMeta: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 10 },
//   metaText: { fontSize: 12, color: "#888" },
//   continueBtn: { backgroundColor: "#130364", borderRadius: 10, paddingVertical: 10, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 6 },
//   continueBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
// });


import { useEffect, useState } from "react";
import {
  View, Text, FlatList, TouchableOpacity,
  Image, StyleSheet, ActivityIndicator, SafeAreaView
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import API from "../services/api";
import { getToken, getStudentId } from "../services/storage";

const BASE_URL = API.defaults.baseURL.replace("/api", "");

export default function MyLearningScreen({ navigation }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchMyCourses(); }, []);

  const fetchMyCourses = async () => {
    try {
      const studentId = await getStudentId();
      const token = await getToken();
      const res = await API.get(`/student/${studentId}/my-courses`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#130364" />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Learning</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* STATS */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <FontAwesome5 name="book-open" size={20} color="#130364" />
          <Text style={styles.statNum}>{courses.length}</Text>
          <Text style={styles.statLabel}>Enrolled</Text>
        </View>
        <View style={[styles.statCard, { borderLeftWidth: 1, borderLeftColor: "#eee" }]}>
          <Ionicons name="checkmark-circle" size={22} color="#16a34a" />
          <Text style={styles.statNum}>
            {courses.filter(c => c.completed_status).length}
          </Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      {courses.length === 0 ? (
        <View style={styles.empty}>
          <FontAwesome5 name="graduation-cap" size={50} color="#C7D9DD" />
          <Text style={styles.emptyText}>No courses yet</Text>
          <Text style={styles.emptySubText}>Start learning something new!</Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => navigation.navigate("Dashboard")}
          >
            <Text style={styles.browseBtnText}>Browse Courses</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={courses}
          keyExtractor={(item) => String(item.course_id)}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: `${BASE_URL}/courses/${item.image}` }}
                style={styles.cardImage}
              />
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle} numberOfLines={2}>{item.course_title}</Text>
                <Text style={styles.cardCategory}>{item.category?.category_name}</Text>
                <View style={styles.cardMeta}>
                  <Ionicons name="time-outline" size={13} color="#888" />
                  <Text style={styles.metaText}>{item.duration_hours} hrs</Text>
                </View>
                {/* ✅ Fixed: navigate to CourseLearn */}
                <TouchableOpacity
                  style={styles.continueBtn}
                  onPress={() => navigation.navigate("CourseLearn", { courseId: item.course_id })}
                  activeOpacity={0.8}
                >
                  <Ionicons name="play-circle" size={16} color="#fff" />
                  <Text style={styles.continueBtnText}>Continue Learning</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fc" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: "#130364", padding: 16,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },
  statsRow: { flexDirection: "row", backgroundColor: "#fff", margin: 16, borderRadius: 16, elevation: 2 },
  statCard: { flex: 1, alignItems: "center", paddingVertical: 20, gap: 4 },
  statNum: { fontSize: 26, fontWeight: "700", color: "#130364" },
  statLabel: { fontSize: 12, color: "#888" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40, gap: 12 },
  emptyText: { fontSize: 18, fontWeight: "700", color: "#333" },
  emptySubText: { fontSize: 14, color: "#888" },
  browseBtn: { backgroundColor: "#130364", borderRadius: 12, paddingHorizontal: 28, paddingVertical: 14, marginTop: 6 },
  browseBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  card: { backgroundColor: "#fff", borderRadius: 16, marginBottom: 14, overflow: "hidden", elevation: 2, borderWidth: 1, borderColor: "#f0f0f0" },
  cardImage: { width: "100%", height: 140, backgroundColor: "#C7D9DD" },
  cardBody: { padding: 12 },
  cardTitle: { fontSize: 15, fontWeight: "700", color: "#130364", marginBottom: 4 },
  cardCategory: { fontSize: 12, color: "#5B5FEF", marginBottom: 6 },
  cardMeta: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 10 },
  metaText: { fontSize: 12, color: "#888" },
  continueBtn: {
    backgroundColor: "#130364", borderRadius: 10,
    paddingVertical: 11, flexDirection: "row",
    alignItems: "center", justifyContent: "center", gap: 6,
  },
  continueBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
});