// import { View, Text, StyleSheet } from "react-native";
// import { useEffect, useState } from "react";
// import { getUser } from "../services/storage";

// export default function WelcomeBanner({ recentMessages }) {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     getUser().then(setUser);
//   }, []);

//   return (
//     <View style={styles.banner}>
//       <Text style={styles.greeting}>Welcome back 🎉</Text>
//       <Text style={styles.name}>{user?.full_name || "Student"}</Text>

//       {recentMessages?.length > 0 && (
//         <View style={styles.msgBox}>
//           <Text style={styles.msgTitle}>💬 Recent Messages</Text>
//           {recentMessages.map((msg) => (
//             <View key={msg.discussion_id} style={styles.msgItem}>
//               <Text style={styles.msgContent} numberOfLines={1}>
//                 {msg.content}
//               </Text>
//               <Text style={styles.msgDate}>
//                 {new Date(msg.created_at).toLocaleDateString()}
//               </Text>
//             </View>
//           ))}
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   banner: {
//     backgroundColor: "#130364", borderRadius: 20,
//     padding: 20, margin: 16, marginBottom: 8
//   },
//   greeting: { color: "#c5bfff", fontSize: 14 },
//   name: { color: "#fff", fontSize: 22, fontWeight: "700", marginTop: 4, marginBottom: 12 },
//   msgBox: { backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 12, padding: 12 },
//   msgTitle: { color: "#fff", fontWeight: "600", marginBottom: 8 },
//   msgItem: { marginBottom: 6 },
//   msgContent: { color: "#ddd", fontSize: 13 },
//   msgDate: { color: "#aaa", fontSize: 11 },
// });

import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { getUser } from "../services/storage";

export default function WelcomeBanner({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser().then(setUser);
  }, []);

  const getInitials = () => {
    if (!user?.full_name) return "S";
    return user.full_name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <View style={styles.banner}>
      <View style={styles.row}>
        {/* Avatar */}
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => navigation?.navigate("Profile")}
        >
          <Text style={styles.avatarText}>{getInitials()}</Text>
        </TouchableOpacity>

        {/* Text */}
        <View style={styles.textBlock}>
          <Text style={styles.greeting}>Welcome back </Text>
          <Text style={styles.name} numberOfLines={1}>
            {user?.full_name || "Student"}
          </Text>
          {user?.bio ? (
            <Text style={styles.bio} numberOfLines={1}>
              {user.bio}
            </Text>
          ) : (
            <Text style={styles.addInfo}>+ Add occupation and interests</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: "#130364",
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 6,
    borderRadius: 20,
    padding: 18,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontWeight: "800", fontSize: 18 },
  textBlock: { flex: 1 },
  greeting: { color: "rgba(255,255,255,0.7)", fontSize: 13 },
  name: { color: "#fff", fontSize: 18, fontWeight: "800", marginVertical: 2 },
  bio: { color: "rgba(255,255,255,0.65)", fontSize: 12 },
  addInfo: { color: "#a78bfa", fontSize: 12, fontWeight: "500" },
});