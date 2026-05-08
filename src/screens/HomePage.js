

import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Dimensions, Animated, StatusBar, FlatList, Platform
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// ═══════════════════════════════════════════════════════════
// PALETTE — Green #C7D9DD PRIMARY | Blue SECONDARY
// ═══════════════════════════════════════════════════════════
const COLORS = {
  primary:    '#C7D9DD',
  primaryMid: '#A8C5CB',
  primaryLight:'#D4E5E8',
  primaryLighter:'#E8F0F2',
  secondary:  '#0E1F3D',
  secondaryMid:'#1A3263',
  secondaryLight:'#2A5298',
  accentBlue: '#3D7FC4',
  accentGold: '#F59E0B',
  accentGoldLight:'#FBBF24',
  accentOrange:'#F97316',
  accentCream: '#FDE68A',
  light:      '#FFFBF0',
  light2:     '#FFF8EE',
  light3:     '#FEF3C7',
  bg:         '#F0F6F7',
  text:       '#1C1917',
  textMid:    '#44403C',
  textLight:  '#78716C',
  white:      '#FFFFFF',
};

// ─── TRANSLATIONS ────────────────────────────────────────
const T = {
  en: {
    dir: 'ltr',
    nav: { courses: 'Courses', about: 'About', signin: 'Sign In', register: 'Get Started' },
    hero: {
      badge: '#1 Learning Platform in Morocco',
      title: ['Learning That', 'Goes Beyond', 'Knowledge'],
      subtitle: 'Skills that shape your present and build your future. Join our growing community of learners on SkillBridge.',
      cta: 'Start Learning Free',
      cta2: 'Explore Courses'
    },
    stats: [
      { n: '120+', l: 'Active Students' },
      { n: '15+', l: 'Expert Courses' },
      { n: '8+', l: 'Top Instructors' },
      { n: '10', l: 'Countries' }
    ],
    categories: {
      title: 'Explore by Category',
      sub: 'Find the perfect course for your goals',
      items: [
        { k: 'code-slash', name: 'Web Development', count: '12 courses' },
        { k: 'phone-portrait', name: 'Mobile Dev', count: '8 courses' },
        { k: 'cloud', name: 'Cloud Computing', count: '6 courses' },
        { k: 'bar-chart', name: 'Data Science', count: '10 courses' },
        { k: 'color-palette', name: 'UX/UI Design', count: '5 courses' },
        { k: 'shield-checkmark', name: 'Cyber Security', count: '4 courses' },
        { k: 'trending-up', name: 'Digital Marketing', count: '7 courses' },
        { k: 'globe', name: 'Languages', count: '9 courses' }
      ]
    },
    how: {
      title: 'How SkillBridge Works',
      sub: 'Your journey to mastery in 3 simple steps',
      steps: [
        { k: 'search', t: 'Discover', d: 'Browse hundreds of expert-led courses across all domains and skill levels.' },
        { k: 'book', t: 'Learn', d: 'Access lessons anytime, anywhere. Learn at your own pace, on your schedule.' },
        { k: 'trophy', t: 'Achieve', d: 'Complete courses, earn certificates, and advance your career with confidence.' }
      ]
    },
    featured: { title: 'Most Popular Courses', sub: 'Handpicked by our learning experts' },
    testimonials: {
      title: 'What Our Students Say',
      sub: 'Real stories from real learners',
      items: [
        { name: 'Amira K.', role: 'Web Developer', text: 'SkillBridge completely changed my career trajectory. The courses are world-class!', av: 'AK', stars: 5 },
        { name: 'Youssef M.', role: 'Data Analyst', text: 'The Data Science track is incredibly structured. I landed my dream job in 3 months.', av: 'YM', stars: 5 },
        { name: 'Sofia R.', role: 'UX Designer', text: 'Beautiful platform, brilliant instructors. My design skills reached a whole new level.', av: 'SR', stars: 5 }
      ]
    },
    about: {
      title: 'About SkillBridge',
      sub: "We're on a mission to make quality education accessible to everyone, everywhere.",
      body: 'SkillBridge was born from a simple belief: great education should have no borders. We connect passionate instructors with ambitious learners across Morocco and beyond, delivering world-class skills for the digital age.',
      values: ['Quality Content', 'Expert Instructors', 'Flexible Learning', 'Global Community']
    },
    instructor: {
      title: 'Share Your Knowledge',
      sub: 'Become an instructor on SkillBridge and reach thousands of students globally.',
      cta: 'Start Teaching Today',
      perks: ['Join expert instructors', 'Earn on your own schedule', 'Build your personal brand', 'Access teaching tools']
    },
    faq: {
      title: 'Frequently Asked Questions',
      sub: 'Everything you need to know about SkillBridge',
      items: [
        { q: 'Is SkillBridge free to use?', a: 'You can browse and access many free courses. Premium courses require enrollment with affordable pricing.' },
        { q: 'Can I learn at my own pace?', a: 'Absolutely! All courses are self-paced. Learn whenever and wherever works best for you.' },
        { q: 'Do I get a certificate?', a: 'Yes! Upon completing a course, you receive a verifiable digital certificate of completion.' },
        { q: 'How do I become an instructor?', a: 'Click "Teach on SkillBridge" and follow our simple onboarding process.' },
        { q: 'Is the platform available in Arabic and French?', a: 'Yes! SkillBridge fully supports English, French, and Arabic including full RTL layout.' }
      ]
    },
    footer: {
      tagline: 'Learning that goes beyond knowledge.',
      copyright: '© 2026 SkillBridge. All rights reserved.'
    }
  },
  fr: {
    dir: 'ltr',
    nav: { courses: 'Cours', about: 'À propos', signin: 'Connexion', register: 'Commencer' },
    hero: {
      badge: "Plateforme #1 au Maroc",
      title: ["Un apprentissage", "qui va au-delà", "du savoir"],
      subtitle: "Des compétences qui façonnent votre présent. Rejoignez notre communauté d'apprenants.",
      cta: 'Commencer gratuitement',
      cta2: 'Explorer les cours'
    },
    stats: [
      { n: '120+', l: 'Étudiants actifs' },
      { n: '15+', l: 'Cours experts' },
      { n: '8+', l: 'Instructeurs' },
      { n: '10', l: 'Pays' }
    ],
    categories: {
      title: 'Explorer par catégorie',
      sub: 'Trouvez le cours parfait pour vos objectifs',
      items: [
        { k: 'code-slash', name: 'Développement Web', count: '12 cours' },
        { k: 'phone-portrait', name: 'Dev Mobile', count: '8 cours' },
        { k: 'cloud', name: 'Cloud Computing', count: '6 cours' },
        { k: 'bar-chart', name: 'Science des données', count: '10 cours' },
        { k: 'color-palette', name: 'Design UX/UI', count: '5 cours' },
        { k: 'shield-checkmark', name: 'Cybersécurité', count: '4 cours' },
        { k: 'trending-up', name: 'Marketing digital', count: '7 cours' },
        { k: 'globe', name: 'Langues', count: '9 cours' }
      ]
    },
    how: {
      title: 'Comment fonctionne SkillBridge',
      sub: 'Votre voyage vers la maîtrise en 3 étapes',
      steps: [
        { k: 'search', t: 'Découvrir', d: "Parcourez des centaines de cours animés par des experts." },
        { k: 'book', t: 'Apprendre', d: "Accédez aux cours n'importe où, n'importe quand." },
        { k: 'trophy', t: 'Réussir', d: "Obtenez des certificats et faites avancer votre carrière." }
      ]
    },
    featured: { title: 'Cours les plus populaires', sub: 'Sélectionnés par nos experts' },
    testimonials: {
      title: 'Ce que disent nos étudiants',
      sub: "Des histoires vraies d'apprenants",
      items: [
        { name: 'Amira K.', role: 'Développeuse Web', text: "SkillBridge a complètement changé ma carrière. Les cours sont de niveau mondial!", av: 'AK', stars: 5 },
        { name: 'Youssef M.', role: 'Analyste données', text: "La formation Data Science est incroyablement bien structurée.", av: 'YM', stars: 5 },
        { name: 'Sofia R.', role: 'Designer UX', text: "Plateforme magnifique. Mes compétences ont atteint un nouveau niveau.", av: 'SR', stars: 5 }
      ]
    },
    about: {
      title: 'À propos de SkillBridge',
      sub: "Notre mission : rendre une éducation de qualité accessible à tous.",
      body: "SkillBridge est né d'une conviction simple : une grande éducation ne devrait avoir aucune frontière.",
      values: ['Contenu de qualité', 'Instructeurs experts', 'Apprentissage flexible', 'Communauté mondiale']
    },
    instructor: {
      title: 'Partagez vos connaissances',
      sub: 'Devenez instructeur sur SkillBridge.',
      cta: 'Commencer à enseigner',
      perks: ['Rejoignez des instructeurs experts', 'Gagnez selon votre planning', 'Développez votre marque', 'Outils pédagogiques']
    },
    faq: {
      title: 'Questions fréquentes',
      sub: 'Tout ce que vous devez savoir',
      items: [
        { q: 'SkillBridge est-il gratuit?', a: 'Vous pouvez accéder à de nombreux cours gratuits.' },
        { q: 'Puis-je apprendre à mon rythme?', a: 'Absolument! Tous les cours sont en autonomie.' },
        { q: 'Obtiens-je un certificat?', a: "Oui! À la fin d'un cours, vous recevez un certificat numérique." },
        { q: 'Comment devenir instructeur?', a: "Cliquez sur 'Enseigner sur SkillBridge'." },
        { q: "Supporte-t-il l'arabe?", a: "Oui! EN, FR et AR avec RTL complet." }
      ]
    },
    footer: {
      tagline: "Un apprentissage qui va au-delà du savoir.",
      copyright: '© 2026 SkillBridge. Tous droits réservés.'
    }
  },
  ar: {
    dir: 'rtl',
    nav: { courses: 'الدورات', about: 'من نحن', signin: 'تسجيل الدخول', register: 'ابدأ الآن' },
    hero: {
      badge: 'منصة التعلم الأولى في المغرب',
      title: ['تعلّم يتجاوز', 'حدود المعرفة'],
      subtitle: 'مهارات تصنع حاضرك وتبني مستقبلك. انضم إلى مجتمعنا المتنامي من المتعلمين.',
      cta: 'ابدأ التعلم مجاناً',
      cta2: 'استكشف الدورات'
    },
    stats: [
      { n: '+120', l: 'طالب نشط' },
      { n: '+15', l: 'دورة متخصصة' },
      { n: '+8', l: 'مدرب خبير' },
      { n: '10', l: 'دولة' }
    ],
    categories: {
      title: 'استكشف حسب الفئة',
      sub: 'اعثر على الدورة المثالية لأهدافك',
      items: [
        { k: 'code-slash', name: 'تطوير الويب', count: '12 دورة' },
        { k: 'phone-portrait', name: 'تطوير الموبايل', count: '8 دورة' },
        { k: 'cloud', name: 'الحوسبة السحابية', count: '6 دورة' },
        { k: 'bar-chart', name: 'علم البيانات', count: '10 دورة' },
        { k: 'color-palette', name: 'تصميم UX/UI', count: '5 دورة' },
        { k: 'shield-checkmark', name: 'الأمن السيبراني', count: '4 دورة' },
        { k: 'trending-up', name: 'التسويق الرقمي', count: '7 دورة' },
        { k: 'globe', name: 'اللغات', count: '9 دورة' }
      ]
    },
    how: {
      title: 'كيف تعمل منصة SkillBridge',
      sub: 'رحلتك نحو الإتقان في 3 خطوات بسيطة',
      steps: [
        { k: 'search', t: 'اكتشف', d: 'تصفح مئات الدورات التي يقودها خبراء.' },
        { k: 'book', t: 'تعلّم', d: 'الوصول إلى الدروس في أي وقت وأي مكان.' },
        { k: 'trophy', t: 'أنجز', d: 'أكمل الدورات، احصل على الشهادات، وطور مسيرتك.' }
      ]
    },
    featured: { title: 'الدورات الأكثر شعبية', sub: 'اختارها خبراء التعلم لدينا' },
    testimonials: {
      title: 'ماذا يقول طلابنا',
      sub: 'قصص حقيقية من متعلمين حقيقيين',
      items: [
        { name: 'أميرة ك.', role: 'مطورة ويب', text: 'غيّرت SkillBridge مسار حياتي المهنية بالكامل!', av: 'AK', stars: 5 },
        { name: 'يوسف م.', role: 'محلل بيانات', text: 'حصلت على وظيفة أحلامي في 3 أشهر.', av: 'YM', stars: 5 },
        { name: 'صوفيا ر.', role: 'مصممة UX', text: 'منصة رائعة ومدربون متميزون.', av: 'SR', stars: 5 }
      ]
    },
    about: {
      title: 'عن SkillBridge',
      sub: 'مهمتنا: جعل التعليم الجيد متاحاً للجميع.',
      body: 'وُلدت SkillBridge من اعتقاد بسيط: التعليم العظيم لا ينبغي أن تكون له حدود.',
      values: ['محتوى عالي الجودة', 'مدربون خبراء', 'تعلم مرن', 'مجتمع عالمي']
    },
    instructor: {
      title: 'شارك معرفتك مع العالم',
      sub: 'كن مدرباً على SkillBridge.',
      cta: 'ابدأ التدريس اليوم',
      perks: ['انضم إلى مدربين خبراء', 'اكسب وفق جدولك', 'ابنِ علامتك', 'أدوات التدريس']
    },
    faq: {
      title: 'الأسئلة الشائعة',
      sub: 'كل ما تحتاج معرفته عن SkillBridge',
      items: [
        { q: 'هل SkillBridge مجانية؟', a: 'يمكنك الوصول إلى العديد من الدورات المجانية.' },
        { q: 'هل يمكنني التعلم بوتيرتي؟', a: 'بالطبع! جميع الدورات ذاتية الوتيرة.' },
        { q: 'هل أحصل على شهادة؟', a: 'نعم! شهادة رقمية قابلة للتحقق عند الإتمام.' },
        { q: 'كيف أصبح مدرباً؟', a: 'انقر على "ابدأ التدريس" واتبع العملية.' },
        { q: 'هل المنصة متاحة بالعربية؟', a: 'نعم! مع دعم RTL كامل.' }
      ]
    },
    footer: {
      tagline: 'تعلّم يتجاوز حدود المعرفة.',
      copyright: '© 2026 SkillBridge. جميع الحقوق محفوظة.'
    }
  }
};

