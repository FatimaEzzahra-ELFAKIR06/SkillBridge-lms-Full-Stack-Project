// import { useState } from "react"
// import { Mail, Lock, User, Phone, BookOpen } from "lucide-react"

// export default function Login() {
//   const [loginForm, setLoginForm] = useState({ 
//     email: "", 
//     password: "", 
//     role: "" 
//   })
  
//   const [registerForm, setRegisterForm] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     password: "",
//     bio: "",
//   })

//   const [message, setMessage] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [tab, setTab] = useState("login")

//   const handleLoginChange = (e) => {
//     const { name, value } = e.target
//     setLoginForm((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleRegisterChange = (e) => {
//     const { name, value } = e.target
//     setRegisterForm((prev) => ({ ...prev, [name]: value }))
//   }

//   // LOGIN FUNCTION
//   const handleLoginSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setMessage("")

//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           email: loginForm.email,
//           password: loginForm.password,
//         })
//       })

//       if (response.ok) {
//         const data = await response.json()
//         localStorage.setItem("token", data.token)
//         localStorage.setItem("user_role", loginForm.role)
//         setMessage(" Login successful! Redirecting...")

//         setTimeout(() => {
//           if (loginForm.role === "admin") {
//             window.location.href = "/admin"
//           } else if (loginForm.role === "instructor") {
//             window.location.href = "/instructor/dashboard"
//           } else {
//             window.location.href = "/student/dashboard"
//           }
//         }, 1500)
//       } else {
//         setMessage(" Invalid email or password")
//       }
//     } catch (error) {
//       setMessage(" Invalid email or password")
//     } finally {
//       setLoading(false)
//     }
//   }

//   // REGISTER FUNCTION
//   const handleRegisterSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setMessage("")

//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           full_name: registerForm.fullName,
//           email: registerForm.email,
//           phone: registerForm.phone,
//           password: registerForm.password,
//           bio: registerForm.bio,
//         })
//       })

//       if (response.ok) {
//         setMessage(" Account created! Switching to login...")
        
//         setTimeout(() => {
//           setTab("login")
//           setRegisterForm({
//             fullName: "",
//             email: "",
//             phone: "",
//             password: "",
//             bio: "",
//           })
//         }, 2000)
//       } else {
//         setMessage(" Registration failed. Please try again.")
//       }
//     } catch (error) {
//       setMessage(" Registration failed. Please try again.")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen w-screen bg-gradient-to-br from-[#050E3C] via-[#1B3C53] to-[#234C6A] flex items-center justify-center p-4 overflow-hidden">
//       {/* Decorative blobs */}
//       <div className="absolute top-0 right-0 w-96 h-96 bg-[#234C6A] rounded-full opacity-20 blur-3xl -z-10"></div>
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1B3C53] rounded-full opacity-20 blur-3xl -z-10"></div>

//       <div className="w-full max-w-5xl">
//         {/* Tab Buttons */}
//         <div className="flex justify-center mb-8">
//           <div className="bg-white/10 backdrop-blur-md rounded-full p-1 flex gap-2">
//             <button
//               onClick={() => setTab("login")}
//               className={`rounded-full px-8 py-2 transition-all ${
//                 tab === "login"
//                   ? "bg-white text-[#1B3C53] font-semibold"
//                   : "text-white hover:bg-white/20"
//               }`}
//             >
//               Login
//             </button>
//             <button
//               onClick={() => setTab("register")}
//               className={`rounded-full px-8 py-2 transition-all ${
//                 tab === "register"
//                   ? "bg-white text-[#1B3C53] font-semibold"
//                   : "text-white hover:bg-white/20"
//               }`}
//             >
//               Register
//             </button>
//           </div>
//         </div>

