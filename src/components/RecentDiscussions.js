import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function RecentDiscussions({ messages, navigation }) {
  if (!messages || messages.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>💬 Recent Discussions</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Messages")}>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      {messages.map((msg) => (
        <View key={msg.discussion_id} style={styles.item}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarText}>I</Text>
          </View>
          <View style={styles.msgBody}>
            <Text style={styles.sender}>Instructor replied</Text>
            <Text style={styles.content} numberOfLines={1}>
              {msg.content}
            </Text>
            <Text style={styles.date}>
              {new Date(msg.created_at).toLocaleDateString()}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  title: { fontSize: 16, fontWeight: "700", color: "#130364" },
  viewAll: {
    color: "#130364",
    fontSize: 13,
    fontWeight: "600",
    borderWidth: 1,
    borderColor: "#130364",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    gap: 10,
  },
  avatarSmall: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#130364",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  msgBody: { flex: 1 },
  sender: { fontWeight: "700", color: "#222", fontSize: 13 },
  content: { color: "#666", fontSize: 13, marginVertical: 2 },
  date: { color: "#aaa", fontSize: 11 },
});