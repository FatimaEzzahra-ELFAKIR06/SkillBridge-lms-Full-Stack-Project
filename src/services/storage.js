import AsyncStorage from "@react-native-async-storage/async-storage";

export const getToken = async () => await AsyncStorage.getItem("auth_token");
export const getStudentId = async () => await AsyncStorage.getItem("student_id");
export const getUser = async () => {
  const u = await AsyncStorage.getItem("user");
  return u ? JSON.parse(u) : null;
};
export const setUser = async (user) =>
  await AsyncStorage.setItem("user", JSON.stringify(user));
export const clearStorage = async () => await AsyncStorage.clear();