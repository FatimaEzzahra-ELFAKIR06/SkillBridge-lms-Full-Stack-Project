// import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

// export default function CourseCard({ course, navigation }) {
//   return (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => navigation.navigate("CourseDetails", { courseId: course.course_id })}
//       activeOpacity={0.85}
//     >
//       <View style={styles.imageWrapper}>
//         <Image
//           source={{ uri: `http://10.40.16.56:8000/courses/${course.image}` }}
//           style={styles.image}
//         />
//         <View style={styles.badge}>
//           <Text style={styles.badgeText}>{course.category.category_name}</Text>
//         </View>
//       </View>

//       <View style={styles.body}>
//         <Text style={styles.title} numberOfLines={2}>{course.course_title}</Text>
//         <Text style={styles.desc} numberOfLines={2}>
//           {course.course_description?.substring(0, 90)}...
//         </Text>

//         <View style={styles.meta}>
//           <Text style={styles.metaText}>👩‍🏫 {course.instructor?.name}</Text>
//           <Text style={styles.metaText}>⏱ {course.duration_hours} hrs</Text>
//         </View>

//         <TouchableOpacity
//           style={styles.btn}
//           onPress={() => navigation.navigate("CourseDetails", { courseId: course.course_id })}
//         >
//           <Text style={styles.btnText}>View Course</Text>
//         </TouchableOpacity>
//       </View>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "#F0F0DB", borderRadius: 16,
//     marginBottom: 16, overflow: "hidden",
//     elevation: 3, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 6
//   },
//   imageWrapper: { position: "relative" },
//   image: { width: "100%", height: 160 },
//   badge: {
//     position: "absolute", top: 10, left: 10,
//     backgroundColor: "#130364", borderRadius: 20,
//     paddingHorizontal: 10, paddingVertical: 4
//   },
//   badgeText: { color: "#fff", fontSize: 11, fontWeight: "600" },
//   body: { padding: 14 },
//   title: { color: "#130364", fontWeight: "700", fontSize: 15, marginBottom: 6 },
//   desc: { color: "#555", fontSize: 13, marginBottom: 10 },
//   meta: { flexDirection: "row", gap: 12, marginBottom: 12 },
//   metaText: { color: "#555", fontSize: 12 },
//   btn: {
//     backgroundColor: "#130364", borderRadius: 10,
//     paddingVertical: 10, alignItems: "center"
//   },
//   btnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
// });



// import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
// import { FontAwesome5, Ionicons } from "@expo/vector-icons";
// import API from "../services/api";

// // Get base URL from API config (removes /api from end)
// const BASE_URL = API.defaults.baseURL.replace("/api", "");

// export default function CourseCard({ course, navigation }) {
//   return (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => navigation.navigate("CourseDetails", { courseId: course.course_id })}
//       activeOpacity={0.85}
//     >
//       {/* IMAGE */}
//       <View style={styles.imageWrapper}>
//         <Image
//           source={{ uri: `${BASE_URL}/courses/${course.image}` }}
//           style={styles.image}
//           resizeMode="cover"
//         />
//         <View style={styles.badge}>
//           <Text style={styles.badgeText}>{course.category.category_name}</Text>
//         </View>
//       </View>

//       {/* CONTENT */}
//       <View style={styles.body}>
//         <Text style={styles.title} numberOfLines={2}>{course.course_title}</Text>
//         <Text style={styles.desc} numberOfLines={2}>
//           {course.course_description?.substring(0, 90)}...
//         </Text>

//         <View style={styles.meta}>
//           <View style={styles.metaItem}>
//             <FontAwesome5 name="user-tie" size={11} color="#666" />
//             <Text style={styles.metaText}>{course.instructor?.name}</Text>
//           </View>
//           <View style={styles.metaItem}>
//             <Ionicons name="time-outline" size={12} color="#666" />
//             <Text style={styles.metaText}>{course.duration_hours} hrs</Text>
//           </View>
//         </View>

//         <TouchableOpacity
//           style={styles.btn}
//           onPress={() => navigation.navigate("CourseDetails", { courseId: course.course_id })}
//         >
//           <Text style={styles.btnText}>View Course</Text>
//         </TouchableOpacity>
//       </View>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "#F0F0DB",
//     borderRadius: 16,
//     marginBottom: 16,
//     overflow: "hidden",
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//   },
//   imageWrapper: { position: "relative" },
//   image: { width: "100%", height: 160, backgroundColor: "#ddd" },
//   badge: {
//     position: "absolute", top: 10, left: 10,
//     backgroundColor: "#130364",
//     borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4,
//   },
//   badgeText: { color: "#fff", fontSize: 11, fontWeight: "600" },
//   body: { padding: 14 },
//   title: { color: "#130364", fontWeight: "700", fontSize: 15, marginBottom: 6 },
//   desc: { color: "#555", fontSize: 13, marginBottom: 10 },
//   meta: { flexDirection: "row", gap: 14, marginBottom: 12 },
//   metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
//   metaText: { color: "#666", fontSize: 12 },
//   btn: {
//     backgroundColor: "#130364", borderRadius: 10,
//     paddingVertical: 10, alignItems: "center",
//   },
//   btnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
// });

import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import API from "../services/api";

const BASE_URL = API.defaults.baseURL.replace("/api", "");

export default function CourseCard({ course, navigation }) {
  const goToDetails = () => {
    navigation.navigate("CourseDetails", { courseId: course.course_id });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={goToDetails} activeOpacity={0.88}>

      {/* IMAGE */}
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: `${BASE_URL}/courses/${course.image}` }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{course.category?.category_name}</Text>
        </View>
      </View>

      {/* CONTENT */}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>{course.course_title}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {course.course_description?.substring(0, 90)}...
        </Text>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <FontAwesome5 name="user-tie" size={11} color="#666" />
            <Text style={styles.metaText}>{course.instructor?.full_name || "Instructor"}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color="#666" />
            <Text style={styles.metaText}>{course.duration_hours} hrs</Text>
          </View>
        </View>

        {/* ✅ Fixed: using onPress goToDetails directly */}
        <TouchableOpacity style={styles.btn} onPress={goToDetails} activeOpacity={0.8}>
          <Ionicons name="eye-outline" size={15} color="#fff" />
          <Text style={styles.btnText}>View Course</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16, marginBottom: 16,
    overflow: "hidden", elevation: 3,
    shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8,
    borderWidth: 1, borderColor: "#f0f0f0",
  },
  imageWrapper: { position: "relative" },
  image: { width: "100%", height: 160, backgroundColor: "#C7D9DD" },
  badge: {
    position: "absolute", top: 10, left: 10,
    backgroundColor: "#130364", borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "600" },
  body: { padding: 14 },
  title: { color: "#130364", fontWeight: "700", fontSize: 15, marginBottom: 6 },
  desc: { color: "#777", fontSize: 13, marginBottom: 10, lineHeight: 18 },
  meta: { flexDirection: "row", gap: 14, marginBottom: 12 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { color: "#666", fontSize: 12 },
  btn: {
    backgroundColor: "#130364", borderRadius: 10,
    paddingVertical: 11, alignItems: "center",
    flexDirection: "row", justifyContent: "center", gap: 6,
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});