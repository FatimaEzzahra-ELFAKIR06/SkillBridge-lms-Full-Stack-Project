import { useEffect, useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import API from "../services/api";
import { getToken } from "../services/storage";

export default function QuizScreen({ route, navigation }) {
  const { quizId } = route.params;
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchQuiz(); }, []);

  const fetchQuiz = async () => {
    try {
      const token = await getToken();
      const res = await API.get(`/quiz/${quizId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQuiz(res.data.quiz);
    } catch (err) {
      Alert.alert("Error", "Failed to load quiz");
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (questionId, answerId) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerId }));
  };

  const handleSubmit = async () => {
    // Check all questions answered
    const unanswered = quiz.questions.filter(
      q => !answers[q.question_id]
    );
    if (unanswered.length > 0) {
      Alert.alert(
        "Incomplete",
        `Please answer all questions. ${unanswered.length} question(s) remaining.`
      );
      return;
    }

    try {
      const token = await getToken();
      const res = await API.post(
        `/quiz/${quizId}/submit`,
        { answers },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(res.data);
   // 
} catch (err) {
  const msg = err.response?.data?.message || "";
  const status = err.response?.status;

  if (status === 403 && msg.includes("section")) {
    // Section quizzes not passed — go back
    Alert.alert("Locked", msg +
      (err.response.data.passed !== undefined
        ? ` (${err.response.data.passed}/${err.response.data.total} passed)`
        : "")
    );
    navigation.goBack();

  } else if (status === 403 && msg.includes("attempts")) {
    // Max attempts — show in UI, don't go back
    setResult({ score: 0, passed: false, attempts_left: 0 });

  } else {
    Alert.alert("Error", "Submit failed. Please try again.");
  }
}
  };

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#130364" />
    </View>
  );

  if (!quiz) return null;

  const answeredCount = Object.keys(answers).length;
  const totalCount = quiz.questions.length;

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle} numberOfLines={1}>{quiz.title}</Text>
          <Text style={styles.headerSub}>
            {quiz.type === "final" ? "Final Quiz" : "Section Quiz"} · {totalCount} questions
          </Text>
        </View>
      </View>

      {/* PROGRESS BAR */}
      {!result && (
        <View style={styles.progressWrapper}>
          <View style={styles.progressBg}>
            <View
              style={[
                styles.progressFill,
                { width: `${(answeredCount / totalCount) * 100}%` }
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {answeredCount}/{totalCount} answered
          </Text>
        </View>
      )}

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* RESULT CARD */}
        {result && (
          <View style={[
            styles.resultCard,
            { borderColor: result.passed ? "#16a34a" : "#dc2626" }
          ]}>
            {/* Score circle */}
            <View style={[
              styles.scoreCircle,
              { borderColor: result.passed ? "#16a34a" : "#dc2626" }
            ]}>
              <Text style={[
                styles.scoreNumber,
                { color: result.passed ? "#16a34a" : "#dc2626" }
              ]}>
                {result.score}%
              </Text>
              <Text style={styles.scoreLabel}>Score</Text>
            </View>

            <Text style={[
              styles.resultStatus,
              { color: result.passed ? "#16a34a" : "#dc2626" }
            ]}>
              {result.passed ? "Passed!" : "Failed"}
            </Text>

            <Text style={styles.resultAttempts}>
              Attempts left: {result.attempts_left}
            </Text>

            <View style={styles.resultBtns}>
              <TouchableOpacity
                style={styles.backToCourseBtn}
                onPress={() => navigation.goBack()}
              >
                <Ionicons name="arrow-back" size={15} color="#130364" />
                <Text style={styles.backToCourseBtnText}>Back</Text>
              </TouchableOpacity>

              {/* Retry if failed and attempts remain */}
              {!result.passed && result.attempts_left > 0 && (
                <TouchableOpacity
                  style={styles.retryBtn}
                  onPress={() => {
                    setResult(null);
                    setAnswers({});
                  }}
                >
                  <Ionicons name="refresh" size={15} color="#fff" />
                  <Text style={styles.retryBtnText}>Retry</Text>
                </TouchableOpacity>
              )}
                {/* aaa */}
              {result.passed && quiz?.type === "final" && (
    <TouchableOpacity
      style={styles.certBtn}
      onPress={() => navigation.navigate("Certificate", {
        score: result.score,
        quizTitle: quiz.title,
      })}
    >
      <Ionicons name="ribbon" size={15} color="#FFD700" />
      <Text style={styles.certBtnText}>Get Certificate</Text>
    </TouchableOpacity>
  )}
            </View>
          </View>
        )}

        {/* QUESTIONS */}
        {!result && quiz.questions.map((question, qi) => (
          <View key={question.question_id} style={styles.questionCard}>

            <View style={styles.questionHeader}>
              <View style={styles.questionNum}>
                <Text style={styles.questionNumText}>{qi + 1}</Text>
              </View>
              <Text style={styles.questionText}>{question.question_text}</Text>
            </View>

            <View style={styles.answersWrapper}>
              {question.answers.map((answer) => {
                const selected = answers[question.question_id] === answer.answer_id;
                return (
                  <TouchableOpacity
                    key={answer.answer_id}
                    style={[styles.answerBtn, selected && styles.answerSelected]}
                    onPress={() => handleSelect(question.question_id, answer.answer_id)}
                    activeOpacity={0.75}
                  >
                    <View style={[styles.radio, selected && styles.radioSelected]}>
                      {selected && <View style={styles.radioDot} />}
                    </View>
                    <Text style={[
                      styles.answerText,
                      selected && { color: "#130364", fontWeight: "600" }
                    ]}>
                      {answer.answer_text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}

        {/* SUBMIT BUTTON */}
        {!result && (
          <TouchableOpacity
            style={[
              styles.submitBtn,
              answeredCount < totalCount && styles.submitBtnDisabled
            ]}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <FontAwesome5 name="check-circle" size={16} color="#fff" />
            <Text style={styles.submitBtnText}>
              Submit Quiz ({answeredCount}/{totalCount})
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fc" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  header: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#130364", padding: 16, gap: 12,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerTitle: { color: "#fff", fontWeight: "700", fontSize: 16 },
  headerSub: { color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 2 },

  progressWrapper: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#fff", paddingHorizontal: 16,
    paddingVertical: 10, gap: 10, borderBottomWidth: 1, borderBottomColor: "#eee",
  },
  progressBg: { flex: 1, height: 6, backgroundColor: "#e0e0e0", borderRadius: 3, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#130364", borderRadius: 3 },
  progressText: { fontSize: 12, color: "#888", fontWeight: "600" },

  questionCard: {
    backgroundColor: "#fff", borderRadius: 14, padding: 16,
    marginBottom: 14, elevation: 2,
    borderWidth: 1, borderColor: "#f0f0f0",
  },
  questionHeader: { flexDirection: "row", gap: 10, marginBottom: 14, alignItems: "flex-start" },
  questionNum: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: "#130364", alignItems: "center", justifyContent: "center",
    flexShrink: 0, marginTop: 1,
  },
  questionNumText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  questionText: { flex: 1, fontSize: 15, fontWeight: "600", color: "#1e1e2e", lineHeight: 22 },

  answersWrapper: { gap: 8 },
  answerBtn: {
    flexDirection: "row", alignItems: "center", gap: 10,
    padding: 13, borderRadius: 10, borderWidth: 1.5,
    borderColor: "#e0e0e0", backgroundColor: "#fafafa",
  },
  answerSelected: { borderColor: "#130364", backgroundColor: "#eff6ff" },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: "#ccc",
    alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  radioSelected: { borderColor: "#130364" },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#130364" },
  answerText: { flex: 1, fontSize: 14, color: "#444", lineHeight: 20 },

  submitBtn: {
    backgroundColor: "#130364", borderRadius: 14, padding: 16,
    flexDirection: "row", alignItems: "center",
    justifyContent: "center", gap: 8, marginTop: 6,
  },
  submitBtnDisabled: { backgroundColor: "#7a8ab8" },
  submitBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  certBtn: {
  flexDirection: "row", alignItems: "center", gap: 6,
  backgroundColor: "#130364",
  borderRadius: 12, paddingHorizontal: 20, paddingVertical: 11,
},
certBtnText: { color: "#FFD700", fontWeight: "700", fontSize: 14 },

  resultCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 28,
    alignItems: "center", marginBottom: 20,
    borderWidth: 2, elevation: 3,
  },
  scoreCircle: {
    width: 110, height: 110, borderRadius: 55,
    borderWidth: 4, alignItems: "center",
    justifyContent: "center", marginBottom: 16,
  },
  scoreNumber: { fontSize: 32, fontWeight: "700" },
  scoreLabel: { fontSize: 12, color: "#888" },
  resultStatus: { fontSize: 22, fontWeight: "700", marginBottom: 6 },
  resultAttempts: { fontSize: 13, color: "#888", marginBottom: 20 },
  resultBtns: { flexDirection: "row", gap: 12 },
  backToCourseBtn: {
    flexDirection: "row", alignItems: "center", gap: 6,
    borderWidth: 1.5, borderColor: "#130364",
    borderRadius: 12, paddingHorizontal: 20, paddingVertical: 11,
  },
  backToCourseBtnText: { color: "#130364", fontWeight: "700", fontSize: 14 },
  retryBtn: {
    flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: "#130364",
    borderRadius: 12, paddingHorizontal: 20, paddingVertical: 11,
  },
  retryBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});