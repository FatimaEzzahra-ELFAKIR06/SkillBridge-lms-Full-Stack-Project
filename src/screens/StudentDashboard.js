// import { useEffect, useState } from "react";
// import {
//   View, Text, FlatList, TextInput,
//   StyleSheet, ActivityIndicator, SafeAreaView
// } from "react-native";
// import API from "../services/api";
// import { getToken, getStudentId } from "../services/storage";
// import CourseCard from "../components/CourseCard";
// import WelcomeBanner from "../components/WelcomeBanner";
// import TrendingCourses from "../components/TrendingCourses";

// export default function StudentDashboard({ navigation }) {
//   const [courses, setCourses] = useState([]);
//   const [recentMessages, setRecentMessages] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadDashboard();
//     loadMessages();
//   }, []);

//   const loadDashboard = async () => {
//     try {
//       const token = await getToken();
//       const res = await API.get("/student/dashboard", {
//         headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }
//       });
//       setCourses(res.data.courses);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadMessages = async () => {
//     try {
//       const token = await getToken();
//       const studentId = await getStudentId();
//       const res = await API.get(`/student/${studentId}/discussion-notifications`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setRecentMessages(res.data.slice(0, 3));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const filtered = courses.filter((c) =>
//     c.course_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     c.category.category_name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#130364" />
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         data={filtered}
//         keyExtractor={(item) => String(item.course_id)}
//         ListHeaderComponent={
//           <>
//             <WelcomeBanner recentMessages={recentMessages} />

//             {/* SEARCH BAR */}
//             <View style={styles.searchWrapper}>
//               <TextInput
//                 style={styles.search}
//                 placeholder="🔍  Search courses..."
//                 value={searchTerm}
//                 onChangeText={setSearchTerm}
//                 placeholderTextColor="#aaa"
//               />
//             </View>

//             <TrendingCourses courses={filtered} />

//             <Text style={styles.sectionTitle}>🎓 All Courses</Text>
//           </>
//         }
//         renderItem={({ item }) => (
//           <View style={{ paddingHorizontal: 16 }}>
//             <CourseCard course={item} navigation={navigation} />
//           </View>
//         )}
//         ListEmptyComponent={
//           <Text style={styles.empty}>No courses found.</Text>
//         }
//         contentContainerStyle={{ paddingBottom: 40 }}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f3f0ff" },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   searchWrapper: { paddingHorizontal: 16, marginVertical: 10 },
//   search: {
//     backgroundColor: "#fff", borderRadius: 14, padding: 13,
//     fontSize: 14, color: "#333",
//     elevation: 2, shadowColor: "#000", shadowOpacity: 0.07
//   },
//   sectionTitle: {
//     fontSize: 18, fontWeight: "700", color: "#130364",
//     paddingHorizontal: 16, marginBottom: 8, marginTop: 4
//   },
//   empty: { textAlign: "center", color: "#aaa", marginTop: 40, fontSize: 15 },
// });


// import { useEffect, useState } from "react";
// import {
//   View, Text, FlatList, TextInput,
//   StyleSheet, ActivityIndicator, SafeAreaView
// } from "react-native";
// import API from "../services/api";
// import { getToken, getStudentId } from "../services/storage";
// import CourseCard from "../components/CourseCard";
// import WelcomeBanner from "../components/WelcomeBanner";
// import HeroBanner from "../components/HeroBanner";
// import TrendingCourses from "../components/TrendingCourses";
// import CategoryNav from "../components/CategoryNav";
// import RecentDiscussions from "../components/RecentDiscussions";
// import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

// export default function StudentDashboard({ navigation }) {
//   const [courses, setCourses] = useState([]);
//   const [recentMessages, setRecentMessages] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadDashboard();
//     loadMessages();
//   }, []);

//   const loadDashboard = async () => {
//     try {
//       const token = await getToken();
//       const res = await API.get("/student/dashboard", {
//         headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
//       });
//       setCourses(res.data.courses);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadMessages = async () => {
//     try {
//       const token = await getToken();
//       const studentId = await getStudentId();
//       const res = await API.get(`/student/${studentId}/discussion-notifications`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setRecentMessages(res.data.slice(0, 3));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const filtered = courses.filter((c) => {
//     const matchSearch =
//       c.course_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.category.category_name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchCat =
//       selectedCategory === "all" ||
//       c.category.category_name === selectedCategory;
//     return matchSearch && matchCat;
//   });

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#130364" />
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         data={filtered}
//         keyExtractor={(item) => String(item.course_id)}
//         showsVerticalScrollIndicator={false}
//         ListHeaderComponent={
//           <>
//             {/* WELCOME BANNER */}
//             <WelcomeBanner navigation={navigation} />

//             {/* SEARCH BAR */}
//             <View style={styles.searchWrapper}>
//               <TextInput
//                 style={styles.search}
//                 placeholder="🔍  Search courses or categories..."
//                 value={searchTerm}
//                 onChangeText={setSearchTerm}
//                 placeholderTextColor="#aaa"
//               />
//             </View>

//             {/* HERO BANNER */}
//             <HeroBanner />

//             {/* RECENT DISCUSSIONS */}
//             <RecentDiscussions
//               messages={recentMessages}
//               navigation={navigation}
//             />

//             {/* CATEGORY NAV */}
//             <CategoryNav
//               selected={selectedCategory}
//               onSelect={setSelectedCategory}
//             />