//         {/* LOGIN TAB */}
//         {tab === "login" && (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//             {/* Left Content */}
//             <div className="text-white space-y-6">
//               <div className="flex items-center gap-3">
//                 <div className="bg-white/20 p-3 rounded-lg backdrop-blur-md">
//                   <BookOpen className="w-8 h-8" />
//                 </div>
//                 <h1 className="text-3xl font-bold">EduPlatform</h1>
//               </div>
//               <h2 className="text-4xl font-bold">Welcome Back!</h2>
//               <p className="text-white/70 text-lg">
//                 Continue your learning journey. Access your courses, track progress, and achieve your goals.
//               </p>
//               <div className="space-y-4 pt-4">
//                 <div className="flex gap-3">
//                   <BookOpen className="w-6 h-6 text-[#234C6A] flex-shrink-0" />
//                   <div>
//                     <p className="font-semibold">Access Courses</p>
//                     <p className="text-white/60 text-sm">View all your courses</p>
//                   </div>
//                 </div>
//                 <div className="flex gap-3">
//                   <BookOpen className="w-6 h-6 text-[#234C6A] flex-shrink-0" />
//                   <div>
//                     <p className="font-semibold">Track Progress</p>
//                     <p className="text-white/60 text-sm">Monitor your learning</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Login Form */}
//             <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-8">
//               <h3 className="text-2xl font-bold text-white mb-6">Sign In</h3>
//               <div onSubmit={handleLoginSubmit} className="space-y-4">
//                 {/* Email */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Email</label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-3 w-5 h-5 text-white/50" />
//                     <input
//                       type="email"
//                       name="email"
//                       placeholder="your@email.com"
//                       value={loginForm.email}
//                       onChange={handleLoginChange}
//                       required
//                       className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
//                     />
//                   </div>
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Password</label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-3 w-5 h-5 text-white/50" />
//                     <input
//                       type="password"
//                       name="password"
//                       placeholder="••••••••"
//                       value={loginForm.password}
//                       onChange={handleLoginChange}
//                       required
//                       className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
//                     />
//                   </div>
//                 </div>

//                 {/* Role */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Role</label>
//                   <select
//                     value={loginForm.role}
//                     onChange={(e) => setLoginForm(prev => ({...prev, role: e.target.value}))}
//                     required
//                     className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
//                   >
//                     <option value="" className="bg-[#1B3C53]">Select Role</option>
//                     <option value="student" className="bg-[#1B3C53]">Student</option>
//                     <option value="instructor" className="bg-[#1B3C53]">Instructor</option>
//                     <option value="admin" className="bg-[#1B3C53]">Admin</option>
//                   </select>
//                 </div>

//                 {/* Message */}
//                 {message && (
//                   <div className={`p-3 rounded text-sm text-center ${
//                     message.includes("✅") 
//                       ? "bg-green-500/20 text-green-400" 
//                       : "bg-red-500/20 text-red-400"
//                   }`}>
//                     {message}
//                   </div>
//                 )}

//                 {/* Submit */}
//                 <button
//                   onClick={handleLoginSubmit}
//                   disabled={loading}
//                   className="w-full bg-[#234C6A] hover:bg-[#1B3C53] text-white font-semibold py-2 rounded-lg transition-all disabled:opacity-50"
//                 >
//                   {loading ? "Signing in..." : "Sign In"}
//                 </button>

//                 <p className="text-center text-white/60 text-sm flex items-center justify-center gap-2">
//                   No account?
//                   <button
//                     type="button"
//                     onClick={() => setTab("register")}
//                     className="text-blue-400 font-semibold hover:underline"
//                   >
//                     Register
//                   </button>
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* REGISTER TAB */}
//         {tab === "register" && (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//             {/* Left Content */}
//             <div className="text-white space-y-6">
//               <div className="flex items-center gap-3">
//                 <div className="bg-white/20 p-3 rounded-lg backdrop-blur-md">
//                   <BookOpen className="w-8 h-8" />
//                 </div>
//                 <h1 className="text-3xl font-bold">EduPlatform</h1>
//               </div>
//               <h2 className="text-4xl font-bold">Join Us Today!</h2>
//               <p className="text-white/70 text-lg">
//                 Create your account and start learning from the best courses.
//               </p>
//               <div className="space-y-4 pt-4">
//                 <div className="flex gap-3">
//                   <BookOpen className="w-6 h-6 text-[#234C6A] flex-shrink-0" />
//                   <div>
//                     <p className="font-semibold">Learn Anywhere</p>
//                     <p className="text-white/60 text-sm">Access from any device</p>
//                   </div>
//                 </div>
//                 <div className="flex gap-3">
//                   <BookOpen className="w-6 h-6 text-[#234C6A] flex-shrink-0" />
//                   <div>
//                     <p className="font-semibold">Get Certified</p>
//                     <p className="text-white/60 text-sm">Earn certificates</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Register Form */}
//             <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-8">
//               <h3 className="text-2xl font-bold text-white mb-6">Create Account</h3>
//               <div onSubmit={handleRegisterSubmit} className="space-y-4">
//                 {/* Full Name */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Full Name *</label>
//                   <div className="relative">
//                     <User className="absolute left-3 top-3 w-5 h-5 text-white/50" />
//                     <input
//                       type="text"
//                       name="fullName"
//                       placeholder="Your full name"
//                       value={registerForm.fullName}
//                       onChange={handleRegisterChange}
//                       required
//                       className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
//                     />
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Email *</label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-3 w-5 h-5 text-white/50" />
//                     <input
//                       type="email"
//                       name="email"
//                       placeholder="your@email.com"
//                       value={registerForm.email}
//                       onChange={handleRegisterChange}
//                       required
//                       className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
//                     />
//                   </div>
//                 </div>