// ─── REALISTIC COURSES DATA ─────────────────────────────
const MOCK_COURSES = [
  { id: 1, k: 'code-slash', title: 'Complete React & Node.js Bootcamp', cat: 'Web Development', dur: '32 hrs', instructor: 'Prof. Hassan El Amrani', students: 1240, rating: 4.9, color: '#1A3263' },
  { id: 2, k: 'bar-chart', title: 'Python for Data Science', cat: 'Data Science', dur: '28 hrs', instructor: 'Dr. Fatima Zahra', students: 980, rating: 4.8, color: '#162240' },
  { id: 3, k: 'phone-portrait', title: 'Flutter Cross-Platform Dev', cat: 'Mobile Dev', dur: '24 hrs', instructor: 'Youssef Benali', students: 756, rating: 4.9, color: '#0E1F3D' },
  { id: 4, k: 'cloud', title: 'AWS Cloud Practitioner', cat: 'Cloud Computing', dur: '20 hrs', instructor: 'Karim Moussaoui', students: 620, rating: 4.7, color: '#1A3263' },
  { id: 5, k: 'color-palette', title: 'UI/UX Design with Figma', cat: 'UX/UI Design', dur: '18 hrs', instructor: 'Sofia Rami', students: 890, rating: 4.9, color: '#162240' },
  { id: 6, k: 'shield-checkmark', title: 'Ethical Hacking & Security', cat: 'Cyber Security', dur: '26 hrs', instructor: 'Ahmed Tazi', students: 540, rating: 4.8, color: '#0E1F3D' },
];

