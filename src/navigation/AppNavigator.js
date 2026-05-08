


import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

import LoginScreen from "../screens/LoginScreen";
import StudentDashboard from "../screens/StudentDashboard";
import MyLearningScreen from "../screens/MyLearningScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CourseDetailsScreen from "../screens/CourseDetailsScreen";
import CourseLearnScreen from "../screens/CourseLearnScreen";
import QuizScreen from "../screens/QuizScreen";
import CertificateScreen from "../screens/CertificateScreen";

// Admin screens
import AdminDashboard from "../screens/admin/AdminDashboard";
import AdminInstructorsScreen from "../screens/admin/AdminInstructorsScreen";
import AdminCoursesScreen from "../screens/admin/AdminCoursesScreen";

import HomePage from "../screens/HomePage";


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ─── Student bottom tabs ─────────────────────────────
function StudentTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#130364",
        tabBarInactiveTintColor: "#aaa",
        tabBarStyle: { backgroundColor: "#fff", borderTopColor: "#eee", height: 62, paddingBottom: 6, paddingTop: 6 },
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === "Dashboard")
            return <Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />;
          if (route.name === "MyLearning")
            return <FontAwesome5 name="book-open" size={size - 2} color={color} />;
          if (route.name === "Profile")
            return <Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={StudentDashboard} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen name="MyLearning" component={MyLearningScreen} options={{ tabBarLabel: "My Learning" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: "Profile" }} />
    </Tab.Navigator>
  );
}

// ─── Admin bottom tabs ─────────────────────────────
function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#130364",
        tabBarInactiveTintColor: "#aaa",
        tabBarStyle: { backgroundColor: "#fff", borderTopColor: "#eee", height: 62, paddingBottom: 6, paddingTop: 6 },
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === "AdminHome")
            return <Ionicons name={focused ? "grid" : "grid-outline"} size={size} color={color} />;
          if (route.name === "AdminInstructors")
            return <Ionicons name={focused ? "people" : "people-outline"} size={size} color={color} />;
          if (route.name === "AdminCourses")
            return <FontAwesome5 name="book-open" size={size - 2} color={color} />;
        },
      })}
    >
      <Tab.Screen name="AdminHome" component={AdminDashboard} options={{ tabBarLabel: "Overview" }} />
      <Tab.Screen name="AdminInstructors" component={AdminInstructorsScreen} options={{ tabBarLabel: "Instructors" }} />
      <Tab.Screen name="AdminCourses" component={AdminCoursesScreen} options={{ tabBarLabel: "Courses" }} />
    </Tab.Navigator>
  );
}

// ─── Root navigator ─────────────────────────────────
export default function AppNavigator() {
  return (
    <Stack.Navigator 
  initialRouteName="Home" 
  screenOptions={{ headerShown: false }}
>
      <Stack.Screen name="Home" component={HomePage} />
      <Stack.Screen name="Login" component={LoginScreen} />

      {/* Student flow */}
      <Stack.Screen name="StudentApp" component={StudentTabs} />
      <Stack.Screen name="CourseDetails" component={CourseDetailsScreen} />
      <Stack.Screen name="CourseLearn" component={CourseLearnScreen} />
      <Stack.Screen name="QuizScreen" component={QuizScreen} />
      <Stack.Screen name="Certificate" component={CertificateScreen} />
      

      {/* Admin flow */}
      <Stack.Screen name="AdminApp" component={AdminTabs} />
    </Stack.Navigator>
  );
}
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

// import LoginScreen from "../screens/LoginScreen";
// import StudentDashboard from "../screens/StudentDashboard";
// import MyLearningScreen from "../screens/MyLearningScreen";
// import ProfileScreen from "../screens/ProfileScreen";
// import CourseDetailsScreen from "../screens/CourseDetailsScreen";
// import CourseLearnScreen from "../screens/CourseLearnScreen";
// import QuizScreen from "../screens/QuizScreen";
// import CertificateScreen from "../screens/CertificateScreen";

// // Inside Stack.Navigator:


// const Stack = createNativeStackNavigator();
// const Tab = createBottomTabNavigator();

// // Bottom tabs
// function AppTabs() {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarActiveTintColor: "#130364",
//         tabBarInactiveTintColor: "#aaa",
//         tabBarStyle: {
//           backgroundColor: "#fff",
//           borderTopColor: "#eee",
//           paddingBottom: 6,
//           paddingTop: 6,
//           height: 62,
//         },
//         tabBarIcon: ({ color, size, focused }) => {
//           if (route.name === "Dashboard")
//             return <Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />;
//           if (route.name === "MyLearning")
//             return <FontAwesome5 name="book-open" size={size - 2} color={color} />;
//           if (route.name === "Profile")
//             return <Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />;
//         },
//       })}
//     >
//       <Tab.Screen name="Dashboard" component={StudentDashboard} options={{ tabBarLabel: "Home" }} />
//       <Tab.Screen name="MyLearning" component={MyLearningScreen} options={{ tabBarLabel: "My Learning" }} />
//       <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: "Profile" }} />
//     </Tab.Navigator>
//   );
// }

// // Root stack — screens outside tabs go here
// export default function AppNavigator() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Login" component={LoginScreen} />
//       <Stack.Screen name="App" component={AppTabs} />
//       {/* These screens sit OUTSIDE tabs so they cover full screen */}
//       <Stack.Screen name="CourseDetails" component={CourseDetailsScreen} />
//       <Stack.Screen name="CourseLearn" component={CourseLearnScreen} />
//       <Stack.Screen name="QuizScreen" component={QuizScreen} />

//       <Stack.Screen name="Certificate" component={CertificateScreen} />
//     </Stack.Navigator>
//   );
// }