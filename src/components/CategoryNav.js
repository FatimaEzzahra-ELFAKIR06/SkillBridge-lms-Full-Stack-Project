import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, FontAwesome5, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";

const CATEGORIES = [
  { id: "all", label: "All", icon: <Ionicons name="globe-outline" size={14} color="inherit" /> },
  { id: "Web Development", label: "Web Dev", icon: <FontAwesome5 name="laptop-code" size={12} color="inherit" /> },
  { id: "Mobile Development", label: "Mobile", icon: <Ionicons name="phone-portrait-outline" size={14} color="inherit" /> },
  { id: "Data Science", label: "Data Science", icon: <Ionicons name="bar-chart-outline" size={14} color="inherit" /> },
  { id: "Cloud Computing", label: "Cloud", icon: <Ionicons name="cloud-outline" size={14} color="inherit" /> },
  { id: "UX/UI Design", label: "UX/UI", icon: <Ionicons name="color-palette-outline" size={14} color="inherit" /> },
  { id: "Cyber Security", label: "Security", icon: <MaterialIcons name="security" size={14} color="inherit" /> },
  { id: "Business & Entrepreneurship", label: "Business", icon: <FontAwesome5 name="briefcase" size={12} color="inherit" /> },
  { id: "Languages", label: "Languages", icon: <MaterialIcons name="language" size={14} color="inherit" /> },
];

export default function CategoryNav({ selected, onSelect }) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {CATEGORIES.map((cat) => {
          const isActive = selected === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => onSelect(cat.id)}
              activeOpacity={0.7}
            >
              {/* Clone icon with correct color */}
              <View style={{ opacity: isActive ? 1 : 0.6 }}>
                {cat.icon}
              </View>
              <Text style={[styles.label, isActive && styles.labelActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 4 },
  scroll: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
    elevation: 1,
    gap: 5,
  },
  chipActive: {
    backgroundColor: "#130364",
    borderColor: "#130364",
  },
  label: { fontSize: 13, fontWeight: "600", color: "#444" },
  labelActive: { color: "#fff" },
});