//                 {/* Phone */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Phone</label>
//                   <div className="relative">
//                     <Phone className="absolute left-3 top-3 w-5 h-5 text-white/50" />
//                     <input
//                       type="tel"
//                       name="phone"
//                       placeholder="+1 (555) 000-0000"
//                       value={registerForm.phone}
//                       onChange={handleRegisterChange}
//                       className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
//                     />
//                   </div>
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Password *</label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-3 w-5 h-5 text-white/50" />
//                     <input
//                       type="password"
//                       name="password"
//                       placeholder="••••••••"
//                       value={registerForm.password}
//                       onChange={handleRegisterChange}
//                       required
//                       className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
//                     />
//                   </div>
//                 </div>

//                 {/* Bio */}
//                 <div>
//                   <label className="text-white text-sm font-medium block mb-2">Bio</label>
//                   <textarea
//                     name="bio"
//                     placeholder="Tell us about yourself"
//                     value={registerForm.bio}
//                     onChange={handleRegisterChange}
//                     rows="3"
//                     className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
//                   />
//                 </div>

//                 {/* Message */}
//                 {message && (
//                   <div className={`p-3 rounded text-sm text-center ${
//                     message.includes("✅") 
//                       ? "bg-green-500/20 text-green-400" 
//                       : "bg-red-500/20 text-red-400"
//                   }`}>
//                     {message}
//                   </div>
//                 )}

//                 {/* Submit */}
//                 <button
//                   onClick={handleRegisterSubmit}
//                   disabled={loading}
//                   className="w-full bg-[#234C6A] hover:bg-[#1B3C53] text-white font-semibold py-2 rounded-lg transition-all disabled:opacity-50"
//                 >
//                   {loading ? "Creating..." : "Create Account"}
//                 </button>

//                 <p className="text-center text-white/60 text-sm flex items-center justify-center gap-2">
//                   Have account?
//                   <button
//                     type="button"
//                     onClick={() => setTab("login")}
//                     className="text-blue-400 font-semibold hover:underline"
//                   >
//                     Sign in
//                   </button>
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }
// src/Components/Login.jsx

// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function Logino() {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [role, setRole] = useState('student');
//     const [loading, setLoading] = useState(false);
//     const navigate = useNavigate();

//     const handleLogin = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         try {
//             const response = await axios.post('http://localhost:8000/api/login', {
//                 email: email,
//                 password: password,
//                 role: role
//             });

//             // Save token
//             const token = response.data.token;
//             localStorage.setItem('auth_token', token);

//             // Save user role
//             localStorage.setItem('user_role', role);

//             // Save user ID based on role
//             if (role === 'instructor') {
//                 localStorage.setItem('instructor_id', response.data.user?.instructor_id || 1);
//                 navigate('/instructor/dashboard');
//             } else if (role === 'student') {
//                 localStorage.setItem('student_id', response.data.user?.student_id || 1);
//                 navigate('/student/dashboard');
//             } else if (role === 'admin') {
//                 localStorage.setItem('admin_id', response.data.user?.admin_id || 1);
//                 navigate('/admin/dashboard');
//             }

//             // Set default header for all future requests
//             axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

//             console.log('Login successful!', response.data.user);
//             localStorage.setItem('user', JSON.stringify(response.data.user));

//             alert('Login successful!');

//         } catch (error) {
//             console.error('Login failed:', error.response?.data);
//             alert('Login failed! Check your credentials.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
//             <h2>🔐 Login</h2>

//             <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//                 <select
//                     value={role}
//                     onChange={(e) => setRole(e.target.value)}
//                     style={{ padding: '10px', fontSize: '14px' }}
//                 >
//                     <option value="student">Student</option>
//                     <option value="instructor">Instructor</option>
//                     <option value="admin">Admin</option>
//                 </select>

