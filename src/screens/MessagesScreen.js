import { useEffect, useState } from "react";
import {
  View, Text, FlatList, StyleSheet,
  ActivityIndicator, SafeAreaView
} from "react-native";
import API from "../services/api";
import { getToken, getStudentId } from "../services/storage";

export default function MessagesScreen() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = await getToken();
        const studentId = await getStudentId();
        const res = await API.get(`/student/${studentId}/discussion-notifications`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMessages(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} color="#130364" size="large" />;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>💬 Messages</Text>
      {messages.length === 0 ? (
        <Text style={styles.empty}>No messages yet.</Text>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item) => String(item.discussion_id)}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.sender}>Instructor</Text>
              <Text style={styles.date}>
                {new Date(item.created_at).toLocaleString()}
              </Text>
              <Text style={styles.content}>{item.content}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f0ff" },
  header: { fontSize: 22, fontWeight: "700", color: "#130364", padding: 16 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 40, fontSize: 15 },
  card: {
    backgroundColor: "#fff", borderRadius: 16,
    padding: 16, marginBottom: 12,
    elevation: 2, shadowColor: "#000", shadowOpacity: 0.07
  },
  sender: { fontWeight: "700", color: "#130364", fontSize: 15 },
  date: { color: "#aaa", fontSize: 12, marginVertical: 4 },
  content: { color: "#333", fontSize: 14, lineHeight: 20 },
});