const VAL_ICONS = ['locate', 'people', 'flash', 'globe'];

// ─── STAR RATING ────────────────────────────────────────
function StarRating({ count }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[...Array(5)].map((_, i) => (
        <Ionicons
          key={i}
          name={i < count ? 'star' : 'star-outline'}
          size={14}
          color={COLORS.accentGold}
        />
      ))}
    </View>
  );
}

// ─── SECTION HEADER ─────────────────────────────────────
function SectionHeader({ title, subtitle, centered = true }) {
  return (
    <View style={[styles.sectionHeader, centered && { alignItems: 'center' }]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSub}>{subtitle}</Text>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
// MAIN HOMEPAGE COMPONENT
// ═══════════════════════════════════════════════════════════
export default function HomePage() {
  const navigation = useNavigation();
  const [lang, setLang] = useState('en');
  const [openFaq, setOpenFaq] = useState(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const t = T[lang];

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleSignIn = () => {
    navigation.navigate('Login');
  };

  const handleGetStarted = () => {
    // Navigate to Login screen which has the "Get Started" → Register flow
    navigation.navigate('Login');
  };

  const handleExploreCourses = () => {
    // You can navigate to a Courses screen here
    // navigation.navigate('Courses');
  };

  // ─── HERO SECTION ─────────────────────────────────────
  const renderHero = () => (
    <View style={styles.heroContainer}>
      <View style={styles.heroBg}>
        <View style={[styles.heroBlob, { top: -50, right: -80, width: 300, height: 300 }]} />
        <View style={[styles.heroBlob, { bottom: -60, left: -60, width: 250, height: 250, opacity: 0.4 }]} />
      </View>

      <Animated.View style={[styles.heroContent, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.badge}>
          <Ionicons name="trophy" size={14} color={COLORS.accentGold} />
          <Text style={styles.badgeText}>{t.hero.badge}</Text>
        </View>

        <View style={styles.heroTitleContainer}>
          {t.hero.title.map((line, i) => (
            <Text key={i} style={[styles.heroTitle, i === 1 && styles.heroTitleAccent]}>
              {line}
            </Text>
          ))}
        </View>

        <Text style={styles.heroSubtitle}>{t.hero.subtitle}</Text>

        <View style={styles.heroButtons}>
          <TouchableOpacity style={styles.btnPrimary} onPress={handleGetStarted}>
            <Text style={styles.btnPrimaryText}>{t.hero.cta}</Text>
            <Ionicons name="arrow-forward" size={18} color={COLORS.secondary} style={{ marginLeft: 8 }} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnGhost} onPress={handleExploreCourses}>
            <Text style={styles.btnGhostText}>{t.hero.cta2}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.heroStats}>
          {t.stats.map((stat, i) => (
            <View key={i} style={styles.heroStatItem}>
              <Text style={styles.heroStatNumber}>{stat.n}</Text>
              <Text style={styles.heroStatLabel}>{stat.l}</Text>
            </View>
          ))}
        </View>
      </Animated.View>
    </View>
  );

  // ─── CATEGORIES SECTION ───────────────────────────────
  const renderCategories = () => (
    <View style={styles.section}>
      <SectionHeader title={t.categories.title} subtitle={t.categories.sub} />

      <View style={styles.categoriesGrid}>
        {t.categories.items.map((cat, i) => (
          <TouchableOpacity key={i} style={styles.catCard} activeOpacity={0.8}>
            <View style={[styles.catIconBox, { backgroundColor: COLORS.primaryLighter }]}>
              <Ionicons name={cat.k} size={26} color={COLORS.secondaryMid} />
            </View>
            <Text style={styles.catName}>{cat.name}</Text>
            <Text style={styles.catCount}>{cat.count}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  // ─── HOW IT WORKS ─────────────────────────────────────
  const renderHowItWorks = () => (
    <View style={[styles.section, styles.warmBg]}>
      <SectionHeader title={t.how.title} subtitle={t.how.sub} />

      <View style={styles.stepsContainer}>
        {t.how.steps.map((step, i) => (
          <View key={i} style={styles.stepCard}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>{i + 1}</Text>
            </View>
            <View style={[styles.stepIconBox, { backgroundColor: COLORS.primaryLighter }]}>
              <Ionicons name={step.k} size={28} color={COLORS.secondaryMid} />
            </View>
            <Text style={styles.stepTitle}>{step.t}</Text>
            <Text style={styles.stepDesc}>{step.d}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  // ─── FEATURED COURSES ─────────────────────────────────
  const renderFeaturedCourses = () => (
    <View style={styles.section}>
      <SectionHeader title={t.featured.title} subtitle={t.featured.sub} />

      <FlatList
        data={MOCK_COURSES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.courseCard} activeOpacity={0.9}>
            <View style={[styles.courseHeader, { backgroundColor: item.color }]}>
              <Ionicons name={item.k} size={40} color="rgba(255,255,255,0.2)" />
              <View style={styles.courseBadge}>
                <Text style={styles.courseBadgeText}>{item.cat}</Text>
              </View>
            </View>

            <View style={styles.courseBody}>
              <Text style={styles.courseTitle} numberOfLines={2}>{item.title}</Text>

              <View style={styles.courseMeta}>
                <View style={styles.courseMetaItem}>
                  <Ionicons name="time-outline" size={14} color={COLORS.textLight} />
                  <Text style={styles.courseMetaText}>{item.dur}</Text>
                </View>
                <View style={styles.courseMetaItem}>
                  <Ionicons name="people-outline" size={14} color={COLORS.textLight} />
                  <Text style={styles.courseMetaText}>{item.students}</Text>
                </View>
              </View>

              <View style={styles.courseFooter}>
                <View>
                  <Text style={styles.courseInstructorLabel}>Instructor</Text>
                  <Text style={styles.courseInstructor}>{item.instructor}</Text>
                </View>
                <View style={styles.courseRating}>
                  <StarRating count={Math.floor(item.rating)} />
                  <Text style={styles.courseRatingText}>{item.rating}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  // ─── TESTIMONIALS ─────────────────────────────────────
  const renderTestimonials = () => (
    <View style={[styles.section, styles.warmBg]}>
      <SectionHeader title={t.testimonials.title} subtitle={t.testimonials.sub} />

      <FlatList
        data={t.testimonials.items}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, i) => i.toString()}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}
        renderItem={({ item }) => (
          <View style={styles.testCard}>
            <View style={styles.testHeader}>
              <View style={styles.testAvatar}>
                <Text style={styles.testAvatarText}>{item.av}</Text>
              </View>
              <View>
                <Text style={styles.testName}>{item.name}</Text>
                <Text style={styles.testRole}>{item.role}</Text>
              </View>
            </View>
            <StarRating count={item.stars} />
            <Text style={styles.testText}>"{item.text}"</Text>
          </View>
        )}
      />
    </View>
  );

  // ─── ABOUT SECTION ────────────────────────────────────
  const renderAbout = () => (
    <View style={styles.section}>
      <SectionHeader title={t.about.title} subtitle={t.about.sub} />

      <View style={styles.aboutCard}>
        <Text style={styles.aboutBody}>{t.about.body}</Text>

        <View style={styles.valuesGrid}>
          {t.about.values.map((val, i) => (
            <View key={i} style={styles.valueItem}>
              <View style={styles.valueIconBox}>
                <Ionicons name={VAL_ICONS[i]} size={18} color={COLORS.secondaryMid} />
              </View>
              <Text style={styles.valueText}>{val}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  // ─── INSTRUCTOR CTA ───────────────────────────────────
  const renderInstructorCTA = () => (
    <View style={[styles.section, { paddingVertical: 40 }]}>
      <View style={styles.instructorCard}>
        <View style={styles.instructorIconCircle}>
          <Ionicons name="school" size={32} color={COLORS.primary} />
        </View>
        <Text style={styles.instructorTitle}>{t.instructor.title}</Text>
        <Text style={styles.instructorSub}>{t.instructor.sub}</Text>

        <View style={styles.perksList}>
          {t.instructor.perks.map((perk, i) => (
            <View key={i} style={styles.perkItem}>
              <Ionicons name="checkmark-circle" size={18} color={COLORS.primary} />
              <Text style={styles.perkText}>{perk}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.btnPrimary}>
          <Text style={styles.btnPrimaryText}>{t.instructor.cta}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // ─── CERTIFICATE SHOWCASE ─────────────────────────────
  const CertificateShowcase = () => {
    const [ringPct, setRingPct] = useState(0);

    useEffect(() => {
      let p = 0;
      const iv = setInterval(() => {
        p += 2;
        setRingPct(Math.min(p, 97));
        if (p >= 97) clearInterval(iv);
      }, 30);
      return () => clearInterval(iv);
    }, []);

    const lbl = {
      en: { cert: 'Certificate of Completion', issued: 'Issued to', name: 'Fatima Ezzahraa', course: 'Laravel Backend Masterclass', by: 'SkillBridge Academy', completed: 'Completion', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'] },
      fr: { cert: 'Certificat de Réussite', issued: 'Délivré à', name: 'Fatima Ezzahraa', course: 'Laravel Backend Masterclass', by: 'SkillBridge Academy', completed: 'Complétion', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'] },
      ar: { cert: 'شهادة إتمام', issued: 'صادرة لـ', name: 'فاطمة الزهراء', course: 'Laravel Backend Masterclass', by: 'أكاديمية SkillBridge', completed: 'الإتمام', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'] },
    }[lang];

    return (
      <View style={styles.section}>
        <SectionHeader title={lbl.cert} subtitle="Verify your achievements" />

        <View style={styles.certCard}>
          <View style={styles.certAccentBar} />

          <View style={styles.certHeader}>
            <View style={styles.certLogoBox}>
              <Ionicons name="school" size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.certLogoText}>SkillBridge</Text>
          </View>

          <View style={styles.certBody}>
            <Text style={styles.certLabel}>{lbl.cert}</Text>
            <Text style={styles.certIssued}>{lbl.issued}</Text>
            <Text style={styles.certName}>{lbl.name}</Text>
            <View style={styles.certDivider} />
            <Text style={styles.certCourse}>{lbl.course}</Text>
          </View>

          <View style={styles.certProgressRow}>
            <View style={styles.certCircle}>
              <Text style={styles.certCircleText}>{ringPct}%</Text>
              <Text style={styles.certCircleLabel}>{lbl.completed}</Text>
            </View>

            <View style={styles.certSkills}>
              <Text style={styles.certSkillsLabel}>Skills Earned</Text>
              <View style={styles.certSkillsRow}>
                {lbl.skills.map((sk, i) => (
                  <View key={i} style={styles.certSkillBadge}>
                    <Text style={styles.certSkillText}>{sk}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.certFooter}>
            <View>
              <Text style={styles.certByLabel}>Certified by</Text>
              <Text style={styles.certBy}>{lbl.by}</Text>
            </View>
            <View style={styles.certSeal}>
              <Ionicons name="ribbon" size={20} color={COLORS.primary} />
            </View>
          </View>
        </View>
      </View>
    );
  };

  // ─── FAQ SECTION ──────────────────────────────────────
  const renderFAQ = () => (
    <View style={[styles.section, styles.warmBg]}>
      <SectionHeader title={t.faq.title} subtitle={t.faq.sub} />

      <View style={{ paddingHorizontal: 16 }}>
        {t.faq.items.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.faqItem, openFaq === i && styles.faqItemOpen]}
            onPress={() => setOpenFaq(openFaq === i ? null : i)}
            activeOpacity={0.9}
          >
            <View style={styles.faqHeader}>
              <Text style={styles.faqQ}>{item.q}</Text>
              <Ionicons
                name={openFaq === i ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={COLORS.secondaryMid}
              />
            </View>
            {openFaq === i && (
              <Text style={styles.faqA}>{item.a}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  // ─── FOOTER ───────────────────────────────────────────
  const renderFooter = () => (
    <View style={styles.footer}>
      <View style={styles.footerBrand}>
        <View style={styles.footerLogoBox}>
          <Ionicons name="school" size={20} color={COLORS.primary} />
        </View>
        <Text style={styles.footerBrandText}>SkillBridge</Text>
      </View>
      <Text style={styles.footerTagline}>{t.footer.tagline}</Text>
      <Text style={styles.footerCopy}>{t.footer.copyright}</Text>
    </View>
  );

  // ─── NAVBAR ───────────────────────────────────────────
  const renderNavbar = () => {
    const navOpacity = scrollY.interpolate({
      inputRange: [0, 100],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View style={[styles.navbar, { opacity: navOpacity }]}>
        <View style={styles.navbarInner}>
          <View style={styles.navbarBrand}>
            <View style={styles.navbarLogoBox}>
              <Ionicons name="school" size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.navbarLogoText}>SkillBridge</Text>
          </View>

          <View style={styles.navbarActions}>
            <TouchableOpacity onPress={handleSignIn} style={styles.navbarBtnGhost}>
              <Text style={styles.navbarBtnGhostText}>{t.nav.signin}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleGetStarted} style={styles.navbarBtnPrimary}>
              <Text style={styles.navbarBtnPrimaryText}>{t.nav.register}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    );
  };

  // ─── LANGUAGE SWITCHER ────────────────────────────────
  const renderLangSwitcher = () => (
    <View style={styles.langSwitcher}>
      {['en', 'fr', 'ar'].map((l) => (
        <TouchableOpacity
          key={l}
          onPress={() => setLang(l)}
          style={[styles.langBtn, lang === l && styles.langBtnActive]}
        >
          <Text style={[styles.langBtnText, lang === l && styles.langBtnTextActive]}>
            {l.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.secondary} />

      {renderNavbar()}
      {renderLangSwitcher()}

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {renderHero()}
        {renderCategories()}
        {renderHowItWorks()}
        {renderFeaturedCourses()}
        {renderTestimonials()}
        {renderAbout()}
        {renderInstructorCTA()}
        <CertificateShowcase />
        {renderFAQ()}
        {renderFooter()}
      </Animated.ScrollView>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════
const styles = StyleSheet.create({
  // ─── NAVBAR ───────────────────────────────────────────
  navbar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: 'rgba(14, 31, 61, 0.97)',
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(199,217,221,0.1)',
  },
  navbarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navbarBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navbarLogoBox: {
    width: 32,
    height: 32,
    backgroundColor: COLORS.secondaryMid,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navbarLogoText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  navbarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navbarBtnGhost: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(199,217,221,0.3)',
  },
  navbarBtnGhostText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  navbarBtnPrimary: {
    backgroundColor: COLORS.primary,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  navbarBtnPrimaryText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: '700',
  },

  // ─── LANG SWITCHER ────────────────────────────────────
  langSwitcher: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 110 : 76,
    right: 16,
    zIndex: 99,
    flexDirection: 'row',
    backgroundColor: 'rgba(14, 31, 61, 0.8)',
    borderRadius: 20,
    padding: 4,
    gap: 2,
  },
  langBtn: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 16,
  },
  langBtnActive: {
    backgroundColor: COLORS.primary,
  },
  langBtnText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    fontWeight: '700',
  },
  langBtnTextActive: {
    color: COLORS.secondary,
  },

  // ─── HERO ─────────────────────────────────────────────
  heroContainer: {
    backgroundColor: COLORS.secondary,
    paddingTop: Platform.OS === 'ios' ? 140 : 110,
    paddingBottom: 50,
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
  },
  heroBlob: {
    position: 'absolute',
    borderRadius: 150,
    backgroundColor: COLORS.accentBlue,
    opacity: 0.15,
  },
  heroContent: {
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  badgeText: {
    color: COLORS.accentGoldLight,
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitleContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  heroTitleAccent: {
    color: COLORS.primary,
  },
  heroSubtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
    maxWidth: 320,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  btnPrimaryText: {
    color: COLORS.secondary,
    fontSize: 15,
    fontWeight: '800',
  },
  btnGhost: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: 'rgba(199,217,221,0.35)',
  },
  btnGhostText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  heroStats: {
    flexDirection: 'row',
    gap: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  heroStatItem: {
    alignItems: 'center',
    minWidth: 70,
  },
  heroStatNumber: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.primary,
  },
  heroStatLabel: {
    fontSize: 11,
    color: 'rgba(199,217,221,0.7)',
    fontWeight: '600',
    marginTop: 2,
  },

  // ─── SECTIONS ─────────────────────────────────────────
  section: {
    paddingVertical: 40,
  },
  warmBg: {
    backgroundColor: COLORS.light,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  sectionSub: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 20,
  },

  // ─── CATEGORIES ───────────────────────────────────────
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 12,
    justifyContent: 'center',
  },
  catCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 14,
    alignItems: 'center',
    width: (width - 60) / 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  catIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  catName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  catCount: {
    fontSize: 11,
    color: COLORS.textLight,
    fontWeight: '500',
  },

  // ─── HOW IT WORKS ─────────────────────────────────────
  stepsContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  stepCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  stepNumberBadge: {
    position: 'absolute',
    top: -12,
    backgroundColor: COLORS.secondaryMid,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  stepNumberText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  stepIconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    marginTop: 8,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
  },
  stepDesc: {
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },

  // ─── COURSES ──────────────────────────────────────────
  courseCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    width: 280,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 4,
  },
  courseHeader: {
    height: 120,
    padding: 16,
    justifyContent: 'space-between',
  },
  courseBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  courseBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  courseBody: {
    padding: 16,
  },
  courseTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 10,
    lineHeight: 20,
  },
  courseMeta: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 14,
  },
  courseMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  courseMetaText: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: COLORS.primaryLighter,
    paddingTop: 12,
  },
  courseInstructorLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    fontWeight: '600',
    marginBottom: 2,
  },
  courseInstructor: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.secondaryMid,
  },
  courseRating: {
    alignItems: 'flex-end',
    gap: 2,
  },
  courseRatingText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.accentGold,
  },

  // ─── TESTIMONIALS ─────────────────────────────────────
  testCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 22,
    width: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.primaryLighter,
  },
  testHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  testAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.secondaryMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  testAvatarText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  testName: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  testRole: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  testText: {
    fontSize: 13,
    color: COLORS.textMid,
    lineHeight: 20,
    marginTop: 8,
    fontStyle: 'italic',
  },

  // ─── ABOUT ────────────────────────────────────────────
  aboutCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  aboutBody: {
    fontSize: 14,
    color: COLORS.textMid,
    lineHeight: 22,
    marginBottom: 20,
  },
  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  valueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primaryLighter,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  valueIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.secondaryMid,
  },

  // ─── INSTRUCTOR CTA ───────────────────────────────────
  instructorCard: {
    backgroundColor: COLORS.secondary,
    borderRadius: 24,
    padding: 28,
    marginHorizontal: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
  instructorIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(199,217,221,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(199,217,221,0.3)',
  },
  instructorTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  instructorSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
    maxWidth: 280,
  },
  perksList: {
    width: '100%',
    gap: 10,
    marginBottom: 24,
  },
  perkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  perkText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // ─── CERTIFICATE ──────────────────────────────────────
  certCard: {
    backgroundColor: COLORS.secondary,
    borderRadius: 24,
    marginHorizontal: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  certAccentBar: {
    height: 4,
    backgroundColor: COLORS.primary,
  },
  certHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 20,
    paddingBottom: 12,
  },
  certLogoBox: {
    width: 32,
    height: 32,
    backgroundColor: COLORS.secondaryMid,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  certLogoText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.white,
  },
  certBody: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  certLabel: {
    fontSize: 10,
    color: 'rgba(199,217,221,0.7)',
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  certIssued: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 4,
  },
  certName: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary,
    marginBottom: 8,
  },
  certDivider: {
    width: 50,
    height: 2,
    backgroundColor: 'rgba(199,217,221,0.3)',
    marginVertical: 8,
  },
  certCourse: {
    fontSize: 13,
    color: 'rgba(199,217,221,0.8)',
    fontWeight: '600',
  },
  certProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  certCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(199,217,221,0.1)',
  },
  certCircleText: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.primary,
  },
  certCircleLabel: {
    fontSize: 9,
    color: 'rgba(199,217,221,0.6)',
    fontWeight: '600',
  },
  certSkills: {
    flex: 1,
  },
  certSkillsLabel: {
    fontSize: 10,
    color: 'rgba(199,217,221,0.6)',
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  certSkillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  certSkillBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(199,217,221,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(199,217,221,0.3)',
  },
  certSkillText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  certFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(199,217,221,0.08)',
    padding: 14,
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(199,217,221,0.2)',
  },
  certByLabel: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.4)',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  certBy: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 2,
  },
  certSeal: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(199,217,221,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(199,217,221,0.1)',
  },

  // ─── FAQ ──────────────────────────────────────────────
  faqItem: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: COLORS.primaryLighter,
    overflow: 'hidden',
  },
  faqItemOpen: {
    borderColor: COLORS.accentBlue,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQ: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
    paddingRight: 10,
  },
  faqA: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 20,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  // ─── FOOTER ───────────────────────────────────────────
  footer: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  footerLogoBox: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.secondaryMid,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerBrandText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.white,
  },
  footerTagline: {
    fontSize: 13,
    color: 'rgba(199,217,221,0.7)',
    textAlign: 'center',
    marginBottom: 16,
  },
  footerCopy: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
  },
});