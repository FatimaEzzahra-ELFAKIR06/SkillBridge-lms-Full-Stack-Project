import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api.js';

const REG_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;500;600;700;800&display=swap');

  @keyframes regSlideIn {
    from { opacity:0; transform:translateX(40px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes regFadeUp {
    from { opacity:0; transform:translateY(20px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes floatReg {
    0%,100% { transform:translateY(0) rotate(0deg); }
    50%      { transform:translateY(-18px) rotate(4deg); }
  }
  @keyframes spin {
    from { transform:rotate(0deg); }
    to   { transform:rotate(360deg); }
  }

  .reg-card   { animation: regSlideIn .7s ease .1s both; }
  .reg-field  { animation: regFadeUp  .5s ease both; }

  .reg-input {
    width:100%; padding:13px 16px;
    background:#f8f8fb; border:2px solid #e8e8f5;
    border-radius:12px; font-size:.95rem; color:#1a3a4a;
    font-family:'Nunito',sans-serif; outline:none;
    transition:border-color .25s, box-shadow .25s;
  }
  .reg-input:focus {
    border-color:#C7D9DD;
    box-shadow:0 0 0 4px rgba(199,217,221,.14);
    background:#fff;
  }
  .reg-input::placeholder { color:#9ca3af; }

  .reg-select {
    width:100%; padding:13px 16px;
    background:#f8f8fb; border:2px solid #e8e8f5;
    border-radius:12px; font-size:.95rem; color:#1a3a4a;
    font-family:'Nunito',sans-serif; outline:none;
    transition:border-color .25s; cursor:pointer;
    appearance:none;
  }
  .reg-select:focus { border-color:#C7D9DD; box-shadow:0 0 0 4px rgba(199,217,221,.14); }

  .reg-btn {
    width:100%; padding:15px; border:none; border-radius:12px; cursor:pointer;
    font-size:1rem; font-weight:800; font-family:'Nunito',sans-serif;
    background:linear-gradient(135deg,#1a3a4a,#2d5a6b); color:#fff;
    box-shadow:0 4px 20px rgba(26,58,74,.4);
    transition:transform .2s, box-shadow .2s;
  }
  .reg-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 30px rgba(26,58,74,.55); }
  .reg-btn:disabled { opacity:.7; cursor:not-allowed; }

  .role-chip {
    flex:1; padding:10px 6px; border-radius:10px; border:2px solid #e8e8f5;
    font-weight:700; font-size:.82rem; cursor:pointer; text-align:center;
    transition:all .2s; background:#f8f8fb; color:#6b7280;
    font-family:'Nunito',sans-serif;
  }
  .role-chip.active {
    border-color:#C7D9DD; background:linear-gradient(135deg,rgba(199,217,221,.1),rgba(199,217,221,.1));
    color:#1a3a4a;
  }

  .social-btn {
    flex:1; padding:12px; border:2px solid #e8e8f5; border-radius:12px;
    background:#fff; cursor:pointer; font-size:.88rem; font-weight:700;
    font-family:'Nunito',sans-serif; color:#1a3a4a;
    transition:all .2s; display:flex; align-items:center; justify-content:center; gap:8px;
  }
  .social-btn:hover { border-color:#C7D9DD; transform:translateY(-1px); box-shadow:0 4px 16px rgba(0,0,0,.08); }

  .perk-item {
    display:flex; align-items:flex-start; gap:14px; padding:14px;
    background:rgba(255,255,255,.08); border-radius:14px;
    border:1px solid rgba(255,255,255,.12);
    animation: regFadeUp .6s ease both;
  }
  
  .sign-up-btn {
    width:100%; padding:14px; border:none; border-radius:12px; cursor:pointer;
    font-size:1rem; font-weight:800; font-family:'Nunito',sans-serif;
    background:#fff; color:#1a3a4a;
    box-shadow:0 4px 20px rgba(0,0,0,.1);
    transition:transform .2s, box-shadow .2s;
    margin-top: 32px;
  }
  .sign-up-btn:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(0,0,0,.15); }
`;

const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    title: 'Create Your Account',
    sub: 'Join our learning community on SkillBridge',
    fname: 'First Name',
    lname: 'Last Name',
    email: 'Email Address',
    password: 'Password',
    confirm: 'Confirm Password',
    role: 'I am a...',
    roles: { student: 'Student', instructor: 'Instructor', admin: 'Admin' },
    interests: 'Interests (optional)',
    interestsList: ['Web Development','Data Science','Mobile Dev','UX/UI Design','Cyber Security','Languages'],
    cta: 'Create Account',
    loading: 'Creating account...',
    or: 'or continue with',
    already: 'Already have an account?',
    signin: 'Sign In',
    signup: 'Sign Up',
    terms: 'By registering, you agree to our',
    termsLink: 'Terms of Service',
    and: 'and',
    privacy: 'Privacy Policy',
    perks: [
      { icon: '◆', title: 'World-Class Courses', desc: '+100 expert-led courses across all domains' },
      { icon: '★', title: 'Earn Certificates', desc: 'Verifiable digital certificates upon completion' },
      { icon: '▸', title: 'Learn at Your Pace', desc: 'Self-paced, anytime, on any device' },
    ],
    side: 'Start your learning journey today',
    sideSub: 'Access world-class education from anywhere in the world.',
  },
  fr: {
    dir: 'ltr',
    title: 'Créer votre compte',
    sub: 'Rejoignez notre communauté dapprentissage sur SkillBridge ',
    fname: 'Prénom',
    lname: 'Nom',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    confirm: 'Confirmer le mot de passe',
    role: 'Je suis...',
    roles: { student: 'Étudiant', instructor: 'Instructeur', admin: 'Admin' },
    interests: 'Intérêts (optionnel)',
    interestsList: ['Développement Web','Science des données','Dev Mobile','Design UX/UI','Cybersécurité','Langues'],
    cta: 'Créer un compte',
    loading: 'Création du compte...',
    or: 'ou continuer avec',
    already: 'Vous avez déjà un compte?',
    signin: 'Se connecter',
    signup: "S'inscrire",
    terms: 'En vous inscrivant, vous acceptez nos',
    termsLink: "Conditions d'utilisation",
    and: 'et',
    privacy: 'Politique de confidentialité',
    perks: [
      { icon: '◆', title: 'Cours de classe mondiale', desc: '100+ cours animés par des experts' },
      { icon: '★', title: 'Obtenez des certificats', desc: 'Certificats numériques vérifiables' },
      { icon: '▸', title: 'Apprenez à votre rythme', desc: 'Auto-rythmé, partout, sur tout appareil' },
    ],
    side: "Commencez votre voyage d'apprentissage aujourd'hui",
    sideSub: "Accédez à une éducation de classe mondiale depuis n'importe où.",
  },
  ar: {
    dir: 'rtl',
    title: 'إنشاء حسابك',
    sub: 'انضم إلى مجتمع التعلم على SkillBridge',
    fname: 'الاسم الأول',
    lname: 'اسم العائلة',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    confirm: 'تأكيد كلمة المرور',
    role: 'أنا...',
    roles: { student: 'طالب', instructor: 'مدرب', admin: 'مدير' },
    interests: 'الاهتمامات (اختياري)',
    interestsList: ['تطوير الويب','علم البيانات','تطوير الموبايل','تصميم UX/UI','الأمن السيبراني','اللغات'],
    cta: 'إنشاء الحساب',
    loading: '...جارٍ الإنشاء',
    or: 'أو المتابعة بـ',
    already: 'هل لديك حساب بالفعل؟',
    signin: 'تسجيل الدخول',
    signup: 'سجّل الآن',
    terms: 'بالتسجيل، أنت توافق على',
    termsLink: 'شروط الخدمة',
    and: 'و',
    privacy: 'سياسة الخصوصية',
    perks: [
      { icon: '◆', title: 'دورات عالمية', desc: 'أكثر من 200 دورة يقودها خبراء' },
      { icon: '★', title: 'احصل على شهادات', desc: 'شهادات رقمية قابلة للتحقق' },
      { icon: '◎', title: 'تعلم بـ 3 لغات', desc: 'دعم كامل للإنجليزية والفرنسية والعربية' },
      { icon: '▸', title: 'تعلم بوتيرتك', desc: 'في أي وقت، في أي مكان، على أي جهاز' },
    ],
    side: 'ابدأ رحلة تعلمك اليوم',
    sideSub: 'الوصول إلى التعليم العالمي من أي مكان في العالم.',
  },
};

export default function RegisterPage() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];
  const navigate = useNavigate();

  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '', role: 'student' });
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState(1); // 1 = account info, 2 = interests

  useEffect(() => {
    const id = 'sb-reg-style';
    if (!document.getElementById(id)) {
      const el = document.createElement('style');
      el.id = id;
      el.textContent = REG_CSS;
      document.head.appendChild(el);
    }
  }, []);

  const update = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const toggleInterest = (item) => {
    setInterests(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    try {
      const response = await API.post('/register', {
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        password: form.password,
        password_confirmation: form.confirm,
        role: form.role,
        interests: interests,
      });

      const token = response.data.token;
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user_role', form.role);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      API.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      if (form.role === 'instructor') {
        localStorage.setItem('instructor_id', response.data.user?.instructor_id || 1);
        navigate('/instructor/dashboard');
      } else if (form.role === 'admin') {
        localStorage.setItem('admin_id', response.data.user?.admin_id || 1);
        navigate('/admin/dashboard');
      } else {
        localStorage.setItem('student_id', response.data.user?.student_id || 1);
        navigate('/student/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.email?.[0] || 'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const strengthScore = (pw) => {
    let s = 0;
    if (pw.length >= 6) s++;
    if (pw.length >= 10) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };
  const strength = strengthScore(form.password);
  const strengthColors = ['#ef4444','#f97316','#eab308','#5a8a94','#3d6b75'];
  const strengthLabels = { en: ['','Weak','Fair','Good','Strong','Very Strong'], fr: ['','Faible','Moyen','Bien','Fort','Très fort'], ar: ['','ضعيف','مقبول','جيد','قوي','قوي جداً'] };

  /* ── render ── */
  return (
    <div dir={t.dir} style={{ minHeight: '100vh', display: 'flex', fontFamily: "'Nunito',sans-serif" }}>

      {/* ── LEFT PANEL ── */}
      <div style={{
        flex: '0 0 42%', background: 'linear-gradient(160deg,#C7D9DD 0%,#C7D9DD 45%,#C7D9DD 100%)',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', padding: '80px 48px 60px',
        position: 'relative', overflow: 'hidden',
      }} className="hide-mob-reg">
        {/* bg blobs */}
        <div style={{ position: 'absolute', top: '5%', right: '-60px', width: 240, height: 240, background: 'radial-gradient(circle,rgba(199,217,221,.35) 0%,transparent 70%)', borderRadius: '50%', animation: 'floatReg 7s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '-40px', width: 180, height: 180, background: 'radial-gradient(circle,rgba(199,217,221,.4) 0%,transparent 70%)', borderRadius: '50%', animation: 'floatReg 9s ease-in-out infinite', animationDelay: '-3s' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(26,58,74,.04) 1px,transparent 1px)', backgroundSize: '44px 44px' }} />

        <div style={{ position: 'relative', width: '100%' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 }}>
            <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg,#1a3a4a,#2d5a6b)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: '#fff', fontWeight: 800 }}>SB</div>
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', fontWeight: 700, color: '#1a3a4a' }}>SkillBridge</span>
          </Link>

          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 700, color: '#1a3a4a', marginBottom: 14, lineHeight: 1.2 }}>
            {t.side}
          </h2>
          <p style={{ color: 'rgba(26,58,74,.65)', lineHeight: 1.72, marginBottom: 44, fontSize: '1rem' }}>
            {t.sideSub}
          </p>

          {/* Perks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {t.perks.map((perk, i) => (
              <div key={i} className="perk-item" style={{ animationDelay: `${.2 + i*.1}s` }}>
                <div style={{ width: 42, height: 42, background: 'rgba(26,58,74,.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                  {perk.icon}
                </div>
                <div>
                  <div style={{ color: '#1a3a4a', fontWeight: 700, fontSize: '.92rem' }}>{perk.title}</div>
                  <div style={{ color: 'rgba(26,58,74,.55)', fontSize: '.8rem', marginTop: 2 }}>{perk.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Sign Up Button */}
          {/* <button className="sign-up-btn" onClick={() => document.getElementById('reg-form-section')?.scrollIntoView({ behavior: 'smooth' })}>
            {t.signup}
          </button> */}
        </div>
      </div>

      {/* ── RIGHT PANEL (form) ── */}
      <div id="reg-form-section" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(24px,5%,60px)', background: '#f8f8fb', overflowY: 'auto' }}>

        {/* Top bar: lang switcher + back to home */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#1a3a4a', fontWeight: 700, fontSize: '.88rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            ← {lang === 'ar' ? 'الرئيسية' : lang === 'fr' ? 'Accueil' : 'Back to Home'}
          </Link>
          <div style={{ display: 'flex', gap: 4, background: '#fff', borderRadius: 30, padding: 4, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
            {['en','fr','ar'].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                padding: '5px 14px', borderRadius: 20, border: 'none', cursor: 'pointer',
                fontWeight: 700, fontSize: '.78rem',
                background: lang === l ? 'linear-gradient(135deg,#1a3a4a,#2d5a6b)' : 'transparent',
                color: lang === l ? '#fff' : '#9ca3af', transition: 'all .2s',
              }}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>

        <div className="reg-card" style={{ maxWidth: 480, width: '100%', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.7rem,3vw,2.2rem)', fontWeight: 900, color: '#1a3a4a', marginBottom: 8 }}>
              {t.title}
            </h1>
            <p style={{ color: '#6b7280', fontSize: '.95rem' }}>{t.sub}</p>
          </div>

          {/* Social buttons */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
            <button className="social-btn">
              <span style={{ fontSize: '1.1rem', fontWeight: 800 }}>G</span> Google
            </button>
            <button className="social-btn">
              <span style={{ fontSize: '1rem', fontWeight: 800 }}>A</span> Apple
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: '#e8e8f5' }} />
            <span style={{ color: '#9ca3af', fontSize: '.82rem', fontWeight: 600 }}>{t.or}</span>
            <div style={{ flex: 1, height: 1, background: '#e8e8f5' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Role chips */}
            <div className="reg-field">
              <label style={{ display: 'block', fontWeight: 700, color: '#374151', fontSize: '.88rem', marginBottom: 8 }}>{t.role}</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {Object.entries(t.roles).map(([value, label]) => (
                  <button key={value} type="button"
                    className={`role-chip${form.role === value ? ' active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, role: value }))}
                  >{label}</button>
                ))}
              </div>
            </div>

            {/* Name row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="reg-field" style={{ animationDelay: '.05s' }}>
                <label style={{ display: 'block', fontWeight: 700, color: '#374151', fontSize: '.85rem', marginBottom: 6 }}>{t.fname}</label>
                <input className="reg-input" type="text" value={form.firstName} onChange={update('firstName')} placeholder="Fatima" required />
              </div>
              <div className="reg-field" style={{ animationDelay: '.1s' }}>
                <label style={{ display: 'block', fontWeight: 700, color: '#374151', fontSize: '.85rem', marginBottom: 6 }}>{t.lname}</label>
                <input className="reg-input" type="text" value={form.lastName} onChange={update('lastName')} placeholder="ELFAKIR" required />
              </div>
            </div>

            {/* Email */}
            <div className="reg-field" style={{ animationDelay: '.15s' }}>
              <label style={{ display: 'block', fontWeight: 700, color: '#374151', fontSize: '.85rem', marginBottom: 6 }}>{t.email}</label>
              <input className="reg-input" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" required />
            </div>

            {/* Password */}
            <div className="reg-field" style={{ animationDelay: '.2s' }}>
              <label style={{ display: 'block', fontWeight: 700, color: '#374151', fontSize: '.85rem', marginBottom: 6 }}>{t.password}</label>
              <div style={{ position: 'relative' }}>
                <input className="reg-input" type={showPass ? 'text' : 'password'} value={form.password} onChange={update('password')} placeholder="••••••••" required style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPass(s => !s)} style={{ position: 'absolute', [t.dir === 'rtl' ? 'left' : 'right']: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem', color: '#9ca3af' }}>
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
              {/* Password strength */}
              {form.password.length > 0 && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[1,2,3,4,5].map(i => (
                      <div key={i} style={{ flex: 1, height: 4, borderRadius: 4, background: i <= strength ? strengthColors[strength-1] : '#e8e8f5', transition: 'background .3s' }} />
                    ))}
                  </div>
                  <div style={{ fontSize: '.75rem', color: strengthColors[strength-1] || '#9ca3af', fontWeight: 600, marginTop: 4 }}>
                    {strengthLabels[lang][strength]}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div className="reg-field" style={{ animationDelay: '.25s' }}>
              <label style={{ display: 'block', fontWeight: 700, color: '#374151', fontSize: '.85rem', marginBottom: 6 }}>{t.confirm}</label>
              <div style={{ position: 'relative' }}>
                <input className="reg-input" type={showPass ? 'text' : 'password'} value={form.confirm} onChange={update('confirm')} placeholder="••••••••" required />
                {form.confirm.length > 0 && (
                  <span style={{ position: 'absolute', [t.dir === 'rtl' ? 'left' : 'right']: 14, top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>
                    {form.confirm === form.password ? 'OK' : 'X'}
                  </span>
                )}
              </div>
            </div>

            {/* Interests */}
            <div className="reg-field" style={{ animationDelay: '.3s' }}>
              <label style={{ display: 'block', fontWeight: 700, color: '#374151', fontSize: '.85rem', marginBottom: 8 }}>{t.interests}</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {t.interestsList.map((item, i) => (
                  <button key={i} type="button"
                    onClick={() => toggleInterest(item)}
                    style={{
                      padding: '6px 14px', borderRadius: 20, border: '2px solid',
                      borderColor: interests.includes(item) ? '#C7D9DD' : '#e8e8f5',
                      background: interests.includes(item) ? 'rgba(199,217,221,.1)' : '#fff',
                      color: interests.includes(item) ? '#1a3a4a' : '#6b7280',
                      fontWeight: 600, fontSize: '.78rem', cursor: 'pointer', transition: 'all .2s',
                      fontFamily: "'Nunito',sans-serif",
                    }}
                  >{item}</button>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: '12px 16px', color: '#dc2626', fontSize: '.88rem', fontWeight: 600 }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading} className="reg-btn" style={{ marginTop: 4 }}>
              {loading
                ? <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <span style={{ width: 18, height: 18, border: '3px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .8s linear infinite', display: 'inline-block' }} />
                    {t.loading}
                  </span>
                : t.cta}
            </button>
          </form>

          {/* Terms */}
          <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: '.78rem', marginTop: 16 }}>
            {t.terms}{' '}
            <a href="#" style={{ color: '#1a3a4a', fontWeight: 700 }}>{t.termsLink}</a>
            {' '}{t.and}{' '}
            <a href="#" style={{ color: '#1a3a4a', fontWeight: 700 }}>{t.privacy}</a>
          </p>

          {/* Sign in link */}
          <p style={{ textAlign: 'center', marginTop: 24, color: '#6b7280', fontSize: '.9rem' }}>
            {t.already}{' '}
            <Link to="/login" style={{ color: '#1a3a4a', fontWeight: 800, textDecoration: 'none' }}>{t.signin}</Link>
          </p>
        </div>
      </div>

      {/* hide left panel on mobile */}
      <style>{`.hide-mob-reg { display:flex; } @media(max-width:900px){.hide-mob-reg{display:none!important;}}`}</style>
    </div>
  );
}