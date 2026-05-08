import { View, Text, FlatList, StyleSheet } from "react-native";
import CourseCard from "./CourseCard";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function TrendingCourses({ courses }) {
  const navigation = useNavigation();
  const trending = courses.slice(0, 5);

  if (trending.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.titleRow}>
  {/* <Ionicons name="flame" size={20} color="#f97316" /> */}
  <Text style={styles.title}>Trending Courses</Text>
</View>
      <FlatList
        data={trending}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => String(item.course_id)}
        renderItem={({ item }) => (
          <View style={{ width: 260, marginRight: 12 }}>
            <CourseCard course={item} navigation={navigation} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { paddingLeft: 16, marginBottom: 8 },
  title: { fontSize: 18, fontWeight: "700", color: "#130364", marginBottom: 12 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12 },
});