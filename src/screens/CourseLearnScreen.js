



import { useEffect, useState } from "react";
import {
  View, Text, TouchableOpacity,
  ScrollView, StyleSheet, Linking
} from "react-native";
import { WebView } from "react-native-webview";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import API from "../services/api";

// Converts YouTube URL to embed URL
const getYouTubeEmbedUrl = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  return null;
};

export default function CourseLearnScreen({ route, navigation }) {
  const { courseId } = route.params;
  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);

  useEffect(() => { fetchCourse(); }, []);

  const fetchCourse = async () => {
    try {
      const res = await API.get(`/student/course/${courseId}`);
      const courseData = res.data.course;
      setCourse(courseData);
      // Auto-open first lesson
      const firstLesson = courseData.sections?.[0]?.lessons?.[0];
      if (firstLesson) setActiveLesson(firstLesson);
    } catch (err) { console.error(err); }
  };

  if (!course) return (
    <View style={styles.center}>
      <Ionicons name="reload" size={32} color="#130364" />
    </View>
  );

  return (
    <View style={styles.container}>

      {/* TOP BAR */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#130364" />
        </TouchableOpacity>
        <Text style={styles.topBarTitle} numberOfLines={1}>
          {course.course_title}
        </Text>
      </View>

      <View style={styles.body}>

        {/* SIDEBAR */}
        <ScrollView style={styles.sidebar}>
          {course.sections.map((section) => (
            <View key={section.section_id} style={{ marginBottom: 16 }}>

              <Text style={styles.sectionTitle}>{section.section_title}</Text>

              {section.lessons.map((lesson) => {
                const isActive = activeLesson?.lesson_id === lesson.lesson_id;
                return (
                  <TouchableOpacity
                    key={lesson.lesson_id}
                    onPress={() => setActiveLesson(lesson)}
                    style={[styles.lessonItem, isActive && styles.activeLessonItem]}
                  >
                    <Ionicons
                      name={
                        lesson.type === "video" ? "play-circle-outline"
                        : lesson.type === "pdf" ? "document-text-outline"
                        : "reader-outline"
                      }
                      size={14}
                      color={isActive ? "#fff" : "#666"}
                    />
                    <Text style={[styles.lessonText, isActive && { color: "#fff" }]} numberOfLines={2}>
                      {lesson.lesson_title}
                    </Text>
                  </TouchableOpacity>
                );
              })}

              {section.quiz && (
                <TouchableOpacity
                  style={styles.quizBtn}
                  onPress={() => navigation.navigate("QuizScreen", { quizId: section.quiz.quiz_id })}
                >
                  <FontAwesome5 name="clipboard-list" size={13} color="#fff" />
                  <Text style={styles.quizBtnText}>Take Quiz</Text>
                </TouchableOpacity>
              )}

            </View>
          ))}
        </ScrollView>

        {/* CONTENT */}
        <ScrollView style={styles.content}>
          {activeLesson ? (
            <>
              <Text style={styles.lessonTitle}>{activeLesson.lesson_title}</Text>

              {/* VIDEO — YouTube embed */}
              {activeLesson.type === "video" && (() => {
                const embedUrl = getYouTubeEmbedUrl(activeLesson.video_url);
                return embedUrl ? (
                  <View style={styles.videoWrapper}>
                    <WebView
                      source={{ uri: embedUrl }}
                      style={styles.video}
                      allowsFullscreenVideo
                      javaScriptEnabled
                    />
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.linkBtn}
                    onPress={() => Linking.openURL(activeLesson.video_url)}
                  >
                    <Ionicons name="play-circle" size={18} color="#fff" />
                    <Text style={styles.linkBtnText}>Open Video</Text>
                  </TouchableOpacity>
                );
              })()}

              {/* PDF */}
              {activeLesson.type === "pdf" && (
                <TouchableOpacity
                  style={[styles.linkBtn, { backgroundColor: "#dc2626" }]}
                  onPress={() => Linking.openURL(activeLesson.pdf_url)}
                >
                  <Ionicons name="document-text" size={18} color="#fff" />
                  <Text style={styles.linkBtnText}>Open PDF</Text>
                </TouchableOpacity>
              )}

              {/* TEXT */}
              {activeLesson.type === "text" && (
                <Text style={styles.textContent}>{activeLesson.text_content}</Text>
              )}
            </>
          ) : (
            <View style={styles.center}>
              <FontAwesome5 name="hand-point-left" size={32} color="#ccc" />
              <Text style={{ color: "#aaa", marginTop: 10 }}>Select a lesson</Text>
            </View>
          )}
        </ScrollView>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fc" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  topBar: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#eee" },
  topBarTitle: { flex: 1, fontSize: 15, fontWeight: "700", color: "#130364" },
  body: { flex: 1, flexDirection: "row" },
  sidebar: { width: "38%", backgroundColor: "#f0f0f8", padding: 10 },
  sectionTitle: { fontSize: 12, fontWeight: "700", color: "#130364", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 },
  lessonItem: { flexDirection: "row", alignItems: "flex-start", gap: 6, padding: 8, borderRadius: 8, marginBottom: 4, backgroundColor: "#fff" },
  activeLessonItem: { backgroundColor: "#130364" },
  lessonText: { flex: 1, fontSize: 12, color: "#333" },
  quizBtn: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#7c3aed", padding: 8, borderRadius: 8, marginTop: 6, justifyContent: "center" },
  quizBtnText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  content: { flex: 1, padding: 14 },
  lessonTitle: { fontSize: 17, fontWeight: "700", color: "#130364", marginBottom: 14 },
  videoWrapper: { width: "100%", height: 200, borderRadius: 12, overflow: "hidden", marginBottom: 14 },
  video: { flex: 1 },
  linkBtn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#130364", borderRadius: 10, padding: 14, justifyContent: "center", marginBottom: 14 },
  linkBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  textContent: { fontSize: 14, color: "#333", lineHeight: 22 },
});