//             {/* TRENDING */}
//             <TrendingCourses courses={filtered} />

//             <View style={styles.sectionHeader}>
//   <FontAwesome5 name="graduation-cap" size={16} color="#130364" />
//   <Text style={styles.sectionTitle}>All Courses</Text>
// </View>
//           </>
//         }
//         renderItem={({ item }) => (
//           <View style={{ paddingHorizontal: 16 }}>
//             <CourseCard course={item} navigation={navigation} />
//           </View>
//         )}
//         ListEmptyComponent={
//           <Text style={styles.empty}>No courses found.</Text>
//         }
//         contentContainerStyle={{ paddingBottom: 100 }}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f8f9fc" },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   searchWrapper: { paddingHorizontal: 16, marginVertical: 10 },
//   search: {
//     backgroundColor: "#fff",
//     borderRadius: 14,
//     padding: 13,
//     fontSize: 14,
//     color: "#333",
//     elevation: 2,
//     shadowColor: "#000",
//     shadowOpacity: 0.07,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#130364",
//     paddingHorizontal: 16,
//     marginBottom: 8,
//     marginTop: 4,
//   },
//   empty: { textAlign: "center", color: "#aaa", marginTop: 40, fontSize: 15 },
//   sectionHeader: {
//   flexDirection: "row",
//   alignItems: "center",
//   gap: 8,
//   paddingHorizontal: 16,
//   marginBottom: 8,
//   marginTop: 4,
// },
// sectionTitle: {
//   fontSize: 18,
//   fontWeight: "700",
//   color: "#130364",
// },
// });

import { useEffect, useState } from "react";
import {
  View, Text, FlatList, TextInput,
  StyleSheet, ActivityIndicator, SafeAreaView,
  TouchableOpacity, StatusBar
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../services/api";
import { getToken, getStudentId } from "../services/storage";
import CourseCard from "../components/CourseCard";
import WelcomeBanner from "../components/WelcomeBanner";
import HeroBanner from "../components/HeroBanner";
import TrendingCourses from "../components/TrendingCourses";
import CategoryNav from "../components/CategoryNav";
import RecentDiscussions from "../components/RecentDiscussions";

export default function StudentDashboard({ navigation }) {
  const [courses, setCourses] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);
  // const [searchTerm, setSearchTerm] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadDashboard();
    loadMessages();
    AsyncStorage.getItem("user").then(u => { if (u) setUser(JSON.parse(u)); });
  }, []);

  const getInitials = (name) => {
    if (!name) return "S";
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  const loadDashboard = async () => {
    try {
      const token = await getToken();
      const res = await API.get("/student/dashboard", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async () => {
    try {
      const token = await getToken();
      const studentId = await getStudentId();
      const res = await API.get(`/student/${studentId}/discussion-notifications`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRecentMessages(res.data.slice(0, 3));
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = courses.filter((c) => {
    const matchSearch =
      c.course_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.category_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat =
      selectedCategory === "all" || c.category.category_name === selectedCategory;
    return matchSearch && matchCat;
  });

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#130364" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#130364" barStyle="light-content" />

      {/* ── TOP NAVBAR ── */}
      <View style={styles.navbar}>
        <View style={styles.navLeft}>
          <View style={styles.logoBox}>
            <Ionicons name="school" size={16} color="#fff" />
          </View>
          <Text style={styles.logoText}>SkillBridge</Text>
        </View>

        <View style={styles.navSearch}>
          <Ionicons name="search-outline" size={15} color="#aaa" />
          <TextInput
            style={styles.navSearchInput}
            placeholder="Search..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.navRight}>
          <TouchableOpacity
            style={styles.navIconBtn}
            onPress={() => navigation.navigate("MyLearning")}
          >
            <FontAwesome5 name="book-open" size={16} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.avatarBtn}
            onPress={() => navigation.navigate("Profile")}
          >
            <Text style={styles.avatarText}>{getInitials(user?.full_name)}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── CONTENT ── */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.course_id)}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <WelcomeBanner navigation={navigation} />
            <HeroBanner />
            <RecentDiscussions messages={recentMessages} navigation={navigation} />
            <CategoryNav selected={selectedCategory} onSelect={setSelectedCategory} />
            <TrendingCourses courses={filtered} navigation={navigation} />
            <View style={styles.sectionHeader}>
              <FontAwesome5 name="graduation-cap" size={16} color="#130364" />
              <Text style={styles.sectionTitle}>All Courses</Text>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 16 }}>
            <CourseCard course={item} navigation={navigation} />
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No courses found.</Text>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fc" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  // Navbar
  navbar: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#130364",
    paddingHorizontal: 12, paddingVertical: 10, gap: 8,
  },
  navLeft: { flexDirection: "row", alignItems: "center", gap: 6 },
  logoBox: { width: 28, height: 28, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 7, alignItems: "center", justifyContent: "center" },
  logoText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  navSearch: {
    flex: 1, flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, gap: 5,
  },
  navSearchInput: { flex: 1, color: "#fff", fontSize: 13, padding: 0 },
  navRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  navIconBtn: { padding: 4 },
  avatarBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: "#C7D9DD", alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 12, fontWeight: "700", color: "#130364" },

  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, marginBottom: 8, marginTop: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#130364" },
  empty: { textAlign: "center", color: "#aaa", marginTop: 40, fontSize: 15 },
});