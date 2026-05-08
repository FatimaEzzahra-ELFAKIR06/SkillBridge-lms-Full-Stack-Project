import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Download, ArrowLeft, Award, Star, CheckCircle } from "lucide-react";

function CertificatePage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const certRef = useRef();

  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });

  const score = state?.score || 0;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const downloadPDF = async () => {
    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");
    const canvas = await html2canvas(certRef.current, {
      scale: 2, useCORS: true, backgroundColor: "#0f172a",
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [900, 560] });
    pdf.addImage(imgData, "PNG", 0, 0, 900, 560);
    pdf.save(`${state?.studentName || "certificate"}_certificate.pdf`);
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #0a0e2a 0%, #0f172a 50%, #0a0e2a 100%)",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Georgia, serif",
    }}>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <button onClick={() => navigate("/student/dashboard")} style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.08)", color: "#fff",
          border: "1px solid rgba(255,255,255,0.15)",
          padding: "10px 20px", borderRadius: 8, cursor: "pointer",
          fontFamily: "sans-serif", fontSize: 13,
        }}>
          <ArrowLeft size={15} /> Back to Dashboard
        </button>
        <button onClick={downloadPDF} style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "linear-gradient(135deg, #130364, #2a0fa8)",
          color: "#FFD700", border: "none",
          padding: "10px 20px", borderRadius: 8, cursor: "pointer",
          fontFamily: "sans-serif", fontSize: 13, fontWeight: 600,
        }}>
          <Download size={15} /> Download Certificate
        </button>
      </div>

      {/* Certificate */}
      <div ref={certRef} style={{
        width: 900, minHeight: 540,
        background: "linear-gradient(135deg, #0d1340 0%, #1a1f5e 50%, #0d1340 100%)",
        borderRadius: 16,
        border: "1px solid rgba(200,168,75,0.3)",
        position: "relative",
        overflow: "hidden",
        padding: "40px 50px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}>

        {/* Background glow */}
        <div style={{
          position: "absolute", top: -100, right: -100,
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(91,95,239,0.15) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -100, left: -100,
          width: 300, height: 300,
          background: "radial-gradient(circle, rgba(200,168,75,0.1) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />

        {/* Top bar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          marginBottom: 28, width: "100%", justifyContent: "center",
          paddingBottom: 20,
          borderBottom: "1px solid rgba(200,168,75,0.2)",
        }}>
          <div style={{
            width: 36, height: 36, background: "#130364",
            borderRadius: 8, display: "flex", alignItems: "center",
            justifyContent: "center",
          }}>
            <Award size={20} color="#FFD700" />
          </div>
          <span style={{
            color: "#FFD700", fontFamily: "sans-serif",
            fontSize: 13, fontWeight: 600, letterSpacing: "4px",
            textTransform: "uppercase",
          }}>
            SkillBridge Academy
          </span>
        </div>

        {/* Main content: score + details side by side */}
        <div style={{ display: "flex", alignItems: "center", gap: 60, width: "100%" }}>

          {/* LEFT — Circular Score */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 160 }}>
            <div style={{ position: "relative", width: 140, height: 140 }}>
              <svg width="140" height="140" viewBox="0 0 110 110">
                {/* Background circle */}
                <circle cx="55" cy="55" r="45"
                  fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                {/* Progress arc */}
                <circle cx="55" cy="55" r="45"
                  fill="none" stroke="#FFD700" strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 55 55)"
                  style={{ transition: "stroke-dashoffset 1s ease" }}
                />
              </svg>
              <div style={{
                position: "absolute", top: "50%", left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
              }}>
                <div style={{ color: "#FFD700", fontSize: 28, fontWeight: 700, lineHeight: 1 }}>
                  {score}%
                </div>
                <div style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 9, letterSpacing: 1.5,
                  fontFamily: "sans-serif", textTransform: "uppercase", marginTop: 3,
                }}>
                  Final Score
                </div>
              </div>
            </div>

            {/* Skills */}
            <div style={{ marginTop: 18, textAlign: "center" }}>
              <p style={{
                color: "rgba(255,255,255,0.4)", fontSize: 9,
                letterSpacing: 3, textTransform: "uppercase",
                fontFamily: "sans-serif", marginBottom: 8,
              }}>
                Skills Earned
              </p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
                {["Certified", "Verified", "Completed"].map((skill) => (
                  <span key={skill} style={{
                    background: "rgba(200,168,75,0.15)",
                    border: "1px solid rgba(200,168,75,0.3)",
                    color: "#c8a84b", fontSize: 9,
                    padding: "3px 8px", borderRadius: 20,
                    fontFamily: "sans-serif", letterSpacing: 0.5,
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Certificate details */}
          <div style={{ flex: 1 }}>
            <p style={{
              color: "rgba(255,255,255,0.4)", fontSize: 11,
              letterSpacing: 4, textTransform: "uppercase",
              fontFamily: "sans-serif", marginBottom: 6,
            }}>
              Certificate of Completion
            </p>

            <h1 style={{
              fontSize: 42, color: "#FFD700",
              fontStyle: "italic", lineHeight: 1.1, marginBottom: 16,
            }}>
              {state?.studentName || "Student Name"}
            </h1>

            <div style={{
              width: 60, height: 2,
              background: "linear-gradient(90deg, #c8a84b, transparent)",
              marginBottom: 16,
            }} />

            <p style={{
              color: "rgba(255,255,255,0.5)", fontSize: 13,
              fontFamily: "sans-serif", marginBottom: 8, letterSpacing: 0.5,
            }}>
              has successfully completed
            </p>

            <p style={{
              color: "#fff", fontSize: 22,
              fontWeight: 700, marginBottom: 6, letterSpacing: 0.5,
            }}>
              {state?.courseName || "Course Name"}
            </p>

            <p style={{
              color: "rgba(255,255,255,0.4)", fontSize: 12,
              fontFamily: "sans-serif", marginBottom: 24,
            }}>
              Issued on {today}
            </p>

            {/* Certified by box */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10, padding: "12px 18px",
              display: "flex", alignItems: "center",
              justifyContent: "space-between",
            }}>
              <div>
                <p style={{
                  color: "rgba(255,255,255,0.4)", fontSize: 9,
                  letterSpacing: 2.5, textTransform: "uppercase",
                  fontFamily: "sans-serif", marginBottom: 3,
                }}>
                  Certified By
                </p>
                <p style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
                  SkillBridge Academy
                </p>
                <p style={{
                  color: "rgba(255,255,255,0.4)", fontSize: 11,
                  fontFamily: "sans-serif",
                }}>
                  Instructor: {state?.instructor || "Instructor"}
                </p>
              </div>
              <div style={{
                width: 48, height: 48,
                background: "linear-gradient(135deg, #c8a84b, #e8c85b)",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <CheckCircle size={24} color="#0d1340" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CertificatePage;


// import { useEffect, useRef } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function CertificatePage() {
//   const { state } = useLocation(); // { studentName, courseName, score, instructor }
//   const navigate = useNavigate();
//   const certRef = useRef();

//   const today = new Date().toLocaleDateString('en-GB', {
//     day: 'numeric', month: 'long', year: 'numeric'
//   });

//   const downloadPDF = async () => {
//     const html2canvas = (await import('html2canvas')).default;
//     const { jsPDF } = await import('jspdf');

//     const canvas = await html2canvas(certRef.current, {
//       scale: 2, useCORS: true, backgroundColor: '#fdfaf3'
//     });
//     const imgData = canvas.toDataURL('image/png');
//     const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [800, 560] });
//     pdf.addImage(imgData, 'PNG', 0, 0, 800, 560);
//     pdf.save(`${state?.studentName || 'certificate'}_certificate.pdf`);
//   };

//   return (
//     <div style={{ background: '#0a0a1a', minHeight: '100vh', display: 'flex',
//       flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20 }}>

//       {/* Controls */}
//       <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
//         <button onClick={downloadPDF} style={{
//           background: 'linear-gradient(135deg, #130364, #2a0fa8)', color: '#FFD700',
//           border: 'none', padding: '10px 22px', borderRadius: 8,
//           fontWeight: 600, cursor: 'pointer', fontSize: 14
//         }}>📥 Download Certificate</button>
//         <button onClick={() => navigate(-1)} style={{
//           background: '#1a1a3e', color: '#fff', border: '1px solid #333',
//           padding: '10px 22px', borderRadius: 8, cursor: 'pointer', fontSize: 14
//         }}>← Back</button>
//       </div>

//       {/* Certificate */}
//       <div ref={certRef} style={{
//         width: 800, height: 560, position: 'relative',
//         background: '#fdfaf3', fontFamily: 'Georgia, serif', overflow: 'hidden'
//       }}>
//         {/* Outer border */}
//         <div style={{ position: 'absolute', inset: 12, border: '2px solid #130364' }} />
//         <div style={{ position: 'absolute', inset: 18, border: '1px solid #c8a84b' }} />

//         {/* Header */}
//         <div style={{
//           position: 'absolute', top: 32, left: 32, right: 32, height: 70,
//           background: 'linear-gradient(135deg, #130364 0%, #1e0896 50%, #130364 100%)',
//           display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16
//         }}>
//           <span style={{ color: '#FFD700' }}>✦</span>
//           <span style={{ color: '#FFD700', letterSpacing: 6, fontSize: 13,
//             fontFamily: 'sans-serif', fontWeight: 600 }}>
//             SKILLBRIDGEplatfom — CERTIFICATE OF COMPLETION
//           </span>
//           <span style={{ color: '#FFD700' }}>✦</span>
//         </div>

//         {/* Body */}
//         <div style={{ position: 'absolute', top: 115, left: 50, right: 50, textAlign: 'center' }}>
//           <p style={{ fontSize: 11, letterSpacing: 4, color: '#888',
//             textTransform: 'uppercase', marginBottom: 10, fontFamily: 'sans-serif' }}>
//             This certificate is proudly presented to
//           </p>
//           <div style={{ fontSize: 42, color: '#130364', fontStyle: 'italic',
//             fontFamily: 'Georgia, serif', lineHeight: 1, marginBottom: 6 }}>
//             Certificate of Achievement
//           </div>

//           {/* Divider */}
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
//             gap: 12, margin: '10px 0' }}>
//             <div style={{ height: 1, width: 120,
//               background: 'linear-gradient(90deg, transparent, #c8a84b)' }} />
//             <span style={{ color: '#c8a84b', fontSize: 10 }}>◆</span>
//             <div style={{ height: 1, width: 120,
//               background: 'linear-gradient(90deg, #c8a84b, transparent)' }} />
//           </div>

//           <p style={{ fontSize: 11, letterSpacing: 4, color: '#999',
//             textTransform: 'uppercase', marginBottom: 8, fontFamily: 'sans-serif' }}>
//             awarded to
//           </p>
//           <div style={{ fontSize: 36, color: '#1a0080', fontWeight: 700,
//             fontFamily: 'Georgia, serif', marginBottom: 6 }}>
//             {state?.studentName || 'Student Name'}
//           </div>
//           <p style={{ fontSize: 12, color: '#666', letterSpacing: 1,
//             marginBottom: 8, fontFamily: 'sans-serif' }}>
//             for successfully completing the course
//           </p>
//           <div style={{ fontSize: 22, color: '#130364', fontWeight: 700,
//             fontFamily: 'Georgia, serif', marginBottom: 12 }}>
//             "{state?.courseName || 'Course Name'}"
//           </div>

//           <div style={{ display: 'flex', justifyContent: 'center',
//             alignItems: 'center', gap: 30 }}>
//             <div style={{ background: 'linear-gradient(135deg, #130364, #2a0fa8)',
//               color: '#FFD700', borderRadius: 50, padding: '6px 20px',
//               fontSize: 12, fontWeight: 600, fontFamily: 'sans-serif' }}>
//                Final Score: {state?.score || 0}%
//             </div>
//             <div style={{ fontSize: 11, color: '#999', fontFamily: 'sans-serif' }}>
//                Issued: {today}
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div style={{ position: 'absolute', bottom: 44, left: 50, right: 50,
//           display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
//           <div style={{ textAlign: 'center', minWidth: 160 }}>
//             <div style={{ borderTop: '1px solid #130364', paddingTop: 6 }}>
//               <div style={{ fontFamily: 'Georgia', fontSize: 13,
//                 color: '#130364', fontStyle: 'italic' }}>EduPlatform</div>
//               <div style={{ fontSize: 9, letterSpacing: 2, color: '#999',
//                 textTransform: 'uppercase', fontFamily: 'sans-serif' }}>Platform Director</div>
//             </div>
//           </div>
//           <div style={{ textAlign: 'center', fontSize: 38, lineHeight: 1 }}>
            
//             <div style={{ fontSize: 8, letterSpacing: 2, color: '#130364',
//               textTransform: 'uppercase', fontFamily: 'sans-serif' }}>Verified ✦ Certified</div>
//           </div>
//           <div style={{ textAlign: 'center', minWidth: 160 }}>
//             <div style={{ borderTop: '1px solid #130364', paddingTop: 6 }}>
//               <div style={{ fontFamily: 'Georgia', fontSize: 13,
//                 color: '#130364', fontStyle: 'italic' }}>
//                 {state?.instructor || 'Instructor'}
//               </div>
//               <div style={{ fontSize: 9, letterSpacing: 2, color: '#999',
//                 textTransform: 'uppercase', fontFamily: 'sans-serif' }}>Course Instructor</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CertificatePage;