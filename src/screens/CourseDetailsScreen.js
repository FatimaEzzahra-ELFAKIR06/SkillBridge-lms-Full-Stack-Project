import { useEffect, useState } from "react";
import {
  View, Text, Image, TouchableOpacity,
  ScrollView, StyleSheet, ActivityIndicator, Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import API from "../services/api";
import { getToken, getStudentId } from "../services/storage";

export default function CourseDetailsScreen({ route, navigation }) {
  const { courseId } = route.params;
  const [course, setCourse] = useState(null);
  const [sectionsCount, setSectionsCount] = useState(0);
  const [enrolled, setEnrolled] = useState(false);
  const [finalAccess, setFinalAccess] = useState(null);
  const [loading, setLoading] = useState(true);
  const BASE_URL = API.defaults.baseURL.replace("/api", "");

  useEffect(() => {
    fetchCourse();
    checkFinalAccess();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const res = await API.get(`/student/course/${courseId}`);
      const studentId = await getStudentId();
      setCourse(res.data.course);
      setSectionsCount(res.data.sections_count);
      const isEnrolled = res.data.course.enrollments?.some(
        (e) => e.student_id == Number(studentId)
      );
      setEnrolled(isEnrolled);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkFinalAccess = async () => {
    try {
      const token = await getToken();
      const res = await API.get(`/course/${courseId}/final-quiz-access`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFinalAccess(res.data);
    } catch (err) { console.error(err); }
  };

const handleEnroll = async () => {
  try {
    const studentId = await getStudentId();
    const token = await getToken();

    console.log("studentId:", studentId);

    await API.post(
      "/student/enroll",
      {
        student_id: Number(studentId),
        course_id: courseId
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setEnrolled(true);
    navigation.navigate("CourseLearn", { courseId });

  } catch (err) {
    console.log("Enroll error:", err.response?.data);
    Alert.alert("Error", err.response?.data?.message);
  }
};

  if (loading) return <ActivityIndicator style={{ flex: 1 }} color="#130364" size="large" />;
  if (!course) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
<TouchableOpacity
  onPress={() => navigation.goBack()}
  style={{ flexDirection: "row", alignItems: "center", padding: 16, gap: 8 }}
>
  <Ionicons name="arrow-back" size={22} color="#130364" />
  <Text style={{ color: "#130364", fontWeight: "600" }}>Back</Text>
</TouchableOpacity>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{course.category?.category_name}</Text>
      </View>

      <Image
        // source={{ uri: `http://10.40.16.56:8000/courses/${course.image}` }}
        source={{ uri: `${BASE_URL}/courses/${course.image}` }}
        style={styles.image}
      />

      <View style={styles.body}>
        <Text style={styles.title}>{course.course_title}</Text>
        <Text style={styles.desc}>{course.course_description}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.meta}>👩‍🏫 {course.instructor?.full_name}</Text>
          <Text style={styles.meta}>📚 {course.lessons_count} Lessons</Text>
          <Text style={styles.meta}>🧩 {sectionsCount} Sections</Text>
          <Text style={styles.meta}>⏱ {course.duration_hours} hrs</Text>
        </View>

        {!enrolled ? (
          <TouchableOpacity style={styles.enrollBtn} onPress={handleEnroll}>
            <Text style={styles.enrollBtnText}>Enroll Now</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.enrollBtn, { backgroundColor: "#16a34a" }]}
            onPress={() => navigation.navigate("CourseLearn", { courseId })}
          >
            <Text style={styles.enrollBtnText}>Go to Course</Text>
          </TouchableOpacity>
        )}

        {finalAccess && (
          finalAccess.allowed ? (
            <TouchableOpacity
  style={[styles.enrollBtn, { backgroundColor: "#7c3aed", marginTop: 12 }]}
  onPress={() =>
    navigation.navigate("QuizScreen", {
      quizId: finalAccess.final_quiz_id
    })
  }
>
  <Text style={styles.enrollBtnText}> Take Final Quiz</Text>
</TouchableOpacity>
          ) : (
            <View style={styles.lockedBox}>
              <Text style={styles.lockedText}>
                 Final Quiz Locked — Pass all quizzes first ({finalAccess.passed}/{finalAccess.total})
              </Text>
            </View>
          )
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f0ff" },
  badge: {
    margin: 16, alignSelf: "flex-start",
    backgroundColor: "#130364", borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 6
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  image: { width: "100%", height: 220 },
  body: { padding: 16 },
  title: { fontSize: 22, fontWeight: "700", color: "#130364", marginBottom: 10 },
  desc: { color: "#555", fontSize: 14, lineHeight: 22, marginBottom: 16 },
  metaRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  meta: { color: "#444", fontSize: 13, backgroundColor: "#e8e8f0", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  enrollBtn: { backgroundColor: "#130364", borderRadius: 14, padding: 16, alignItems: "center" },
  enrollBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  lockedBox: { backgroundColor: "#f3f4f6", borderRadius: 12, padding: 14, marginTop: 12 },
  lockedText: { color: "#555", fontSize: 13 },
});