//                 <input
//                     type="email"
//                     placeholder="Email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                     style={{ padding: '10px', fontSize: '14px' }}
//                 />

//                 <input
//                     type="password"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     style={{ padding: '10px', fontSize: '14px' }}
//                 />

//                 <button
//                     type="submit"
//                     disabled={loading}
//                     style={{
//                         padding: '10px',
//                         fontSize: '14px',
//                         background: '#667eea',
//                         color: 'white',
//                         border: 'none',
//                         borderRadius: '5px',
//                         cursor: 'pointer'
//                     }}
//                 >
//                     {loading ? 'Logging in...' : 'Login'}
//                 </button>
//             </form>

//             <p style={{ marginTop: '20px', color: '#666' }}>
//                 📝 Test Credentials:<br/>
//                 Email: ELFAKIR@teacher.com<br/>
//                 Password: ELFAKIR2006<br/>
//                 Role: Instructor
//             </p>
//         </div>
//     );
// }

// export default Logino;


// src/Components/Login.jsx

import React, { useState, useEffect } from 'react';
import API from '../services/api.js';
import { useNavigate, Link } from 'react-router-dom';

// ─── SVG Icons (matching HomePage/RegisterPage) ───────────
const IconMail = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const IconLock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconEye = ({open}) => open ? (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
) : (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);
const IconGradCap = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B4D3D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);
const IconShield = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B4D3D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IconAward = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B4D3D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);
const IconZap = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B4D3D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const IconUsers = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B4D3D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

// ─── Translations ─────────────────────────────────────────
const T = {
  en: {
    dir: 'ltr',
    back: 'Back to Home',
    title: 'Welcome Back',
    sub: 'Sign in to continue your learning journey',
    email: 'Email Address',
    password: 'Password',
    role: 'Sign in as',
    roles: { student: 'Student', instructor: 'Instructor', admin: 'Admin' },
    cta: 'Sign In',
    loading: 'Signing in...',
    noAccount: "Don't have an account?",
    register: 'Get Started',
    side: 'Continue your learning journey',
    sideSub: 'Access your courses, track progress, and achieve your goals.',
    perks: [
      { title: 'Resume Your Courses', desc: 'Pick up right where you left off' },
      { title: 'Track Your Progress', desc: 'See how far you have come' },
      { title: 'Earn Certificates', desc: 'Complete courses and get certified' },
      { title: 'Join the Community', desc: 'Learn alongside +100 students' },
    ],
  },
  fr: {
    dir: 'ltr',
    back: 'Retour à l\'accueil',
    title: 'Bon retour',
    sub: 'Connectez-vous pour continuer votre apprentissage',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    role: 'Se connecter en tant que',
    roles: { student: 'Étudiant', instructor: 'Instructeur', admin: 'Admin' },
    cta: 'Se connecter',
    loading: 'Connexion...',
    noAccount: 'Pas encore de compte?',
    register: 'Commencer',
    side: 'Continuez votre apprentissage',
    sideSub: 'Accédez à vos cours, suivez vos progrès et atteignez vos objectifs.',
    perks: [
      { title: 'Reprendre vos cours', desc: 'Continuez là où vous en étiez' },
      { title: 'Suivre vos progrès', desc: 'Voyez votre évolution' },
      { title: 'Gagner des certificats', desc: 'Terminez et certifiez-vous' },
      { title: 'Rejoindre la communauté', desc: 'Apprenez avec 100 étudiants' },
    ],
  },
  ar: {
    dir: 'rtl',
    back: 'العودة للرئيسية',
    title: 'مرحباً بعودتك',
    sub: 'سجّل الدخول لمتابعة رحلة التعلم',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    role: 'الدخول كـ',
    roles: { student: 'طالب', instructor: 'مدرب', admin: 'مدير' },
    cta: 'تسجيل الدخول',
    loading: '...جارٍ الدخول',
    noAccount: 'ليس لديك حساب؟',
    register: 'ابدأ الآن',
    side: 'تابع رحلة التعلم',
    sideSub: 'الوصول إلى دوراتك وتتبع تقدمك وتحقيق أهدافك.',
    perks: [
      { title: 'استئناف دوراتك', desc: 'كمّل من حيث توقفت' },
      { title: 'تتبع تقدمك', desc: 'شاهد مدى تقدمك' },
      { title: 'احصل على شهادات', desc: 'أتمم الدورات واحصل على الشهادة' },
      { title: 'انضم للمجتمع', desc: 'تعلم مع أكثر من 100 طالب' },
    ],
  },
};

const PERK_ICONS = [IconShield, IconAward, IconZap, IconUsers];

// ─── CSS ──────────────────────────────────────────────────
const LOGIN_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');

  @keyframes loginSlideIn {
    from { opacity:0; transform:translateX(36px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes loginFadeUp {
    from { opacity:0; transform:translateY(18px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes loginFloat {
    0%,100% { transform:translateY(0); }
    50%      { transform:translateY(-16px); }
  }
  @keyframes loginSpin {
    from { transform:rotate(0deg); }
    to   { transform:rotate(360deg); }
  }

  .login-card  { animation: loginSlideIn .65s ease .1s both; }
  .login-field { animation: loginFadeUp  .5s ease both; }

  .login-input {
    width:100%; padding:13px 16px 13px 44px;
    background:#f0f6fa; border:2px solid #d4e8ef;
    border-radius:12px; font-size:.95rem; color:#0E1F3D;
    font-family:'DM Sans',sans-serif; outline:none;
    transition:border-color .25s, box-shadow .25s, background .25s;
  }
  .login-input:focus {
    border-color:#3D7FC4;
    box-shadow:0 0 0 4px rgba(61,127,196,.12);
    background:#fff;
  }
  .login-input::placeholder { color:#9AAFC4; }

  .login-btn {
    width:100%; padding:15px; border:none; border-radius:12px; cursor:pointer;
    font-size:1rem; font-weight:700; font-family:'DM Sans',sans-serif;
    background:linear-gradient(135deg,#1A3263,#2A5298,#3D7FC4); color:#fff;
    box-shadow:0 4px 20px rgba(26,50,99,.38);
    transition:transform .2s, box-shadow .2s;
  }
  .login-btn:hover:not(:disabled) {
    transform:translateY(-2px);
    box-shadow:0 8px 28px rgba(26,50,99,.52);
  }
  .login-btn:disabled { opacity:.7; cursor:not-allowed; }

  .role-tab {
    flex:1; padding:10px 4px; border-radius:10px; border:2px solid #d4e8ef;
    font-weight:700; font-size:.82rem; cursor:pointer; text-align:center;
    transition:all .22s; background:#f0f6fa; color:#4A6FA5;
    font-family:'DM Sans',sans-serif;
  }
  .role-tab.active {
    border-color:#3D7FC4;
    background:linear-gradient(135deg,rgba(26,50,99,.08),rgba(61,127,196,.08));
    color:#1A3263;
  }
  .role-tab:hover:not(.active) { border-color:#3D7FC4; background:#e8f2f8; }

  .login-perk {
    display:flex; align-items:flex-start; gap:14px; padding:14px;
    background:rgba(255,255,255,.07); border-radius:14px;
    border:1px solid rgba(180,211,217,.14);
    animation: loginFadeUp .6s ease both;
  }

  .login-float-blob {
    position:absolute; border-radius:50%; pointer-events:none;
    animation: loginFloat 8s ease-in-out infinite;
  }
`;

// ─── COMPONENT ────────────────────────────────────────────
function Logino() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [role,     setRole]     = useState('student');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [lang,     setLang]     = useState('en');
  const [showPass, setShowPass] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await API.post('/login', {
        email, password, role
      });
      const token = response.data.token;

      localStorage.setItem('token', token);   
      localStorage.setItem('role', role);     

      if (role === 'instructor') {
        localStorage.setItem('instructor_id', response.data.user?.instructor_id || 1);
        navigate('/instructor/dashboard');
      } else if (role === 'student') {
        localStorage.setItem('student_id', response.data.user?.student_id || 1);
        navigate('/student/dashboard');
      } else if (role === 'admin') {
        localStorage.setItem('admin_id', response.data.user?.admin_id || 1);
        navigate('/admin/dashboard');
      }

      API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('user', JSON.stringify(response.data.user));

    } catch (error) {
      setError(error.response?.data?.message || 'Login failed! Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const t = T[lang];

  useEffect(() => {
    const id = 'sb-login-style';
    if (!document.getElementById(id)) {
      const el = document.createElement('style');
      el.id = id; el.textContent = LOGIN_CSS;
      document.head.appendChild(el);
    }
  }, []);

  return (
    <div dir={t.dir} style={{ minHeight:'100vh', display:'flex', fontFamily:"'DM Sans',sans-serif" }}>

      {/* ── LEFT PANEL (FORM) ───────────────── */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center', padding:'clamp(24px,5%,60px)', background:'#F4F8FB' }}>

        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:36 }}>
          <Link to="/" style={{ color:'#3D7FC4', fontWeight:700 }}>
            {t.dir==='rtl' ? '→' : '←'} {t.back}
          </Link>
        </div>

        <div className="login-card" style={{ maxWidth:440, margin:'0 auto' }}>

          {/* LOGO */}
          <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, marginBottom:30 }}>
            <img src="/logo.png" alt="logo" style={{ height:40 }} />
            <span style={{ fontSize:'1.4rem', fontWeight:700, color:'#1A3263' }}>SkillBridge</span>
          </Link>

          <h1 style={{ fontSize:'2rem', fontWeight:700, color:'#1A3263' }}>{t.title}</h1>
          <p style={{ color:'#4A6FA5', marginBottom:20 }}>{t.sub}</p>

          <form onSubmit={handleLogin} style={{ display:'flex', flexDirection:'column', gap:18 }}>

            {/* ROLE */}
            <div>
              <label style={{ fontWeight:700 }}>{t.role}</label>
              <div style={{ display:'flex', gap:8 }}>
                {Object.entries(t.roles).map(([val,label]) => (
                  <button key={val} type="button"
                    onClick={()=>setRole(val)}
                    className={`role-tab ${role===val?'active':''}`}
                    style={{
                      background: role===val ? "#C7D9DD" : "#fff",
                      border:"2px solid #C7D9DD",
                      color:"#1A3263"
                    }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* EMAIL */}
            <div style={{ position:'relative' }}>
              <div style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#9AAFC4' }}>
                <IconMail />
              </div>
              <input className="login-input" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>

            {/* PASSWORD */}
            <div style={{ position:'relative' }}>
              <div style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#9AAFC4' }}>
                <IconLock />
              </div>
              <input className="login-input" type={showPass?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} />
            </div>

            {error && <div style={{color:"red"}}>{error}</div>}

            {/* BUTTON */}
            <button className="login-btn" style={{
              background:"linear-gradient(135deg,#C7D9DD,#A8C5CB)",
              color:"#1A3263"
            }}>
              {loading ? t.loading : t.cta}
            </button>
          </form>

          {/* REGISTER (FIXED PREMIUM) */}
          <div style={{
            marginTop:25,
            background:'#fff',
            border:'2px solid #C7D9DD',
            borderRadius:14,
            padding:'20px',
            textAlign:'center',
            boxShadow:'0 6px 20px rgba(199,217,221,.25)'
          }}>
            <p style={{ color:'#4A6FA5', marginBottom:10 }}>{t.noAccount}</p>

            <Link to="/register">
              <button style={{
                width:'100%',
                padding:'14px',
                borderRadius:12,
                background:'linear-gradient(135deg,#C7D9DD,#A8C5CB)',
                color:'#1A3263',
                fontWeight:700,
                border:'none'
              }}>
                {t.register} →
              </button>
            </Link>
          </div>

        </div>
      </div>

      {/* ── RIGHT PANEL (RESTORED DESIGN) ───────────────── */}
      <div style={{
        flex:'0 0 42%',
        background:'linear-gradient(135deg,#C7D9DD,#A8C5CB)',
        display:'flex',
        flexDirection:'column',
        justifyContent:'center',
        padding:'60px 48px'
      }} className="hide-mob-login">

        <h2 style={{ fontSize:'2rem', fontWeight:700, color:'#1A3263' }}>{t.side}</h2>
        <p style={{ color:'#1A3263', marginBottom:30 }}>{t.sideSub}</p>

        {/* PERKS (RESTORED STYLE) */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {t.perks.map((perk,i)=>{
            const PerkIcon = PERK_ICONS[i];
            return (
              <div key={i} className="login-perk">
                <div style={{
                  width:40, height:40,
                  background:'#ffffffaa',
                  borderRadius:10,
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'center'
                }}>
                  <PerkIcon />
                </div>

                <div>
                  <div style={{ fontWeight:700, color:'#1A3263' }}>{perk.title}</div>
                  <div style={{ fontSize:12, color:'#444' }}>{perk.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        .hide-mob-login { display:flex; }
        @media(max-width:900px){ .hide-mob-login { display:none !important; } }
      `}</style>

    </div>
  );
}


export default Logino;