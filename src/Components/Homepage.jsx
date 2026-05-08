
// //                   <div>
// //                     <div style={{ fontWeight: 700, color: '#1e1b4b' }}>{item.name}</div>
// //                     <div style={{ color: '#667eea', fontSize: '.78rem', fontWeight: 600 }}>{item.role}</div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════════ ABOUT ══════════ */}
// //       <section id="about" style={{ padding: '88px 5%' }}>
// //         <div className="about-grid" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
// //           <div className="sb-reveal">
// //             <h2 className="section-title">{t.about.title}</h2>
// //             <p style={{ fontSize: '1.05rem', color: '#667eea', fontWeight: 600, marginBottom: 14 }}>{t.about.sub}</p>
// //             <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: 32 }}>{t.about.body}</p>
// //             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
// //               {t.about.values.map((v, i) => (
// //                 <div key={i} style={{ background: '#f0f0ff', borderRadius: 12, padding: '13px 16px', color: '#1e1b4b', fontWeight: 600, fontSize: '.88rem', border: '1px solid #e0e0f8' }}>
// //                   {v}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //           <div className="sb-reveal sb-d2">
// //             <div style={{ background: 'linear-gradient(135deg,#312e81,#4c1d95)', borderRadius: 24, padding: 48, color: '#fff', position: 'relative', overflow: 'hidden' }}>
// //               <div style={{ position: 'absolute', top: -30, right: -30, width: 150, height: 150, background: 'rgba(255,255,255,.05)', borderRadius: '50%' }} />
// //               <div style={{ position: 'absolute', bottom: -20, left: -20, width: 100, height: 100, background: 'rgba(102,126,234,.28)', borderRadius: '50%' }} />
// //               <div style={{ fontSize: '3rem', marginBottom: 20 }}>🌍</div>
// //               <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', marginBottom: 14 }}>
// //                 {lang === 'ar' ? 'مهمتنا' : lang === 'fr' ? 'Notre Mission' : 'Our Mission'}
// //               </h3>
// //               <p style={{ color: 'rgba(255,255,255,.78)', lineHeight: 1.72, marginBottom: 24 }}>
// //                 {lang === 'ar'
// //                   ? 'تمكين كل متعلم بالمهارات اللازمة للازدهار في العصر الرقمي.'
// //                   : lang === 'fr'
// //                   ? "Doter chaque apprenant des compétences nécessaires pour prospérer à l'ère numérique."
// //                   : 'Empowering every learner with the skills to thrive in the digital age.'}
// //               </p>
// //               {['🇲🇦 Based in Morocco', '🌐 Global Reach', '🎓 World-Class Content'].map((item, i) => (
// //                 <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,.78)', fontSize: '.88rem', fontWeight: 600, marginBottom: 10 }}>
// //                   <div style={{ width: 6, height: 6, background: '#ffd700', borderRadius: '50%' }} />
// //                   {item}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════════ BECOME INSTRUCTOR ══════════ */}
// //       <section style={{ background: 'linear-gradient(135deg,#1e1b4b,#312e81)', padding: '88px 5%' }}>
// //         <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
// //           <div className="sb-reveal" style={{ fontSize: '3.5rem', marginBottom: 24 }}>🧑‍🏫</div>
// //           <h2 className="sb-reveal section-title sb-d1" style={{ color: '#fff' }}>{t.instructor.title}</h2>
// //           <p className="sb-reveal sb-d2" style={{ color: 'rgba(255,255,255,.72)', fontSize: '1.08rem', marginBottom: 40 }}>{t.instructor.sub}</p>
// //           <div className="sb-reveal sb-d3" style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap', marginBottom: 44 }}>
// //             {t.instructor.perks.map((perk, i) => (
// //               <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,.82)', fontSize: '.9rem', fontWeight: 600 }}>
// //                 <span style={{ color: '#ffd700' }}>✓</span> {perk}
// //               </div>
// //             ))}
// //           </div>
// //           <Link to="/register" style={{ textDecoration: 'none' }}>
// //             <button className="btn-p" style={{ fontSize: '1.05rem', padding: '16px 44px' }}>{t.instructor.cta} →</button>
// //           </Link>
// //         </div>
// //       </section>

// //       {/* ══════════ FAQ ══════════ */}
// //       <section style={{ padding: '88px 5%' }}>
// //         <div style={{ maxWidth: 800, margin: '0 auto' }}>
// //           <div className="sb-reveal" style={{ textAlign: 'center' }}>
// //             <h2 className="section-title">{t.faq.title}</h2>
// //             <p className="section-sub">{t.faq.sub}</p>
// //           </div>
// //           {t.faq.items.map((item, i) => (
// //             <div key={i} className={`faq-item sb-reveal`} style={{ transitionDelay: `${i*.06}s` }} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
// //               <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
// //                 <span style={{ fontWeight: 700, color: '#1e1b4b', fontSize: '.95rem' }}>{item.q}</span>
// //                 <span style={{ color: '#667eea', fontSize: '1.4rem', fontWeight: 700, transform: openFaq === i ? 'rotate(45deg)' : 'none', transition: 'transform .3s', lineHeight: 1 }}>+</span>
// //               </div>
// //               {openFaq === i && (
// //                 <div style={{ padding: '0 24px 20px', color: '#6b7280', lineHeight: 1.72, fontSize: '.9rem', borderTop: '1px solid #f0f0f8' }}>
// //                   {item.a}
// //                 </div>
// //               )}
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ══════════ FOOTER ══════════ */}
// //       <footer style={{ background: 'linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#1e1b4b 100%)', padding: '64px 5% 32px', color: '#fff' }}>
// //         <div style={{ maxWidth: 1200, margin: '0 auto' }}>
// //           <div className="foot-grid" style={{ display: 'grid', gridTemplateColumns: '1.6fr repeat(3,1fr)', gap: 48, marginBottom: 48 }}>
// //             {/* Brand */}
// //             <div>
// //               <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
// //                 <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg,#667eea,#764ba2)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🎓</div>
// //                 <span style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.25rem', fontWeight: 700 }}>SkillBridge</span>
// //               </div>
// //               <p style={{ color: 'rgba(255,255,255,.55)', lineHeight: 1.7, fontSize: '.88rem', marginBottom: 20 }}>{t.footer.tagline}</p>
// //               <div style={{ display: 'flex', gap: 10 }}>
// //                 {['🐦','💼','📸','▶️'].map((icon, i) => (
// //                   <div key={i} style={{ width: 36, height: 36, background: 'rgba(255,255,255,.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background .2s' }}
// //                     onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.2)'}
// //                     onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.1)'}
// //                   >{icon}</div>
// //                 ))}
// //               </div>
// //             </div>
// //             {/* Link groups */}
// //             {Object.entries(t.footer.links).map(([group, links]) => (
// //               <div key={group}>
// //                 <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: '.93rem' }}>{group}</h4>
// //                 <ul style={{ listStyle: 'none' }}>
// //                   {links.map((link, j) => (
// //                     <li key={j} style={{ marginBottom: 10 }}>
// //                       <a href="#" style={{ color: 'rgba(255,255,255,.55)', textDecoration: 'none', fontSize: '.84rem', transition: 'color .2s' }}
// //                         onMouseEnter={e => e.currentTarget.style.color = '#fff'}
// //                         onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.55)'}
// //                       >{link}</a>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             ))}
// //           </div>

// //           {/* Bottom bar */}
// //           <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
// //             <span style={{ color: 'rgba(255,255,255,.45)', fontSize: '.83rem' }}>{t.footer.copyright}</span>
// //             <div style={{ display: 'flex', gap: 20 }}>
// //               {['en','fr','ar'].map(l => (
// //                 <button key={l} onClick={() => setLang(l)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '.84rem', color: lang === l ? '#fff' : 'rgba(255,255,255,.38)', transition: 'color .2s' }}>
// //                   {l.toUpperCase()}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }

// // import React, { useState, useEffect } from 'react';
// // import { Link } from 'react-router-dom';

// // // ─── SVG ICONS ───────────────────────────────────────────
// // const Icon = {
// //   Code:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
// //   Mobile:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
// //   Cloud:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
// //   Data:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
// //   Design:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
// //   Shield:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
// //   TrendingUp: ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
// //   Globe:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
// //   Search:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
// //   BookOpen:   ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
// //   Award:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
// //   Users:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
// //   Star:       ({s=15,c='#F59E0B'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
// //   Play:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><polygon points="5 3 19 12 5 21 5 3"/></svg>,
// //   Check:      ({s=14,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>,
// //   ChevronDown:({s=18,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>,
// //   Target:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
// //   Clock:      ({s=15,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
// //   Zap:        ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
// //   GradCap:    ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
// // };
// // const CIcon = ({k,s,c})=>{ const C=Icon[k]; return C?<C s={s} c={c}/>:null; };

// // // ─── TRANSLATIONS ────────────────────────────────────────
// // const T = {
// //   en:{dir:'ltr',nav:{courses:'Courses',about:'About',signin:'Sign In',register:'Get Started'},hero:{badge:'#1 Learning Platform in Morocco',title:['Learning That','Goes Beyond','Knowledge'],subtitle:'Skills that shape your present and build your future. Join 50,000+ learners worldwide on SkillBridge.',cta:'Start Learning Free',cta2:'Explore Courses'},stats:[{n:'50K+',l:'Active Students'},{n:'200+',l:'Expert Courses'},{n:'150+',l:'Top Instructors'},{n:'45+',l:'Countries'}],categories:{title:'Explore by Category',sub:'Find the perfect course for your goals',items:[{k:'Code',name:'Web Development',count:'45 courses'},{k:'Mobile',name:'Mobile Dev',count:'28 courses'},{k:'Cloud',name:'Cloud Computing',count:'32 courses'},{k:'Data',name:'Data Science',count:'38 courses'},{k:'Design',name:'UX/UI Design',count:'22 courses'},{k:'Shield',name:'Cyber Security',count:'18 courses'},{k:'TrendingUp',name:'Digital Marketing',count:'25 courses'},{k:'Globe',name:'Languages',count:'30 courses'}]},how:{title:'How SkillBridge Works',sub:'Your journey to mastery in 3 simple steps',steps:[{k:'Search',t:'Discover',d:'Browse hundreds of expert-led courses across all domains and skill levels.'},{k:'BookOpen',t:'Learn',d:'Access lessons anytime, anywhere. Learn at your own pace, on your schedule.'},{k:'Award',t:'Achieve',d:'Complete courses, earn certificates, and advance your career with confidence.'}]},featured:{title:'Most Popular Courses',sub:'Handpicked by our learning experts'},testimonials:{title:'What Our Students Say',sub:'Real stories from real learners',items:[{name:'Amira K.',role:'Web Developer',text:'SkillBridge completely changed my career trajectory. The courses are world-class!',av:'AK',stars:5},{name:'Youssef M.',role:'Data Analyst',text:'The Data Science track is incredibly structured. I landed my dream job in 3 months.',av:'YM',stars:5},{name:'Sofia R.',role:'UX Designer',text:'Beautiful platform, brilliant instructors. My design skills reached a whole new level.',av:'SR',stars:5}]},about:{title:'About SkillBridge',sub:"We're on a mission to make quality education accessible to everyone, everywhere.",body:'SkillBridge was born from a simple belief: great education should have no borders. We connect passionate instructors with ambitious learners across Morocco and beyond, delivering world-class skills for the digital age.',values:['Quality Content','Expert Instructors','Flexible Learning','Global Community']},instructor:{title:'Share Your Knowledge with the World',sub:'Become an instructor on SkillBridge and reach thousands of students globally.',cta:'Start Teaching Today',perks:['Join 150+ expert instructors','Earn on your own schedule','Build your personal brand','Access teaching tools']},faq:{title:'Frequently Asked Questions',sub:'Everything you need to know about SkillBridge',items:[{q:'Is SkillBridge free to use?',a:'You can browse and access many free courses. Premium courses require enrollment with affordable pricing.'},{q:'Can I learn at my own pace?',a:'Absolutely! All courses are self-paced. Learn whenever and wherever works best for you.'},{q:'Do I get a certificate after completing a course?',a:'Yes! Upon completing a course, you receive a verifiable digital certificate of completion.'},{q:'How do I become an instructor?',a:'Click "Teach on SkillBridge" and follow our simple onboarding process to start sharing your expertise.'},{q:'Is the platform available in Arabic and French?',a:'Yes! SkillBridge fully supports English, French, and Arabic including full RTL layout for Arabic.'}]},footer:{tagline:'Learning that goes beyond knowledge.',copyright:'© 2026 SkillBridge. All rights reserved.',links:{Company:['About Us','Careers','Blog','Press'],Learning:['All Courses','Categories','Instructors','Certificates'],Support:['Help Center','Contact Us','Privacy Policy','Terms of Service']}}},

// //   fr:{dir:'ltr',nav:{courses:'Cours',about:'À propos',signin:'Connexion',register:'Commencer'},hero:{badge:"Plateforme #1 au Maroc",title:["Un apprentissage","qui va au-delà","du savoir"],subtitle:"Des compétences qui façonnent votre présent. Rejoignez 50 000+ apprenants.",cta:'Commencer gratuitement',cta2:'Explorer les cours'},stats:[{n:'50K+',l:'Étudiants actifs'},{n:'200+',l:'Cours experts'},{n:'150+',l:'Instructeurs'},{n:'45+',l:'Pays'}],categories:{title:'Explorer par catégorie',sub:'Trouvez le cours parfait pour vos objectifs',items:[{k:'Code',name:'Développement Web',count:'45 cours'},{k:'Mobile',name:'Dev Mobile',count:'28 cours'},{k:'Cloud',name:'Cloud Computing',count:'32 cours'},{k:'Data',name:'Science des données',count:'38 cours'},{k:'Design',name:'Design UX/UI',count:'22 cours'},{k:'Shield',name:'Cybersécurité',count:'18 cours'},{k:'TrendingUp',name:'Marketing digital',count:'25 cours'},{k:'Globe',name:'Langues',count:'30 cours'}]},how:{title:'Comment fonctionne SkillBridge',sub:'Votre voyage vers la maîtrise en 3 étapes simples',steps:[{k:'Search',t:'Découvrir',d:"Parcourez des centaines de cours animés par des experts dans tous les domaines."},{k:'BookOpen',t:'Apprendre',d:"Accédez aux cours n'importe où, n'importe quand."},{k:'Award',t:'Réussir',d:"Obtenez des certificats reconnus et faites avancer votre carrière."}]},featured:{title:'Cours les plus populaires',sub:'Sélectionnés par nos experts pédagogiques'},testimonials:{title:'Ce que disent nos étudiants',sub:"Des histoires vraies d'apprenants réels",items:[{name:'Amira K.',role:'Développeuse Web',text:"SkillBridge a complètement changé ma carrière. Les cours sont de niveau mondial!",av:'AK',stars:5},{name:'Youssef M.',role:'Analyste données',text:"La formation Data Science est incroyablement bien structurée. J'ai décroché mon emploi en 3 mois.",av:'YM',stars:5},{name:'Sofia R.',role:'Designer UX',text:"Plateforme magnifique, instructeurs brillants. Mes compétences ont atteint un nouveau niveau.",av:'SR',stars:5}]},about:{title:'À propos de SkillBridge',sub:"Notre mission est de rendre une éducation de qualité accessible à tous, partout.",body:"SkillBridge est né d'une conviction simple : une grande éducation ne devrait avoir aucune frontière.",values:['Contenu de qualité','Instructeurs experts','Apprentissage flexible','Communauté mondiale']},instructor:{title:'Partagez vos connaissances avec le monde',sub:"Devenez instructeur sur SkillBridge et touchez des milliers d'étudiants.",cta:'Commencer à enseigner',perks:['Rejoignez 150+ instructeurs','Gagnez selon votre planning','Développez votre marque','Outils pédagogiques']},faq:{title:'Questions fréquemment posées',sub:'Tout ce que vous devez savoir sur SkillBridge',items:[{q:'SkillBridge est-il gratuit?',a:'Vous pouvez accéder à de nombreux cours gratuits.'},{q:'Puis-je apprendre à mon rythme?',a:'Absolument! Tous les cours sont en autonomie.'},{q:'Obtiens-je un certificat?',a:"Oui! À la fin d'un cours, vous recevez un certificat numérique."},{q:'Comment devenir instructeur?',a:"Cliquez sur 'Enseigner sur SkillBridge' et suivez notre processus d'intégration."},{q:"La plateforme supporte-t-elle l'arabe?",a:"Oui! SkillBridge supporte pleinement EN, FR et AR avec RTL."}]},footer:{tagline:"Un apprentissage qui va au-delà du savoir.",copyright:'© 2026 SkillBridge. Tous droits réservés.',links:{Entreprise:['À propos','Carrières','Blog','Presse'],Apprentissage:['Tous les cours','Catégories','Instructeurs','Certificats'],Support:["Centre d'aide",'Contactez-nous','Confidentialité','Conditions']}}},

// //   ar:{dir:'rtl',nav:{courses:'الدورات',about:'من نحن',signin:'تسجيل الدخول',register:'ابدأ الآن'},hero:{badge:'منصة التعلم الأولى في المغرب',title:['تعلّم يتجاوز','حدود المعرفة'],subtitle:'مهارات تصنع حاضرك وتبني مستقبلك. انضم إلى أكثر من 50,000 متعلم.',cta:'ابدأ التعلم مجاناً',cta2:'استكشف الدورات'},stats:[{n:'+50K',l:'طالب نشط'},{n:'+200',l:'دورة متخصصة'},{n:'+150',l:'مدرب خبير'},{n:'+45',l:'دولة'}],categories:{title:'استكشف حسب الفئة',sub:'اعثر على الدورة المثالية لأهدافك',items:[{k:'Code',name:'تطوير الويب',count:'45 دورة'},{k:'Mobile',name:'تطوير الموبايل',count:'28 دورة'},{k:'Cloud',name:'الحوسبة السحابية',count:'32 دورة'},{k:'Data',name:'علم البيانات',count:'38 دورة'},{k:'Design',name:'تصميم UX/UI',count:'22 دورة'},{k:'Shield',name:'الأمن السيبراني',count:'18 دورة'},{k:'TrendingUp',name:'التسويق الرقمي',count:'25 دورة'},{k:'Globe',name:'اللغات',count:'30 دورة'}]},how:{title:'كيف تعمل منصة SkillBridge',sub:'رحلتك نحو الإتقان في 3 خطوات بسيطة',steps:[{k:'Search',t:'اكتشف',d:'تصفح مئات الدورات التي يقودها خبراء في جميع المجالات.'},{k:'BookOpen',t:'تعلّم',d:'الوصول إلى الدروس في أي وقت وأي مكان وبوتيرتك الخاصة.'},{k:'Award',t:'أنجز',d:'أكمل الدورات، احصل على الشهادات، وطور مسيرتك المهنية.'}]},featured:{title:'الدورات الأكثر شعبية',sub:'اختارها خبراء التعلم لدينا'},testimonials:{title:'ماذا يقول طلابنا',sub:'قصص حقيقية من متعلمين حقيقيين',items:[{name:'أميرة ك.',role:'مطورة ويب',text:'غيّرت SkillBridge مسار حياتي المهنية بالكامل. الدورات عالمية المستوى!',av:'AK',stars:5},{name:'يوسف م.',role:'محلل بيانات',text:'مسار علم البيانات منظم بشكل رائع. حصلت على وظيفة أحلامي في 3 أشهر.',av:'YM',stars:5},{name:'صوفيا ر.',role:'مصممة UX',text:'منصة رائعة ومدربون متميزون. وصلت مهاراتي في التصميم لمستوى جديد.',av:'SR',stars:5}]},about:{title:'عن SkillBridge',sub:'مهمتنا هي جعل التعليم الجيد متاحاً للجميع.',body:'وُلدت SkillBridge من اعتقاد بسيط: التعليم العظيم لا ينبغي أن تكون له حدود. نربط المدربين المتحمسين بالمتعلمين الطموحين في المغرب وخارجه.',values:['محتوى عالي الجودة','مدربون خبراء','تعلم مرن','مجتمع عالمي']},instructor:{title:'شارك معرفتك مع العالم',sub:'كن مدرباً على SkillBridge وصل إلى آلاف الطلاب.',cta:'ابدأ التدريس اليوم',perks:['انضم إلى 150+ مدرب','اكسب وفق جدولك','ابنِ علامتك الشخصية','أدوات التدريس']},faq:{title:'الأسئلة الشائعة',sub:'كل ما تحتاج معرفته عن SkillBridge',items:[{q:'هل SkillBridge مجانية؟',a:'يمكنك الوصول إلى العديد من الدورات المجانية.'},{q:'هل يمكنني التعلم بوتيرتي؟',a:'بالطبع! جميع الدورات ذاتية الوتيرة.'},{q:'هل أحصل على شهادة؟',a:'نعم! عند إتمام دورة، تحصل على شهادة رقمية قابلة للتحقق.'},{q:'كيف أصبح مدرباً؟',a:'انقر على "ابدأ التدريس" واتبع عملية الانضمام البسيطة.'},{q:'هل المنصة متاحة بالعربية؟',a:'نعم! تدعم SkillBridge الإنجليزية والفرنسية والعربية مع RTL كامل.'}]},footer:{tagline:'تعلّم يتجاوز حدود المعرفة.',copyright:'© 2026 SkillBridge. جميع الحقوق محفوظة.',links:{'الشركة':['من نحن','وظائف','مدونة','صحافة'],'التعلم':['جميع الدورات','الفئات','المدربون','الشهادات'],'الدعم':['مركز المساعدة','تواصل معنا','الخصوصية','الشروط']}}}
// // };

// // const MOCK_COURSES = [
// //   {k:'Globe',  title:'Complete French Beginner Course', cat:'Languages',       dur:'20 hrs',instructor:'Dr. Lefevre', accent:'#B4D3D9',bg:'#1A3263'},
// //   {k:'Code',   title:'Laravel Backend Masterclass',     cat:'Web Development', dur:'30 hrs',instructor:'Prof. Hassan',accent:'#7AB8C8',bg:'#162B55'},
// //   {k:'Data',   title:'Python for Data Science',         cat:'Data Science',    dur:'45 hrs',instructor:'Dr. Amrani',  accent:'#B4D3D9',bg:'#0E2048'},
// // ];
// // const VAL_ICONS = ['Target','Users','Zap','Globe'];

// // // ─── LIVE HERO CARD ──────────────────────────────────────
// // function LiveHeroCard({lang}) {
// //   const [count, setCount] = useState(1247);
// //   const [pulse, setPulse] = useState(false);
// //   const [activeIdx, setActiveIdx] = useState(0);
// //   const joiners = [
// //     {name:'Fatima E.',course:'Laravel',av:'FE',c:'#2A5298'},
// //     {name:'Karim A.',course:'Python',av:'KA',c:'#1A3263'},
// //     {name:'Nour M.',course:'UX/UI',av:'NM',c:'#3D7FC4'},
// //   ];
// //   useEffect(()=>{
// //     const t=setInterval(()=>{
// //       setCount(c=>c+Math.floor(Math.random()*3)+1);
// //       setPulse(true); setTimeout(()=>setPulse(false),600);
// //       setActiveIdx(i=>(i+1)%3);
// //     },2800);
// //     return ()=>clearInterval(t);
// //   },[]);
// //   const lbl={en:{live:'Live',studying:'students studying right now',joined:'just joined',active:'Active Courses',rating:'Avg. Rating',done:'Done Today',top:'Top Course',topN:'Laravel Masterclass'},fr:{live:'En direct',studying:'étudiants en ce moment',joined:'vient de rejoindre',active:'Cours actifs',rating:'Note moyenne',done:"Terminés auj.",top:'Cours tendance',topN:'Laravel Masterclass'},ar:{live:'مباشر',studying:'طالب يدرس الآن',joined:'انضم للتو',active:'دورات نشطة',rating:'التقييم',done:'إتمام اليوم',top:'الدورة الرائجة',topN:'Laravel Masterclass'}}[lang]||{};
// //   return (
// //     <div style={{background:'rgba(255,255,255,0.07)',backdropFilter:'blur(24px)',border:'1px solid rgba(180,211,217,0.2)',borderRadius:24,padding:28,position:'relative'}}>
// //       <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:20}}>
// //         <div style={{width:10,height:10,borderRadius:'50%',background:'#4ADE80',boxShadow:'0 0 0 4px rgba(74,222,128,.2)',animation:'livePulse 1.5s ease-in-out infinite'}}/>
// //         <span style={{color:'#4ADE80',fontWeight:700,fontSize:'.75rem',letterSpacing:'0.1em',textTransform:'uppercase'}}>{lbl.live}</span>
// //       </div>
// //       <div style={{marginBottom:22}}>
// //         <div style={{fontFamily:"'Playfair Display',serif",fontSize:'3rem',fontWeight:900,color:'#fff',transition:'transform .2s',transform:pulse?'scale(1.05)':'scale(1)',lineHeight:1}}>{count.toLocaleString()}</div>
// //         <div style={{color:'rgba(180,211,217,.75)',fontSize:'.86rem',marginTop:4,fontWeight:500}}>{lbl.studying}</div>
// //       </div>
// //       <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginBottom:20}}>
// //         {[{v:'200+',l:lbl.active},{v:'4.9',l:lbl.rating},{v:'38',l:lbl.done}].map((s,i)=>(
// //           <div key={i} style={{background:'rgba(255,255,255,0.06)',borderRadius:10,padding:'10px 6px',textAlign:'center',border:'1px solid rgba(180,211,217,0.12)'}}>
// //             <div style={{color:'#B4D3D9',fontWeight:800,fontSize:'.95rem'}}>{s.v}</div>
// //             <div style={{color:'rgba(255,255,255,.42)',fontSize:'.65rem',marginTop:2,fontWeight:500}}>{s.l}</div>
// //           </div>
// //         ))}
// //       </div>
// //       <div style={{borderTop:'1px solid rgba(180,211,217,0.1)',paddingTop:14,marginBottom:14}}>
// //         {joiners.map((s,i)=>(
// //           <div key={i} style={{display:'flex',alignItems:'center',gap:10,marginBottom:9,opacity:i===activeIdx?1:0.45,transform:i===activeIdx?'translateX(0)':'translateX(-6px)',transition:'all .5s'}}>
// //             <div style={{width:30,height:30,borderRadius:'50%',background:s.c,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontSize:'.68rem',fontWeight:700,flexShrink:0,border:'2px solid rgba(180,211,217,0.2)'}}>{s.av}</div>
// //             <div style={{flex:1,minWidth:0}}>
// //               <span style={{color:'#fff',fontWeight:600,fontSize:'.8rem'}}>{s.name} </span>
// //               <span style={{color:'rgba(180,211,217,.55)',fontSize:'.76rem'}}>{lbl.joined} · {s.course}</span>
// //             </div>
// //             {i===activeIdx&&<div style={{width:6,height:6,borderRadius:'50%',background:'#4ADE80',flexShrink:0}}/>}
// //           </div>
// //         ))}
// //       </div>
// //       <div style={{background:'linear-gradient(90deg,rgba(42,82,152,.28),rgba(26,50,99,.2))',borderRadius:12,padding:'10px 14px',display:'flex',alignItems:'center',gap:10,border:'1px solid rgba(180,211,217,.15)'}}>
// //         <div style={{width:30,height:30,borderRadius:8,background:'linear-gradient(135deg,#1A3263,#3D7FC4)',display:'flex',alignItems:'center',justifyContent:'center'}}>
// //           <Icon.Award s={15} c="#B4D3D9"/>
// //         </div>
// //         <div>
// //           <div style={{color:'rgba(255,255,255,.45)',fontSize:'.66rem',fontWeight:600}}>{lbl.top}</div>
// //           <div style={{color:'#fff',fontSize:'.8rem',fontWeight:700}}>{lbl.topN}</div>
// //         </div>
// //         <div style={{marginLeft:'auto',display:'flex',gap:1}}>{[...Array(5)].map((_,i)=><Icon.Star key={i} s={11} c="#F59E0B"/>)}</div>
// //       </div>
// //       <div style={{position:'absolute',top:-18,right:-18,background:'linear-gradient(135deg,#F59E0B,#EF4444)',color:'#fff',borderRadius:14,padding:'10px 16px',fontWeight:800,fontSize:'.78rem',boxShadow:'0 8px 28px rgba(245,158,11,.45)',display:'flex',alignItems:'center',gap:6}}>
// //         <Icon.Award s={14} c="#fff"/>
// //         {lang==='ar'?'شهادة جديدة!':lang==='fr'?'Nouveau Certificat!':'New Certificate!'}
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── GLOBAL CSS ──────────────────────────────────────────
// // const CSS=`
// // @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');
// // *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
// // .sb-reveal{opacity:0;transform:translateY(28px);transition:opacity .65s ease,transform .65s ease}
// // .sb-reveal.sb-visible{opacity:1;transform:translateY(0)}
// // .sb-d1{transition-delay:.08s!important}.sb-d2{transition-delay:.18s!important}
// // .sb-d3{transition-delay:.28s!important}.sb-d4{transition-delay:.38s!important}
// // @keyframes floatA{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-20px) rotate(3deg)}}
// // @keyframes floatB{0%,100%{transform:translateY(0)}50%{transform:translateY(14px)}}
// // @keyframes heroIn{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}
// // @keyframes livePulse{0%,100%{box-shadow:0 0 0 3px rgba(74,222,128,.2)}50%{box-shadow:0 0 0 8px rgba(74,222,128,.04)}}
// // .fa{animation:floatA 7s ease-in-out infinite}.fb{animation:floatB 9s ease-in-out infinite}
// // .display{font-family:'Playfair Display',serif;font-weight:900}
// // .section-title{font-family:'Playfair Display',serif;font-size:clamp(1.8rem,4vw,2.7rem);font-weight:700;color:#0E1F3D;margin-bottom:10px}
// // .section-sub{color:#4A6FA5;font-size:1rem;margin-bottom:44px}
// // .grad-text{background:linear-gradient(135deg,#B4D3D9,#7AB8C8,#3D7FC4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
// // .btn-p{background:linear-gradient(135deg,#1A3263,#2A5298,#3D7FC4);color:#fff;padding:14px 32px;border-radius:50px;border:none;font-size:1rem;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block;transition:transform .2s,box-shadow .2s;box-shadow:0 4px 20px rgba(26,50,99,.35);font-family:'DM Sans',sans-serif}
// // .btn-p:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(26,50,99,.5)}
// // .btn-g{background:rgba(255,255,255,.1);backdrop-filter:blur(10px);color:#fff;padding:14px 32px;border-radius:50px;border:2px solid rgba(180,211,217,.4);font-size:1rem;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block;transition:all .2s;font-family:'DM Sans',sans-serif}
// // .btn-g:hover{background:rgba(255,255,255,.18);transform:translateY(-2px)}
// // .cat-card{background:#fff;border-radius:16px;padding:26px 18px;text-align:center;cursor:pointer;transition:all .3s;border:2px solid transparent;box-shadow:0 2px 12px rgba(26,50,99,.06)}
// // .cat-card:hover{transform:translateY(-6px);border-color:#3D7FC4;box-shadow:0 12px 34px rgba(26,50,99,.14)}
// // .course-card{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 20px rgba(26,50,99,.08);transition:all .3s}
// // .course-card:hover{transform:translateY(-7px);box-shadow:0 20px 48px rgba(26,50,99,.15)}
// // .test-card{background:#fff;border-radius:20px;padding:30px;box-shadow:0 4px 18px rgba(26,50,99,.06);border:1px solid #EAF2F8;transition:all .3s}
// // .test-card:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(26,50,99,.11)}
// // .faq-item{background:#fff;border-radius:12px;margin-bottom:12px;overflow:hidden;border:2px solid #EAF2F8;transition:border-color .25s;cursor:pointer}
// // .faq-item:hover{border-color:#3D7FC4}
// // .faq-item.open{border-color:#1A3263}
// // .nav-a{color:rgba(255,255,255,.82);text-decoration:none;font-weight:600;transition:color .2s;font-size:.92rem;font-family:'DM Sans',sans-serif}
// // .nav-a:hover{color:#B4D3D9}
// // .step-line{width:60px;height:2px;flex-shrink:0;background:linear-gradient(90deg,#1A3263,#B4D3D9)}
// // @media(max-width:900px){.hero-grid{grid-template-columns:1fr!important}.about-grid{grid-template-columns:1fr!important}.stat-grid{grid-template-columns:repeat(2,1fr)!important}.step-line{display:none}.hero-visual{display:none}.foot-grid{grid-template-columns:1fr 1fr!important}}
// // @media(max-width:600px){.hide-mob{display:none!important}.stat-grid{grid-template-columns:1fr 1fr}.foot-grid{grid-template-columns:1fr!important}.cat-grid{grid-template-columns:repeat(2,1fr)!important}}
// // @media(min-width:601px){.show-mob{display:none!important}}
// // `;

// // // ─── MAIN COMPONENT ──────────────────────────────────────
// // export default function HomePage() {
// //   const [lang,setLang]=useState('en');
// //   const [menuOpen,setMenuOpen]=useState(false);
// //   const [scrolled,setScrolled]=useState(false);
// //   const [openFaq,setOpenFaq]=useState(null);
// //   const t=T[lang];

// //   useEffect(()=>{
// //     const id='sb-global';
// //     if(!document.getElementById(id)){const el=document.createElement('style');el.id=id;el.textContent=CSS;document.head.appendChild(el);}
// //   },[]);

// //   useEffect(()=>{
// //     const fn=()=>setScrolled(window.scrollY>50);
// //     window.addEventListener('scroll',fn);return()=>window.removeEventListener('scroll',fn);
// //   },[]);

// //   useEffect(()=>{
// //     const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('sb-visible');}),{threshold:0.1});
// //     document.querySelectorAll('.sb-reveal').forEach(el=>io.observe(el));
// //     return()=>io.disconnect();
// //   },[lang]);

// //   const cl=f=>lang==='ar'?{instructor:'المدرب',view:'عرض الدورة'}[f]:lang==='fr'?{instructor:'Instructeur',view:'Voir le cours'}[f]:{instructor:'Instructor',view:'View Course'}[f];

// //   return (
// //     <div dir={t.dir} style={{fontFamily:"'DM Sans',sans-serif",color:'#0E1F3D',background:'#F4F8FB'}}>

// //       {/* ── NAVBAR ── */}
// //       <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:1000,background:scrolled?'rgba(14,31,61,0.96)':'transparent',backdropFilter:scrolled?'blur(20px)':'none',transition:'all .4s ease',boxShadow:scrolled?'0 4px 24px rgba(14,31,61,.3)':'none'}}>
// //         <div style={{maxWidth:1200,margin:'0 auto',padding:'0 5%',display:'flex',alignItems:'center',justifyContent:'space-between',height:70}}>
// //           <Link to="/" style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10}}>
// //             <div style={{width:38,height:38,background:'linear-gradient(135deg,#1A3263,#3D7FC4)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center'}}>
// //               <Icon.GradCap s={20} c="#B4D3D9"/>
// //             </div>
// //             <span style={{fontFamily:"'Playfair Display',serif",fontSize:'1.35rem',fontWeight:700,color:'#fff'}}>SkillBridge</span>
// //           </Link>
// //           <div className="hide-mob" style={{display:'flex',gap:28,alignItems:'center'}}>
// //             <a href="#categories" className="nav-a">{t.nav.courses}</a>
// //             <a href="#about" className="nav-a">{t.nav.about}</a>
// //             <div style={{display:'flex',gap:3,background:'rgba(180,211,217,.1)',borderRadius:30,padding:4}}>
// //               {['en','fr','ar'].map(l=>(
// //                 <button key={l} onClick={()=>setLang(l)} style={{padding:'4px 12px',borderRadius:20,border:'none',cursor:'pointer',fontWeight:700,fontSize:12,transition:'all .2s',background:lang===l?'#B4D3D9':'transparent',color:lang===l?'#1A3263':'rgba(255,255,255,.6)',fontFamily:"'DM Sans',sans-serif"}}>{l.toUpperCase()}</button>
// //               ))}
// //             </div>
// //             <Link to="/login" style={{textDecoration:'none',padding:'8px 20px',border:'1.5px solid rgba(180,211,217,.35)',borderRadius:30,color:'#fff',fontWeight:600,fontSize:'.88rem',transition:'all .2s'}}
// //               onMouseEnter={e=>{e.currentTarget.style.borderColor='#B4D3D9';e.currentTarget.style.background='rgba(180,211,217,.1)'}}
// //               onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(180,211,217,.35)';e.currentTarget.style.background='transparent'}}
// //             >{t.nav.signin}</Link>
// //             <Link to="/register" style={{textDecoration:'none'}}>
// //               <button className="btn-p" style={{padding:'10px 22px',fontSize:'.88rem'}}>{t.nav.register}</button>
// //             </Link>
// //           </div>
// //           <button className="show-mob" onClick={()=>setMenuOpen(!menuOpen)} style={{background:'none',border:'none',cursor:'pointer',color:'#fff',fontSize:'1.5rem',lineHeight:1}}>{menuOpen?'✕':'☰'}</button>
// //         </div>
// //         {menuOpen&&(
// //           <div style={{background:'rgba(14,31,61,.97)',padding:'16px 5% 24px',display:'flex',flexDirection:'column',gap:14}}>
// //             <a href="#categories" className="nav-a" onClick={()=>setMenuOpen(false)}>{t.nav.courses}</a>
// //             <a href="#about" className="nav-a" onClick={()=>setMenuOpen(false)}>{t.nav.about}</a>
// //             <div style={{display:'flex',gap:6}}>
// //               {['en','fr','ar'].map(l=><button key={l} onClick={()=>{setLang(l);setMenuOpen(false)}} style={{padding:'6px 14px',borderRadius:20,border:'none',cursor:'pointer',fontWeight:700,background:lang===l?'#3D7FC4':'rgba(180,211,217,.15)',color:'#fff',fontFamily:"'DM Sans',sans-serif"}}>{l.toUpperCase()}</button>)}
// //             </div>
// //             <Link to="/login" className="nav-a" onClick={()=>setMenuOpen(false)}>{t.nav.signin}</Link>
// //             <Link to="/register" style={{textDecoration:'none'}} onClick={()=>setMenuOpen(false)}><button className="btn-p">{t.nav.register}</button></Link>
// //           </div>
// //         )}
// //       </nav>

// //       {/* ── HERO ── */}
// //       <section style={{minHeight:'100vh',background:'linear-gradient(150deg,#0E1F3D 0%,#1A3263 38%,#2A5298 68%,#1A3263 100%)',position:'relative',overflow:'hidden',display:'flex',alignItems:'center',padding:'100px 5% 60px'}}>
// //         <div style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
// //           <div className="fa" style={{position:'absolute',top:'6%',left:'2%',width:340,height:340,background:'radial-gradient(circle,rgba(61,127,196,.2) 0%,transparent 70%)',borderRadius:'50%'}}/>
// //           <div className="fb" style={{position:'absolute',top:'20%',right:'4%',width:240,height:240,background:'radial-gradient(circle,rgba(180,211,217,.12) 0%,transparent 70%)',borderRadius:'50%'}}/>
// //           <div className="fa" style={{position:'absolute',bottom:'10%',left:'20%',width:180,height:180,background:'radial-gradient(circle,rgba(42,82,152,.22) 0%,transparent 70%)',borderRadius:'50%',animationDelay:'-3s'}}/>
// //           <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(rgba(180,211,217,.05) 1px,transparent 1px)',backgroundSize:'48px 48px'}}/>
// //           <div style={{position:'absolute',top:0,right:'30%',width:'1px',height:'100%',background:'linear-gradient(180deg,transparent,rgba(180,211,217,.1),transparent)',transform:'rotate(15deg)',transformOrigin:'top'}}/>
// //         </div>
// //         <div className="hero-grid" style={{maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center',width:'100%',position:'relative'}}>
// //           <div>
// //             <div style={{animation:'heroIn 1s ease 0s both',display:'inline-flex',alignItems:'center',gap:8,background:'rgba(180,211,217,.1)',border:'1px solid rgba(180,211,217,.22)',borderRadius:30,padding:'8px 18px',marginBottom:28}}>
// //               <div style={{width:7,height:7,borderRadius:'50%',background:'#4ADE80'}}/>
// //               <span style={{fontSize:'.79rem',color:'#B4D3D9',fontWeight:700}}>{t.hero.badge}</span>
// //             </div>
// //             <h1 className="display" style={{fontSize:'clamp(2.4rem,5.5vw,4.8rem)',lineHeight:1.08,color:'#fff',animation:'heroIn 1s ease .2s both'}}>
// //               {t.hero.title.map((line,i)=>(
// //                 <span key={i} style={{display:'block'}}>
// //                   {i===t.hero.title.length-1?<span className="grad-text">{line}</span>:line}
// //                 </span>
// //               ))}
// //             </h1>
// //             <p style={{color:'rgba(180,211,217,.82)',fontSize:'1.04rem',lineHeight:1.78,marginTop:24,marginBottom:40,maxWidth:480,animation:'heroIn 1s ease .45s both'}}>{t.hero.subtitle}</p>
// //             <div style={{display:'flex',gap:14,flexWrap:'wrap',animation:'heroIn 1s ease .7s both'}}>
// //               <Link to="/register" className="btn-p">{t.hero.cta}</Link>
// //               <a href="#featured" className="btn-g">{t.hero.cta2} →</a>
// //             </div>
// //             <div style={{display:'flex',gap:32,marginTop:50,flexWrap:'wrap',animation:'heroIn 1s ease .95s both'}}>
// //               {t.stats.slice(0,3).map((s,i)=>(
// //                 <div key={i}>
// //                   <div className="display" style={{fontSize:'1.85rem',color:'#fff'}}>{s.n}</div>
// //                   <div style={{fontSize:'.75rem',color:'rgba(180,211,217,.58)',fontWeight:600}}>{s.l}</div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //           <div className="hero-visual" style={{animation:'heroIn 1s ease .5s both'}}>
// //             <LiveHeroCard lang={lang}/>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── STATS BAND ── */}
// //       <section style={{background:'linear-gradient(135deg,#1A3263,#2A5298)',padding:'52px 5%'}}>
// //         <div className="stat-grid" style={{maxWidth:1000,margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:18}}>
// //           {t.stats.map((s,i)=>(
// //             <div key={i} className="sb-reveal" style={{background:'rgba(180,211,217,.1)',backdropFilter:'blur(10px)',border:'1px solid rgba(180,211,217,.16)',borderRadius:16,padding:'20px 18px',textAlign:'center',transitionDelay:`${i*.07}s`}}>
// //               <div className="display" style={{fontSize:'2rem',color:'#fff'}}>{s.n}</div>
// //               <div style={{color:'rgba(180,211,217,.75)',fontSize:'.84rem',fontWeight:600,marginTop:4}}>{s.l}</div>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ── CATEGORIES ── */}
// //       <section id="categories" style={{padding:'80px 5%',background:'#F4F8FB'}}>
// //         <div style={{maxWidth:1200,margin:'0 auto'}}>
// //           <div className="sb-reveal" style={{textAlign:'center'}}><h2 className="section-title">{t.categories.title}</h2><p className="section-sub">{t.categories.sub}</p></div>
// //           <div className="cat-grid" style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16}}>
// //             {t.categories.items.map((c,i)=>(
// //               <div key={i} className={`cat-card sb-reveal sb-d${(i%4)+1}`} style={{transitionDelay:`${i*.05}s`}}>
// //                 <div style={{width:50,height:50,background:'linear-gradient(135deg,#EAF2F8,#D4E8EF)',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px'}}>
// //                   <CIcon k={c.k} s={24} c="#1A3263"/>
// //                 </div>
// //                 <div style={{fontWeight:700,color:'#0E1F3D',fontSize:'.9rem',marginBottom:4}}>{c.name}</div>
// //                 <div style={{color:'#3D7FC4',fontSize:'.74rem',fontWeight:600}}>{c.count}</div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── HOW IT WORKS ── */}
// //       <section style={{background:'#fff',padding:'80px 5%'}}>
// //         <div style={{maxWidth:1000,margin:'0 auto'}}>
// //           <div className="sb-reveal" style={{textAlign:'center'}}><h2 className="section-title">{t.how.title}</h2><p className="section-sub">{t.how.sub}</p></div>
// //           <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:16,flexWrap:'wrap'}}>
// //             {t.how.steps.map((step,i)=>(
// //               <React.Fragment key={i}>
// //                 <div className={`sb-reveal sb-d${i+1}`} style={{textAlign:'center',maxWidth:260,flex:'1 1 200px'}}>
// //                   <div style={{width:74,height:74,background:'linear-gradient(135deg,#1A3263,#3D7FC4)',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 18px',boxShadow:'0 8px 28px rgba(26,50,99,.26)'}}>
// //                     <CIcon k={step.k} s={32} c="#B4D3D9"/>
// //                   </div>
// //                   <div style={{background:'#F4F8FB',borderRadius:16,padding:22,border:'1px solid #EAF2F8'}}>
// //                     <div style={{fontFamily:"'Playfair Display',serif",fontSize:'1.08rem',fontWeight:700,color:'#0E1F3D',marginBottom:10}}>{step.t}</div>
// //                     <p style={{color:'#4A6FA5',fontSize:'.86rem',lineHeight:1.68}}>{step.d}</p>
// //                     <div style={{width:26,height:26,background:'linear-gradient(135deg,#1A3263,#3D7FC4)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800,fontSize:'.78rem',margin:'-13px auto 0',position:'relative'}}>{i+1}</div>
// //                   </div>
// //                 </div>
// //                 {i<t.how.steps.length-1&&<div className="step-line"/>}
// //               </React.Fragment>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── FEATURED COURSES ── */}
// //       <section id="featured" style={{padding:'80px 5%',background:'#F4F8FB'}}>
// //         <div style={{maxWidth:1200,margin:'0 auto'}}>
// //           <div className="sb-reveal" style={{textAlign:'center'}}><h2 className="section-title">{t.featured.title}</h2><p className="section-sub">{t.featured.sub}</p></div>
// //           <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))',gap:24}}>
// //             {MOCK_COURSES.map((course,i)=>(
// //               <div key={i} className={`course-card sb-reveal sb-d${i+1}`}>
// //                 <div style={{height:175,background:`linear-gradient(135deg,${course.bg},${course.accent}22)`,display:'flex',alignItems:'center',justifyContent:'center',position:'relative',borderBottom:'1px solid #EAF2F8'}}>
// //                   <div style={{width:70,height:70,background:'rgba(255,255,255,.09)',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(10px)',border:'1px solid rgba(255,255,255,.14)'}}>
// //                     <CIcon k={course.k} s={36} c={course.accent}/>
// //                   </div>
// //                   <span style={{position:'absolute',top:12,left:12,background:'#F59E0B',color:'#fff',borderRadius:20,padding:'4px 12px',fontSize:'.68rem',fontWeight:800}}>Bestseller</span>
// //                   <span style={{position:'absolute',top:12,right:12,background:'rgba(14,31,61,.4)',backdropFilter:'blur(8px)',color:'#B4D3D9',borderRadius:20,padding:'4px 12px',fontSize:'.68rem',fontWeight:600}}>{course.cat}</span>
// //                 </div>
// //                 <div style={{padding:22}}>
// //                   <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.02rem',fontWeight:700,color:'#0E1F3D',marginBottom:8}}>{course.title}</h3>
// //                   <p style={{color:'#9AAFC4',fontSize:'.8rem',marginBottom:16}}>{cl('instructor')}: {course.instructor}</p>
// //                   <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
// //                     <span style={{color:'#3D7FC4',fontWeight:700,fontSize:'.84rem',display:'flex',alignItems:'center',gap:5}}>
// //                       <Icon.Clock s={14} c="#3D7FC4"/> {course.dur}
// //                     </span>
// //                     <Link to="/register" style={{textDecoration:'none'}}><button className="btn-p" style={{padding:'9px 18px',fontSize:'.78rem'}}>{cl('view')}</button></Link>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── TESTIMONIALS ── */}
// //       <section style={{background:'linear-gradient(135deg,#EAF2F8,#F4F8FB)',padding:'80px 5%'}}>
// //         <div style={{maxWidth:1100,margin:'0 auto'}}>
// //           <div className="sb-reveal" style={{textAlign:'center'}}><h2 className="section-title">{t.testimonials.title}</h2><p className="section-sub">{t.testimonials.sub}</p></div>
// //           <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(285px,1fr))',gap:24}}>
// //             {t.testimonials.items.map((item,i)=>(
// //               <div key={i} className={`test-card sb-reveal sb-d${i+1}`}>
// //                 <div style={{display:'flex',gap:2,marginBottom:16}}>{[...Array(item.stars)].map((_,s)=><Icon.Star key={s} s={14} c="#F59E0B"/>)}</div>
// //                 <p style={{color:'#4A6FA5',lineHeight:1.74,marginBottom:22,fontSize:'.91rem',fontStyle:'italic'}}>"{item.text}"</p>
// //                 <div style={{display:'flex',alignItems:'center',gap:12}}>
// //                   <div style={{width:42,height:42,background:'linear-gradient(135deg,#1A3263,#3D7FC4)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,fontSize:'.78rem'}}>{item.av}</div>
// //                   <div>
// //                     <div style={{fontWeight:700,color:'#0E1F3D'}}>{item.name}</div>
// //                     <div style={{color:'#3D7FC4',fontSize:'.76rem',fontWeight:600}}>{item.role}</div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── ABOUT ── */}
// //       <section id="about" style={{padding:'80px 5%',background:'#fff'}}>
// //         <div className="about-grid" style={{maxWidth:1100,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:60,alignItems:'center'}}>
// //           <div className="sb-reveal">
// //             <h2 className="section-title">{t.about.title}</h2>
// //             <p style={{fontSize:'1rem',color:'#3D7FC4',fontWeight:600,marginBottom:14}}>{t.about.sub}</p>
// //             <p style={{color:'#4A6FA5',lineHeight:1.82,marginBottom:32}}>{t.about.body}</p>
// //             <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:11}}>
// //               {t.about.values.map((v,i)=>(
// //                 <div key={i} style={{background:'#F4F8FB',borderRadius:12,padding:'13px 16px',color:'#0E1F3D',fontWeight:600,fontSize:'.87rem',border:'1px solid #D4E8EF',display:'flex',alignItems:'center',gap:10}}>
// //                   <div style={{width:28,height:28,background:'linear-gradient(135deg,#1A3263,#3D7FC4)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
// //                     <CIcon k={VAL_ICONS[i]} s={14} c="#B4D3D9"/>
// //                   </div>
// //                   {v}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //           <div className="sb-reveal sb-d2">
// //             <div style={{background:'linear-gradient(135deg,#1A3263,#2A5298)',borderRadius:24,padding:42,color:'#fff',position:'relative',overflow:'hidden'}}>
// //               <div style={{position:'absolute',top:-30,right:-30,width:150,height:150,background:'rgba(180,211,217,.06)',borderRadius:'50%'}}/>
// //               <div style={{position:'absolute',bottom:-20,left:-20,width:100,height:100,background:'rgba(61,127,196,.18)',borderRadius:'50%'}}/>
// //               <div style={{width:50,height:50,background:'rgba(180,211,217,.14)',border:'1px solid rgba(180,211,217,.22)',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:20}}>
// //                 <Icon.Globe s={26} c="#B4D3D9"/>
// //               </div>
// //               <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'1.42rem',marginBottom:14}}>
// //                 {lang==='ar'?'مهمتنا':lang==='fr'?'Notre Mission':'Our Mission'}
// //               </h3>
// //               <p style={{color:'rgba(180,211,217,.8)',lineHeight:1.74,marginBottom:24}}>
// //                 {lang==='ar'?'تمكين كل متعلم بالمهارات اللازمة للازدهار في العصر الرقمي.':lang==='fr'?"Doter chaque apprenant des compétences nécessaires pour prospérer à l'ère numérique.":'Empowering every learner with the skills to thrive in the digital age.'}
// //               </p>
// //               {[lang==='ar'?'مقرها في المغرب':lang==='fr'?'Basé au Maroc':'Based in Morocco',lang==='ar'?'انتشار عالمي':lang==='fr'?'Portée mondiale':'Global Reach',lang==='ar'?'محتوى عالمي المستوى':lang==='fr'?'Contenu de classe mondiale':'World-Class Content'].map((item,i)=>(
// //                 <div key={i} style={{display:'flex',alignItems:'center',gap:10,color:'rgba(180,211,217,.75)',fontSize:'.87rem',fontWeight:600,marginBottom:10}}>
// //                   <div style={{width:20,height:20,borderRadius:'50%',background:'rgba(74,222,128,.15)',border:'1px solid rgba(74,222,128,.35)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
// //                     <Icon.Check s={11} c="#4ADE80"/>
// //                   </div>
// //                   {item}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ── BECOME INSTRUCTOR ── */}
// //       <section style={{background:'linear-gradient(150deg,#0E1F3D,#1A3263)',padding:'80px 5%'}}>
// //         <div style={{maxWidth:900,margin:'0 auto',textAlign:'center'}}>
// //           <div className="sb-reveal" style={{width:70,height:70,background:'rgba(180,211,217,.1)',border:'1px solid rgba(180,211,217,.22)',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 22px'}}>
// //             <Icon.Users s={34} c="#B4D3D9"/>
// //           </div>
// //           <h2 className="sb-reveal section-title sb-d1" style={{color:'#fff'}}>{t.instructor.title}</h2>
// //           <p className="sb-reveal sb-d2" style={{color:'rgba(180,211,217,.7)',fontSize:'1.03rem',marginBottom:40}}>{t.instructor.sub}</p>
// //           <div className="sb-reveal sb-d3" style={{display:'flex',justifyContent:'center',gap:22,flexWrap:'wrap',marginBottom:44}}>
// //             {t.instructor.perks.map((perk,i)=>(
// //               <div key={i} style={{display:'flex',alignItems:'center',gap:8,color:'rgba(180,211,217,.85)',fontSize:'.9rem',fontWeight:600}}>
// //                 <div style={{width:20,height:20,borderRadius:'50%',background:'rgba(61,127,196,.3)',display:'flex',alignItems:'center',justifyContent:'center'}}>
// //                   <Icon.Check s={11} c="#B4D3D9"/>
// //                 </div>
// //                 {perk}
// //               </div>
// //             ))}
// //           </div>
// //           <Link to="/register" style={{textDecoration:'none'}}>
// //             <button className="btn-p" style={{fontSize:'1rem',padding:'16px 44px'}}>{t.instructor.cta} →</button>
// //           </Link>
// //         </div>
// //       </section>

// //       {/* ── FAQ ── */}
// //       <section style={{padding:'80px 5%',background:'#F4F8FB'}}>
// //         <div style={{maxWidth:780,margin:'0 auto'}}>
// //           <div className="sb-reveal" style={{textAlign:'center'}}><h2 className="section-title">{t.faq.title}</h2><p className="section-sub">{t.faq.sub}</p></div>
// //           {t.faq.items.map((item,i)=>(
// //             <div key={i} className={`faq-item sb-reveal${openFaq===i?' open':''}`} style={{transitionDelay:`${i*.04}s`}} onClick={()=>setOpenFaq(openFaq===i?null:i)}>
// //               <div style={{padding:'19px 22px',display:'flex',justifyContent:'space-between',alignItems:'center',gap:14}}>
// //                 <span style={{fontWeight:700,color:'#0E1F3D',fontSize:'.93rem'}}>{item.q}</span>
// //                 <div style={{flexShrink:0,transform:openFaq===i?'rotate(180deg)':'none',transition:'transform .3s'}}>
// //                   <Icon.ChevronDown s={18} c="#3D7FC4"/>
// //                 </div>
// //               </div>
// //               {openFaq===i&&(
// //                 <div style={{padding:'0 22px 18px',color:'#4A6FA5',lineHeight:1.74,fontSize:'.89rem',borderTop:'1px solid #EAF2F8'}}>{item.a}</div>
// //               )}
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ── FOOTER ── */}
// //       <footer style={{background:'linear-gradient(135deg,#0E1F3D 0%,#1A3263 50%,#0E1F3D 100%)',padding:'58px 5% 28px',color:'#fff'}}>
// //         <div style={{maxWidth:1200,margin:'0 auto'}}>
// //           <div className="foot-grid" style={{display:'grid',gridTemplateColumns:'1.6fr repeat(3,1fr)',gap:42,marginBottom:42}}>
// //             <div>
// //               <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}>
// //                 <div style={{width:36,height:36,background:'linear-gradient(135deg,#1A3263,#3D7FC4)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center'}}>
// //                   <Icon.GradCap s={18} c="#B4D3D9"/>
// //                 </div>
// //                 <span style={{fontFamily:"'Playfair Display',serif",fontSize:'1.2rem',fontWeight:700}}>SkillBridge</span>
// //               </div>
// //               <p style={{color:'rgba(180,211,217,.48)',lineHeight:1.72,fontSize:'.84rem',marginBottom:20}}>{t.footer.tagline}</p>
// //               <div style={{display:'flex',gap:8}}>
// //                 {[<Icon.Globe s={16} c="#B4D3D9"/>,<Icon.Users s={16} c="#B4D3D9"/>,<Icon.TrendingUp s={16} c="#B4D3D9"/>,<Icon.Play s={14} c="#B4D3D9"/>].map((icon,i)=>(
// //                   <div key={i} style={{width:34,height:34,background:'rgba(180,211,217,.07)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',transition:'background .2s'}}
// //                     onMouseEnter={e=>e.currentTarget.style.background='rgba(180,211,217,.16)'}
// //                     onMouseLeave={e=>e.currentTarget.style.background='rgba(180,211,217,.07)'}
// //                   >{icon}</div>
// //                 ))}
// //               </div>
// //             </div>
// //             {Object.entries(t.footer.links).map(([group,links])=>(
// //               <div key={group}>
// //                 <h4 style={{fontWeight:700,marginBottom:16,fontSize:'.88rem',color:'#B4D3D9'}}>{group}</h4>
// //                 <ul style={{listStyle:'none'}}>
// //                   {links.map((link,j)=>(
// //                     <li key={j} style={{marginBottom:10}}>
// //                       <a href="#" style={{color:'rgba(180,211,217,.48)',textDecoration:'none',fontSize:'.82rem',transition:'color .2s'}}
// //                         onMouseEnter={e=>e.currentTarget.style.color='#fff'}
// //                         onMouseLeave={e=>e.currentTarget.style.color='rgba(180,211,217,.48)'}
// //                       >{link}</a>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             ))}
// //           </div>
// //           <div style={{borderTop:'1px solid rgba(180,211,217,.1)',paddingTop:20,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
// //             <span style={{color:'rgba(180,211,217,.38)',fontSize:'.8rem'}}>{t.footer.copyright}</span>
// //             <div style={{display:'flex',gap:14}}>
// //               {['en','fr','ar'].map(l=>(
// //                 <button key={l} onClick={()=>setLang(l)} style={{background:'none',border:'none',cursor:'pointer',fontWeight:700,fontSize:'.8rem',color:lang===l?'#B4D3D9':'rgba(180,211,217,.32)',transition:'color .2s',fontFamily:"'DM Sans',sans-serif"}}>{l.toUpperCase()}</button>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }



// import React, { useState, useEffect, useRef } from 'react';
// import { Link } from 'react-router-dom';

// // ═══════════════════════════════════════════════════════════
// // PALETTE — Green #C7D9DD PRIMARY | Blue SECONDARY
// //  Primary (Green): #C7D9DD  #A8C5CB  #D4E5E8  #E8F0F2
// //  Secondary (Blue): #0E1F3D  #1A3263  #2A5298  #3D7FC4
// //  Accent (Gold): #F59E0B  #FBBF24  #F97316  #FDE68A
// //  Light: #FFFBF0  #FFF8EE  #FEF3C7  #F0F6F7
// //  Text: #1C1917  #44403C  #78716C
// // ═══════════════════════════════════════════════════════════

// // ─── SVG ICONS ──────────────────────────────────────────
// const Icon = {
//   Code:        ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
//   Mobile:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
//   Cloud:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
//   Data:        ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
//   Design:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
//   Shield:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
//   TrendingUp:  ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
//   Globe:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
//   Search:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
//   BookOpen:    ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
//   Award:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
//   Users:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
//   Star:        ({s=15,c='#F59E0B'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
//   Play:        ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><polygon points="5 3 19 12 5 21 5 3"/></svg>,
//   Check:       ({s=14,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>,
//   ChevronDown: ({s=18,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>,
//   Target:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
//   Clock:       ({s=15,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
//   Zap:         ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
//   GradCap:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
//   Ribbon:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 15l-2 5-5-3 7-12 7 12-5 3z"/><circle cx="12" cy="8" r="3"/></svg>,
//   Sparkle:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 3c0 0-1 4-4 5 3 1 4 5 4 5s1-4 4-5c-3-1-4-5-4-5z"/><path d="M5 11c0 0-.5 2-2 2.5 1.5.5 2 2.5 2 2.5s.5-2 2-2.5c-1.5-.5-2-2.5-2-2.5z" opacity=".7"/><path d="M19 4c0 0-.5 2-2 2.5 1.5.5 2 2.5 2 2.5s.5-2 2-2.5c-1.5-.5-2-2.5-2-2.5z" opacity=".6"/></svg>,
// };
// const CIcon = ({k,s,c})=>{ const C=Icon[k]; return C?<C s={s} c={c}/>:null; };

// // ─── TRANSLATIONS ────────────────────────────────────────
// const T = {
//   en:{dir:'ltr',nav:{courses:'Courses',about:'About',signin:'Sign In',register:'Get Started'},hero:{badge:'#1 Learning Platform in Morocco',title:['Learning That','Goes Beyond','Knowledge'],subtitle:'Skills that shape your present and build your future. Join our growing community of learners on SkillBridge.',cta:'Start Learning Free',cta2:'Explore Courses'},stats:[{n:'120+',l:'Active Students'},{n:'15+',l:'Expert Courses'},{n:'8+',l:'Top Instructors'},{n:'10',l:'Countries'}],categories:{title:'Explore by Category',sub:'Find the perfect course for your goals',items:[{k:'Code',name:'Web Development',count:'12 courses'},{k:'Mobile',name:'Mobile Dev',count:'8 courses'},{k:'Cloud',name:'Cloud Computing',count:'6 courses'},{k:'Data',name:'Data Science',count:'10 courses'},{k:'Design',name:'UX/UI Design',count:'5 courses'},{k:'Shield',name:'Cyber Security',count:'4 courses'},{k:'TrendingUp',name:'Digital Marketing',count:'7 courses'},{k:'Globe',name:'Languages',count:'9 courses'}]},how:{title:'How SkillBridge Works',sub:'Your journey to mastery in 3 simple steps',steps:[{k:'Search',t:'Discover',d:'Browse hundreds of expert-led courses across all domains and skill levels.'},{k:'BookOpen',t:'Learn',d:'Access lessons anytime, anywhere. Learn at your own pace, on your schedule.'},{k:'Award',t:'Achieve',d:'Complete courses, earn certificates, and advance your career with confidence.'}]},featured:{title:'Most Popular Courses',sub:'Handpicked by our learning experts'},testimonials:{title:'What Our Students Say',sub:'Real stories from real learners',items:[{name:'Amira K.',role:'Web Developer',text:'SkillBridge completely changed my career trajectory. The courses are world-class!',av:'AK',stars:5},{name:'Youssef M.',role:'Data Analyst',text:'The Data Science track is incredibly structured. I landed my dream job in 3 months.',av:'YM',stars:5},{name:'Sofia R.',role:'UX Designer',text:'Beautiful platform, brilliant instructors. My design skills reached a whole new level.',av:'SR',stars:5}]},about:{title:'About SkillBridge',sub:"We're on a mission to make quality education accessible to everyone, everywhere.",body:'SkillBridge was born from a simple belief: great education should have no borders. We connect passionate instructors with ambitious learners across Morocco and beyond, delivering world-class skills for the digital age.',values:['Quality Content','Expert Instructors','Flexible Learning','Global Community']},instructor:{title:'Share Your Knowledge with the World',sub:'Become an instructor on SkillBridge and reach thousands of students globally.',cta:'Start Teaching Today',perks:['Join expert instructors','Earn on your own schedule','Build your personal brand','Access teaching tools']},faq:{title:'Frequently Asked Questions',sub:'Everything you need to know about SkillBridge',items:[{q:'Is SkillBridge free to use?',a:'You can browse and access many free courses. Premium courses require enrollment with affordable pricing.'},{q:'Can I learn at my own pace?',a:'Absolutely! All courses are self-paced. Learn whenever and wherever works best for you.'},{q:'Do I get a certificate after completing a course?',a:'Yes! Upon completing a course, you receive a verifiable digital certificate of completion.'},{q:'How do I become an instructor?',a:'Click "Teach on SkillBridge" and follow our simple onboarding process to start sharing your expertise.'},{q:'Is the platform available in Arabic and French?',a:'Yes! SkillBridge fully supports English, French, and Arabic including full RTL layout for Arabic.'}]},footer:{tagline:'Learning that goes beyond knowledge.',copyright:'© 2026 SkillBridge. All rights reserved.',links:{Company:['About Us','Careers','Blog','Press'],Learning:['All Courses','Categories','Instructors','Certificates'],Support:['Help Center','Contact Us','Privacy Policy','Terms of Service']}}},
//   fr:{dir:'ltr',nav:{courses:'Cours',about:'À propos',signin:'Connexion',register:'Commencer'},hero:{badge:"Plateforme #1 au Maroc",title:["Un apprentissage","qui va au-delà","du savoir"],subtitle:"Des compétences qui façonnent votre présent. Rejoignez notre communauté d'apprenants.",cta:'Commencer gratuitement',cta2:'Explorer les cours'},stats:[{n:'120+',l:'Étudiants actifs'},{n:'15+',l:'Cours experts'},{n:'8+',l:'Instructeurs'},{n:'10',l:'Pays'}],categories:{title:'Explorer par catégorie',sub:'Trouvez le cours parfait pour vos objectifs',items:[{k:'Code',name:'Développement Web',count:'12 cours'},{k:'Mobile',name:'Dev Mobile',count:'8 cours'},{k:'Cloud',name:'Cloud Computing',count:'6 cours'},{k:'Data',name:'Science des données',count:'10 cours'},{k:'Design',name:'Design UX/UI',count:'5 cours'},{k:'Shield',name:'Cybersécurité',count:'4 cours'},{k:'TrendingUp',name:'Marketing digital',count:'7 cours'},{k:'Globe',name:'Langues',count:'9 cours'}]},how:{title:'Comment fonctionne SkillBridge',sub:'Votre voyage vers la maîtrise en 3 étapes simples',steps:[{k:'Search',t:'Découvrir',d:"Parcourez des centaines de cours animés par des experts."},{k:'BookOpen',t:'Apprendre',d:"Accédez aux cours n'importe où, n'importe quand."},{k:'Award',t:'Réussir',d:"Obtenez des certificats et faites avancer votre carrière."}]},featured:{title:'Cours les plus populaires',sub:'Sélectionnés par nos experts pédagogiques'},testimonials:{title:'Ce que disent nos étudiants',sub:"Des histoires vraies d'apprenants réels",items:[{name:'Amira K.',role:'Développeuse Web',text:"SkillBridge a complètement changé ma carrière. Les cours sont de niveau mondial!",av:'AK',stars:5},{name:'Youssef M.',role:'Analyste données',text:"La formation Data Science est incroyablement bien structurée.",av:'YM',stars:5},{name:'Sofia R.',role:'Designer UX',text:"Plateforme magnifique. Mes compétences ont atteint un nouveau niveau.",av:'SR',stars:5}]},about:{title:'À propos de SkillBridge',sub:"Notre mission : rendre une éducation de qualité accessible à tous.",body:"SkillBridge est né d'une conviction simple : une grande éducation ne devrait avoir aucune frontière.",values:['Contenu de qualité','Instructeurs experts','Apprentissage flexible','Communauté mondiale']},instructor:{title:'Partagez vos connaissances avec le monde',sub:"Devenez instructeur sur SkillBridge.",cta:'Commencer à enseigner',perks:['Rejoignez des instructeurs experts','Gagnez selon votre planning','Développez votre marque','Outils pédagogiques']},faq:{title:'Questions fréquemment posées',sub:'Tout ce que vous devez savoir sur SkillBridge',items:[{q:'SkillBridge est-il gratuit?',a:'Vous pouvez accéder à de nombreux cours gratuits.'},{q:'Puis-je apprendre à mon rythme?',a:'Absolument! Tous les cours sont en autonomie.'},{q:'Obtiens-je un certificat?',a:"Oui! À la fin d'un cours, vous recevez un certificat numérique."},{q:'Comment devenir instructeur?',a:"Cliquez sur 'Enseigner sur SkillBridge' et suivez notre processus."},{q:"La plateforme supporte-t-elle l'arabe?",a:"Oui! EN, FR et AR avec RTL complet."}]},footer:{tagline:"Un apprentissage qui va au-delà du savoir.",copyright:'© 2026 SkillBridge. Tous droits réservés.',links:{Entreprise:['À propos','Carrières','Blog','Presse'],Apprentissage:['Tous les cours','Catégories','Instructeurs','Certificats'],Support:["Centre d'aide",'Contactez-nous','Confidentialité','Conditions']}}},
//   ar:{dir:'rtl',nav:{courses:'الدورات',about:'من نحن',signin:'تسجيل الدخول',register:'ابدأ الآن'},hero:{badge:'منصة التعلم الأولى في المغرب',title:['تعلّم يتجاوز','حدود المعرفة'],subtitle:'مهارات تصنع حاضرك وتبني مستقبلك. انضم إلى مجتمعنا المتنامي من المتعلمين.',cta:'ابدأ التعلم مجاناً',cta2:'استكشف الدورات'},stats:[{n:'+120',l:'طالب نشط'},{n:'+15',l:'دورة متخصصة'},{n:'+8',l:'مدرب خبير'},{n:'10',l:'دولة'}],categories:{title:'استكشف حسب الفئة',sub:'اعثر على الدورة المثالية لأهدافك',items:[{k:'Code',name:'تطوير الويب',count:'12 دورة'},{k:'Mobile',name:'تطوير الموبايل',count:'8 دورة'},{k:'Cloud',name:'الحوسبة السحابية',count:'6 دورة'},{k:'Data',name:'علم البيانات',count:'10 دورة'},{k:'Design',name:'تصميم UX/UI',count:'5 دورة'},{k:'Shield',name:'الأمن السيبراني',count:'4 دورة'},{k:'TrendingUp',name:'التسويق الرقمي',count:'7 دورة'},{k:'Globe',name:'اللغات',count:'9 دورة'}]},how:{title:'كيف تعمل منصة SkillBridge',sub:'رحلتك نحو الإتقان في 3 خطوات بسيطة',steps:[{k:'Search',t:'اكتشف',d:'تصفح مئات الدورات التي يقودها خبراء.'},{k:'BookOpen',t:'تعلّم',d:'الوصول إلى الدروس في أي وقت وأي مكان.'},{k:'Award',t:'أنجز',d:'أكمل الدورات، احصل على الشهادات، وطور مسيرتك.'}]},featured:{title:'الدورات الأكثر شعبية',sub:'اختارها خبراء التعلم لدينا'},testimonials:{title:'ماذا يقول طلابنا',sub:'قصص حقيقية من متعلمين حقيقيين',items:[{name:'أميرة ك.',role:'مطورة ويب',text:'غيّرت SkillBridge مسار حياتي المهنية بالكامل!',av:'AK',stars:5},{name:'يوسف م.',role:'محلل بيانات',text:'حصلت على وظيفة أحلامي في 3 أشهر.',av:'YM',stars:5},{name:'صوفيا ر.',role:'مصممة UX',text:'منصة رائعة ومدربون متميزون.',av:'SR',stars:5}]},about:{title:'عن SkillBridge',sub:'مهمتنا: جعل التعليم الجيد متاحاً للجميع.',body:'وُلدت SkillBridge من اعتقاد بسيط: التعليم العظيم لا ينبغي أن تكون له حدود.',values:['محتوى عالي الجودة','مدربون خبراء','تعلم مرن','مجتمع عالمي']},instructor:{title:'شارك معرفتك مع العالم',sub:'كن مدرباً على SkillBridge.',cta:'ابدأ التدريس اليوم',perks:['انضم إلى مدربين خبراء','اكسب وفق جدولك','ابنِ علامتك','أدوات التدريس']},faq:{title:'الأسئلة الشائعة',sub:'كل ما تحتاج معرفته عن SkillBridge',items:[{q:'هل SkillBridge مجانية؟',a:'يمكنك الوصول إلى العديد من الدورات المجانية.'},{q:'هل يمكنني التعلم بوتيرتي؟',a:'بالطبع! جميع الدورات ذاتية الوتيرة.'},{q:'هل أحصل على شهادة؟',a:'نعم! شهادة رقمية قابلة للتحقق عند الإتمام.'},{q:'كيف أصبح مدرباً؟',a:'انقر على "ابدأ التدريس" واتبع عملية الانضمام.'},{q:'هل المنصة متاحة بالعربية؟',a:'نعم! مع دعم RTL كامل.'}]},footer:{tagline:'تعلّم يتجاوز حدود المعرفة.',copyright:'© 2026 SkillBridge. جميع الحقوق محفوظة.',links:{'الشركة':['من نحن','وظائف','مدونة','صحافة'],'التعلم':['جميع الدورات','الفئات','المدربون','الشهادات'],'الدعم':['مركز المساعدة','تواصل معنا','الخصوصية','الشروط']}}}
// };

// const VAL_ICONS = ['Target','Users','Zap','Globe'];

// // ─── REALISTIC FAKE COURSES DATA ────────────────────────
// const MOCK_COURSES = [
//   {k:'Code',   title:'Complete React & Node.js Bootcamp',     cat:'Web Development',  dur:'32 hrs', instructor:'Prof. Hassan El Amrani',  accent:'#C7D9DD', bg:'#1A3263'},
//   {k:'Data',   title:'Python for Data Science',               cat:'Data Science',     dur:'28 hrs', instructor:'Dr. Fatima Zahra',        accent:'#C7D9DD', bg:'#162240'},
//   {k:'Mobile', title:'Flutter Cross-Platform Development',    cat:'Mobile Dev',       dur:'24 hrs', instructor:'Youssef Benali',          accent:'#C7D9DD', bg:'#0E1F3D'},
//   {k:'Cloud',  title:'AWS Cloud Practitioner Essentials',     cat:'Cloud Computing',  dur:'20 hrs', instructor:'Karim Moussaoui',         accent:'#C7D9DD', bg:'#1A3263'},
//   {k:'Design', title:'UI/UX Design Masterclass with Figma',   cat:'UX/UI Design',     dur:'18 hrs', instructor:'Sofia Rami',              accent:'#C7D9DD', bg:'#162240'},
//   {k:'Shield', title:'Ethical Hacking & Cyber Security',      cat:'Cyber Security',   dur:'26 hrs', instructor:'Ahmed Tazi',              accent:'#C7D9DD', bg:'#0E1F3D'},
// ];

// // ─── HERO STATS CARD (TOP RIGHT) ────────────────────────
// function HeroStatsCard({ lang }) {
//   const stats = lang === 'ar' 
//     ? [{n:'120+',l:'طالب نشط',i:'Users'},{n:'15+',l:'دورة متخصصة',i:'BookOpen'},{n:'8+',l:'مدرب خبير',i:'Award'},{n:'10',l:'دولة',i:'Globe'}]
//     : lang === 'fr'
//     ? [{n:'120+',l:'Étudiants actifs',i:'Users'},{n:'15+',l:'Cours experts',i:'BookOpen'},{n:'8+',l:'Instructeurs',i:'Award'},{n:'10',l:'Pays',i:'Globe'}]
//     : [{n:'120+',l:'Active Students',i:'Users'},{n:'15+',l:'Expert Courses',i:'BookOpen'},{n:'8+',l:'Top Instructors',i:'Award'},{n:'10',l:'Countries',i:'Globe'}];

//   return (
//     <div style={{
//       background: 'linear-gradient(160deg, rgba(199,217,221,0.15) 0%, rgba(26,50,99,0.4) 100%)',
//       backdropFilter: 'blur(24px)',
//       border: '1px solid rgba(199,217,221,0.25)',
//       borderRadius: 24,
//       padding: 28,
//       boxShadow: '0 24px 48px rgba(0,0,0,0.25)',
//     }}>
//       <div style={{ color: '#C7D9DD', fontWeight: 700, fontSize: '.85rem', marginBottom: 20, textAlign: 'center', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
//         {lang === 'ar' ? 'إحصائيات المنصة' : lang === 'fr' ? 'Statistiques' : 'Platform Stats'}
//       </div>
//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//         {stats.map((item, i) => (
//           <div key={i} style={{ 
//             textAlign: 'center', 
//             padding: '14px 10px', 
//             background: 'rgba(255,255,255,0.06)', 
//             borderRadius: 16, 
//             border: '1px solid rgba(199,217,221,0.12)',
//             transition: 'all .3s',
//           }}>
//             <CIcon k={item.i} s={22} c="#C7D9DD" />
//             <div style={{ color: '#fff', fontWeight: 800, fontSize: '1.3rem', marginTop: 8, fontFamily: "'Playfair Display',serif" }}>{item.n}</div>
//             <div style={{ color: 'rgba(199,217,221,0.7)', fontSize: '.7rem', marginTop: 3, fontWeight: 600 }}>{item.l}</div>
//           </div>
//         ))}
//       </div>
//       {/* mini progress bar */}
//       <div style={{ marginTop: 18, padding: '12px 16px', background: 'rgba(199,217,221,0.08)', borderRadius: 12, border: '1px solid rgba(199,217,221,0.15)' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
//           <span style={{ color: 'rgba(199,217,221,0.8)', fontSize: '.75rem', fontWeight: 600 }}>
//             {lang === 'ar' ? 'معدل النمو' : lang === 'fr' ? 'Croissance' : 'Growth Rate'}
//           </span>
//           <span style={{ color: '#C7D9DD', fontSize: '.8rem', fontWeight: 800 }}>+24%</span>
//         </div>
//         <div style={{ height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
//           <div style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg,#C7D9DD,#3D7FC4)', borderRadius: 2 }} />
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── CERTIFICATE CARD (MOVED TO BOTTOM SECTION) ─────────
// function CertificateShowcase({ lang }) {
//   const [ringPct, setRingPct] = useState(0);
//   const [showSparkle, setShowSparkle] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => {
//       let p = 0;
//       const iv = setInterval(() => {
//         p += 2;
//         setRingPct(Math.min(p, 97));
//         if (p >= 97) { clearInterval(iv); setShowSparkle(true); }
//       }, 18);
//     }, 600);
//     return () => clearTimeout(t);
//   }, []);

//   const lbl = {
//     en: { cert: 'Certificate of Completion', issued: 'Issued to', name: 'Fatima Ezzahraa', course: 'Laravel Backend Masterclass', by: 'SkillBridge Academy', completed: 'Completion Rate', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'] },
//     fr: { cert: 'Certificat de Réussite', issued: 'Délivré à', name: 'Fatima Ezzahraa', course: 'Laravel Backend Masterclass', by: 'SkillBridge Academy', completed: 'Taux de complétion', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'] },
//     ar: { cert: 'شهادة إتمام', issued: 'صادرة لـ', name: 'فاطمة الزهراء', course: 'Laravel Backend Masterclass', by: 'أكاديمية SkillBridge', completed: 'نسبة الإتمام', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'] },
//   }[lang] || {};

//   const R = 42, circ = 2 * Math.PI * R;
//   const dash = (ringPct / 100) * circ;

//   return (
//     <div className="sb-reveal" style={{ maxWidth: 420, margin: '0 auto' }}>
//       <div style={{
//         background: 'linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)',
//         backdropFilter: 'blur(28px)',
//         border: '1px solid rgba(199,217,221,0.25)',
//         borderRadius: 24,
//         overflow: 'hidden',
//         boxShadow: '0 32px 64px rgba(0,0,0,0.3)',
//       }}>
//         <div style={{ background: 'linear-gradient(90deg, #1A3263, #C7D9DD, #F59E0B)', height: 5 }} />
//         <div style={{ padding: '24px 24px 20px' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//               <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                 <Icon.GradCap s={16} c="#C7D9DD" />
//               </div>
//               <span style={{ color: '#fff', fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: '.85rem' }}>SkillBridge</span>
//             </div>
//             {showSparkle && <Icon.Sparkle s={18} c="#C7D9DD" />}
//           </div>

//           <div style={{ textAlign: 'center', marginBottom: 16 }}>
//             <div style={{ fontSize: '.65rem', color: 'rgba(199,217,221,.7)', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>{lbl.cert}</div>
//             <div style={{ fontSize: '.75rem', color: 'rgba(255,255,255,.5)', marginBottom: 4 }}>{lbl.issued}</div>
//             <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', fontWeight: 900, color: '#C7D9DD', lineHeight: 1.1 }}>{lbl.name}</div>
//             <div style={{ width: 50, height: 2, background: 'linear-gradient(90deg,transparent,#C7D9DD,transparent)', margin: '8px auto' }} />
//             <div style={{ fontSize: '.75rem', color: 'rgba(199,217,221,.7)', fontWeight: 500 }}>{lbl.course}</div>
//           </div>

//           <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
//             <div style={{ position: 'relative', flexShrink: 0, width: 84, height: 84 }}>
//               <svg width="84" height="84" viewBox="0 0 84 84">
//                 <circle cx="42" cy="42" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
//                 <circle cx="42" cy="42" r={R} fill="none"
//                   stroke="url(#certGrad)" strokeWidth="6"
//                   strokeLinecap="round"
//                   strokeDasharray={`${dash} ${circ}`}
//                   strokeDashoffset={0}
//                   transform="rotate(-90 42 42)"
//                   style={{ transition: 'stroke-dasharray 0.04s linear' }}
//                 />
//                 <defs>
//                   <linearGradient id="certGrad" x1="0%" y1="0%" x2="100%" y2="0%">
//                     <stop offset="0%" stopColor="#C7D9DD"/>
//                     <stop offset="100%" stopColor="#3D7FC4"/>
//                   </linearGradient>
//                 </defs>
//               </svg>
//               <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
//                 <div style={{ color: '#C7D9DD', fontWeight: 900, fontSize: '1rem', lineHeight: 1 }}>{ringPct}%</div>
//                 <div style={{ color: 'rgba(199,217,221,.5)', fontSize: '.5rem', fontWeight: 600, textAlign: 'center' }}>{lbl.completed}</div>
//               </div>
//             </div>
//             <div style={{ flex: 1 }}>
//               <div style={{ fontSize: '.65rem', color: 'rgba(199,217,221,.6)', fontWeight: 700, marginBottom: 6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Skills Earned</div>
//               <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
//                 {lbl.skills.map((sk, i) => (
//                   <span key={i} style={{
//                     padding: '3px 8px', borderRadius: 16, fontSize: '.65rem', fontWeight: 700,
//                     background: 'rgba(199,217,221,0.15)',
//                     border: '1px solid rgba(199,217,221,0.3)',
//                     color: '#C7D9DD',
//                   }}>{sk}</span>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div style={{ background: 'rgba(199,217,221,0.08)', border: '1px solid rgba(199,217,221,0.2)', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//             <div>
//               <div style={{ color: 'rgba(255,255,255,.35)', fontSize: '.58rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Certified by</div>
//               <div style={{ color: '#C7D9DD', fontWeight: 700, fontSize: '.75rem', marginTop: 1 }}>{lbl.by}</div>
//             </div>
//             <div style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid rgba(199,217,221,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(199,217,221,0.1)' }}>
//               <Icon.Award s={16} c="#C7D9DD" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────
// // GLOBAL CSS
// // ─────────────────────────────────────────────────────────
// const CSS = `
// @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');
// *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

// .sb-reveal{opacity:0;transform:translateY(28px);transition:opacity .65s ease,transform .65s ease}
// .sb-reveal.sb-visible{opacity:1;transform:translateY(0)}
// .sb-d1{transition-delay:.08s!important}.sb-d2{transition-delay:.18s!important}
// .sb-d3{transition-delay:.28s!important}.sb-d4{transition-delay:.38s!important}

// @keyframes floatA{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-20px) rotate(3deg)}}
// @keyframes floatB{0%,100%{transform:translateY(0)}50%{transform:translateY(14px)}}
// @keyframes heroIn{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}
// @keyframes warmPulse{0%,100%{opacity:.6}50%{opacity:1}}
// @keyframes sparkleIn{0%{transform:scale(0) rotate(-20deg);opacity:0}60%{transform:scale(1.3) rotate(5deg)}100%{transform:scale(1) rotate(0);opacity:1}}

// .fa{animation:floatA 7s ease-in-out infinite}
// .fb{animation:floatB 9s ease-in-out infinite}

// .display{font-family:'Playfair Display',serif;font-weight:900}

// .section-title{
//   font-family:'Playfair Display',serif;
//   font-size:clamp(1.8rem,4vw,2.7rem);
//   font-weight:700;color:#1C1917;margin-bottom:10px
// }
// .section-sub{color:#78716C;font-size:1rem;margin-bottom:44px}

// /* GREEN primary gradient text */
// .grad-text{
//   background:linear-gradient(135deg,#C7D9DD 0%,#3D7FC4 50%,#1A3263 100%);
//   -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text
// }

// /* Primary button — GREEN main */
// .btn-p{
//   background:linear-gradient(135deg,#C7D9DD,#3D7FC4);
//   color:#0E1F3D;padding:14px 32px;border-radius:50px;border:none;
//   font-size:1rem;font-weight:800;cursor:pointer;text-decoration:none;
//   display:inline-block;transition:transform .2s,box-shadow .2s;
//   box-shadow:0 4px 20px rgba(199,217,221,.45);
//   font-family:'DM Sans',sans-serif;
// }
// .btn-p:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(199,217,221,.6)}

// /* Ghost button */
// .btn-g{
//   background:rgba(199,217,221,.1);backdrop-filter:blur(10px);
//   color:#C7D9DD;padding:14px 32px;border-radius:50px;
//   border:2px solid rgba(199,217,221,.35);font-size:1rem;font-weight:700;
//   cursor:pointer;text-decoration:none;display:inline-block;
//   transition:all .2s;font-family:'DM Sans',sans-serif;
// }
// .btn-g:hover{background:rgba(199,217,221,.2);border-color:rgba(199,217,221,.6);transform:translateY(-2px)}

// /* category cards */
// .cat-card{
//   background:#fff;border-radius:16px;padding:26px 18px;
//   text-align:center;cursor:pointer;transition:all .3s;
//   border:2px solid transparent;
//   box-shadow:0 2px 12px rgba(28,25,23,.07);
// }
// .cat-card:hover{transform:translateY(-6px);border-color:#C7D9DD;box-shadow:0 12px 34px rgba(199,217,221,.25)}

// /* course cards */
// .course-card{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 20px rgba(28,25,23,.09);transition:all .3s}
// .course-card:hover{transform:translateY(-7px);box-shadow:0 20px 48px rgba(28,25,23,.15)}

// /* testimonial cards */
// .test-card{background:#fff;border-radius:20px;padding:30px;box-shadow:0 4px 18px rgba(28,25,23,.06);border:1px solid #E8F0F2;transition:all .3s}
// .test-card:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(199,217,221,.15)}

// /* faq */
// .faq-item{background:#fff;border-radius:12px;margin-bottom:12px;overflow:hidden;border:2px solid #E8F0F2;transition:border-color .25s;cursor:pointer}
// .faq-item:hover{border-color:#C7D9DD}
// .faq-item.open{border-color:#3D7FC4}

// /* nav links */
// .nav-a{color:rgba(255,255,255,.85);text-decoration:none;font-weight:600;transition:color .2s;font-size:.92rem;font-family:'DM Sans',sans-serif}
// .nav-a:hover{color:#C7D9DD}

// /* step connector */
// .step-line{width:60px;height:2px;flex-shrink:0;background:linear-gradient(90deg,#C7D9DD,#3D7FC4)}

// /* warm section bg */
// .warm-bg{background:linear-gradient(135deg,#FFFBF0,#FFF8EE)}
// .cool-bg{background:#F0F6F7}

// @media(max-width:900px){
//   .hero-grid{grid-template-columns:1fr!important}
//   .about-grid{grid-template-columns:1fr!important}
//   .stat-grid{grid-template-columns:repeat(2,1fr)!important}
//   .step-line{display:none}
//   .hero-visual{display:none}
//   .foot-grid{grid-template-columns:1fr 1fr!important}
// }
// @media(max-width:600px){
//   .hide-mob{display:none!important}
//   .stat-grid{grid-template-columns:1fr 1fr}
//   .foot-grid{grid-template-columns:1fr!important}
//   .cat-grid{grid-template-columns:repeat(2,1fr)!important}
// }
// @media(min-width:601px){.show-mob{display:none!important}}
// `;

// // ─────────────────────────────────────────────────────────
// // MAIN
// // ─────────────────────────────────────────────────────────
// export default function HomePage() {
//   const [lang, setLang]         = useState('en');
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [openFaq, setOpenFaq]   = useState(null);
//   const t = T[lang];

//   useEffect(() => {
//     const id = 'sb-hp-style';
//     if (!document.getElementById(id)) {
//       const el = document.createElement('style');
//       el.id = id; el.textContent = CSS;
//       document.head.appendChild(el);
//     }
//   }, []);

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 50);
//     window.addEventListener('scroll', fn);
//     return () => window.removeEventListener('scroll', fn);
//   }, []);

//   useEffect(() => {
//     const io = new IntersectionObserver(
//       entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('sb-visible'); }),
//       { threshold: 0.1 }
//     );
//     document.querySelectorAll('.sb-reveal').forEach(el => io.observe(el));
//     return () => io.disconnect();
//   }, [lang]);

//   const cl = f =>
//     lang==='ar' ? {instructor:'المدرب',view:'عرض الدورة'}[f]
//     : lang==='fr' ? {instructor:'Instructeur',view:'Voir le cours'}[f]
//     : {instructor:'Instructor',view:'View Course'}[f];

//   return (
//     <div dir={t.dir} style={{ fontFamily:"'DM Sans',sans-serif", color:'#1C1917', background:'#F0F6F7' }}>

//       {/* ══════ NAVBAR ══════ */}
//       <nav style={{
//         position:'fixed', top:0, left:0, right:0, zIndex:1000,
//         background: scrolled ? 'rgba(10,18,40,0.97)' : 'transparent',
//         backdropFilter: scrolled ? 'blur(20px)' : 'none',
//         transition:'all .4s ease',
//         boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,.28)' : 'none',
//       }}>
//         <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 5%', display:'flex', alignItems:'center', justifyContent:'space-between', height:70 }}>
//           {/* Logo */}
//           <Link to="/" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:10 }}>
//             <img 
//               src="/logo.png" 
//               alt="SkillBridge" 
//               style={{ height: 38, width: 'auto', objectFit: 'contain' }}
//               onError={(e) => {
//                 e.target.style.display = 'none';
//                 e.target.nextSibling.style.display = 'flex';
//               }}
//             />
//             <div style={{ display: 'none', width:38, height:38, background:'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius:10, alignItems:'center', justifyContent:'center' }}>
//               <Icon.GradCap s={20} c="#C7D9DD" />
//             </div>
//             <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.35rem', fontWeight:700, color:'#fff' }}>SkillBridge</span>
//           </Link>

//           {/* Desktop nav */}
//           <div className="hide-mob" style={{ display:'flex', gap:28, alignItems:'center' }}>
//             <a href="#categories" className="nav-a">{t.nav.courses}</a>
//             <a href="#about"      className="nav-a">{t.nav.about}</a>

//             {/* Lang switcher — GREEN primary */}
//             <div style={{ display:'flex', gap:3, background:'rgba(199,217,221,.1)', borderRadius:30, padding:4 }}>
//               {['en','fr','ar'].map(l => (
//                 <button key={l} onClick={() => setLang(l)} style={{
//                   padding:'4px 12px', borderRadius:20, border:'none', cursor:'pointer',
//                   fontWeight:700, fontSize:12, transition:'all .2s',
//                   background: lang===l ? '#C7D9DD' : 'transparent',
//                   color: lang===l ? '#1A3263' : 'rgba(255,255,255,.6)',
//                   fontFamily:"'DM Sans',sans-serif",
//                 }}>{l.toUpperCase()}</button>
//               ))}
//             </div>

//             <Link to="/login" style={{ textDecoration:'none', padding:'8px 20px', border:'1.5px solid rgba(199,217,221,.3)', borderRadius:30, color:'#C7D9DD', fontWeight:600, fontSize:'.88rem', transition:'all .2s' }}
//               onMouseEnter={e => { e.currentTarget.style.borderColor='#C7D9DD'; e.currentTarget.style.background='rgba(199,217,221,.1)'; }}
//               onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(199,217,221,.3)'; e.currentTarget.style.background='transparent'; }}
//             >{t.nav.signin}</Link>

//             <Link to="/register" style={{ textDecoration:'none' }}>
//               <button className="btn-p" style={{ padding:'10px 22px', fontSize:'.88rem' }}>{t.nav.register}</button>
//             </Link>
//           </div>

//           <button className="show-mob" onClick={() => setMenuOpen(!menuOpen)} style={{ background:'none', border:'none', cursor:'pointer', color:'#C7D9DD', fontSize:'1.5rem', lineHeight:1 }}>
//             {menuOpen ? '✕' : '☰'}
//           </button>
//         </div>

//         {menuOpen && (
//           <div style={{ background:'rgba(10,18,40,.97)', padding:'16px 5% 24px', display:'flex', flexDirection:'column', gap:14 }}>
//             <a href="#categories" className="nav-a" onClick={() => setMenuOpen(false)}>{t.nav.courses}</a>
//             <a href="#about"      className="nav-a" onClick={() => setMenuOpen(false)}>{t.nav.about}</a>
//             <div style={{ display:'flex', gap:6 }}>
//               {['en','fr','ar'].map(l => (
//                 <button key={l} onClick={() => { setLang(l); setMenuOpen(false); }} style={{ padding:'6px 14px', borderRadius:20, border:'none', cursor:'pointer', fontWeight:700, background: lang===l ? '#C7D9DD' : 'rgba(199,217,221,.15)', color: lang===l ? '#1A3263' : '#fff', fontFamily:"'DM Sans',sans-serif" }}>{l.toUpperCase()}</button>
//               ))}
//             </div>
//             <Link to="/login" className="nav-a" onClick={() => setMenuOpen(false)}>{t.nav.signin}</Link>
//             <Link to="/register" style={{ textDecoration:'none' }} onClick={() => setMenuOpen(false)}>
//               <button className="btn-p">{t.nav.register}</button>
//             </Link>
//           </div>
//         )}
//       </nav>

//       {/* ══════ HERO ══════ */}
//       <section style={{
//         minHeight:'100vh',
//         background:'linear-gradient(150deg,#0A1228 0%,#1A3263 35%,#162240 65%,#0E1F3D 100%)',
//         position:'relative', overflow:'hidden',
//         display:'flex', alignItems:'center',
//         padding:'100px 5% 60px',
//       }}>
//         {/* Blue-Green glow blobs */}
//         <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
//           <div className="fa" style={{ position:'absolute', top:'5%', left:'0%', width:380, height:380, background:'radial-gradient(circle,rgba(199,217,221,.15) 0%,transparent 65%)', borderRadius:'50%' }} />
//           <div className="fb" style={{ position:'absolute', bottom:'8%', right:'0%', width:300, height:300, background:'radial-gradient(circle,rgba(61,127,196,.15) 0%,transparent 65%)', borderRadius:'50%' }} />
//           <div className="fa" style={{ position:'absolute', top:'18%', right:'12%', width:220, height:220, background:'radial-gradient(circle,rgba(199,217,221,.12) 0%,transparent 70%)', borderRadius:'50%', animationDelay:'-2s' }} />
//           <div className="fb" style={{ position:'absolute', bottom:'22%', left:'28%', width:160, height:160, background:'radial-gradient(circle,rgba(199,217,221,.08) 0%,transparent 70%)', borderRadius:'50%', animationDelay:'-5s' }} />
//           <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(199,217,221,.04) 1px,transparent 1px)', backgroundSize:'48px 48px' }} />
//           <div style={{ position:'absolute', top:0, right:'25%', width:'1px', height:'100%', background:'linear-gradient(180deg,transparent,rgba(199,217,221,.1),transparent)', transform:'rotate(12deg)', transformOrigin:'top' }} />
//         </div>

//         <div className="hero-grid" style={{ maxWidth:1200, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center', width:'100%', position:'relative' }}>
//           {/* LEFT */}
//           <div>
//             <div style={{ animation:'heroIn 1s ease 0s both', display:'inline-flex', alignItems:'center', gap:8, background:'rgba(199,217,221,.12)', border:'1px solid rgba(199,217,221,.28)', borderRadius:30, padding:'8px 18px', marginBottom:28 }}>
//               <div style={{ width:7, height:7, borderRadius:'50%', background:'#C7D9DD', animation:'warmPulse 2s ease-in-out infinite' }} />
//               <span style={{ fontSize:'.79rem', color:'#C7D9DD', fontWeight:700 }}>{t.hero.badge}</span>
//             </div>

//             <h1 className="display" style={{ fontSize:'clamp(2.4rem,5.5vw,4.8rem)', lineHeight:1.08, color:'#fff', animation:'heroIn 1s ease .2s both' }}>
//               {t.hero.title.map((line, i) => (
//                 <span key={i} style={{ display:'block' }}>
//                   {i === t.hero.title.length - 1
//                     ? <span className="grad-text">{line}</span>
//                     : line}
//                 </span>
//               ))}
//             </h1>

//             <p style={{ color:'rgba(199,217,221,.7)', fontSize:'1.04rem', lineHeight:1.78, marginTop:24, marginBottom:40, maxWidth:480, animation:'heroIn 1s ease .45s both' }}>
//               {t.hero.subtitle}
//             </p>

//             <div style={{ display:'flex', gap:14, flexWrap:'wrap', animation:'heroIn 1s ease .7s both' }}>
//               <Link to="/register" className="btn-p">{t.hero.cta}</Link>
//               <a href="#featured" className="btn-g">{t.hero.cta2} →</a>
//             </div>

//             <div style={{ display:'flex', gap:32, marginTop:50, flexWrap:'wrap', animation:'heroIn 1s ease .95s both' }}>
//               {t.stats.slice(0,3).map((s, i) => (
//                 <div key={i}>
//                   <div className="display" style={{ fontSize:'1.85rem', color:'#C7D9DD' }}>{s.n}</div>
//                   <div style={{ fontSize:'.75rem', color:'rgba(199,217,221,.52)', fontWeight:600 }}>{s.l}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* RIGHT — Stats Card (NOT certificate) */}
//           <div className="hero-visual" style={{ animation:'heroIn 1s ease .5s both' }}>
//             <HeroStatsCard lang={lang} />
//           </div>
//         </div>
//       </section>

//       {/* ══════ STATS BAND ══════ */}
//       <section style={{ background:'linear-gradient(135deg,#1A3263,#2A5298)', padding:'52px 5%' }}>
//         <div className="stat-grid" style={{ maxWidth:1000, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:18 }}>
//           {t.stats.map((s, i) => (
//             <div key={i} className="sb-reveal" style={{ background:'rgba(199,217,221,.08)', border:'1px solid rgba(199,217,221,.2)', borderRadius:16, padding:'20px 18px', textAlign:'center', transitionDelay:`${i*.07}s` }}>
//               <div className="display" style={{ fontSize:'2rem', color:'#C7D9DD' }}>{s.n}</div>
//               <div style={{ color:'rgba(199,217,221,.65)', fontSize:'.84rem', fontWeight:600, marginTop:4 }}>{s.l}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ══════ CATEGORIES ══════ */}
//       <section id="categories" style={{ padding:'80px 5%', background:'#F0F6F7' }}>
//         <div style={{ maxWidth:1200, margin:'0 auto' }}>
//           <div className="sb-reveal" style={{ textAlign:'center' }}>
//             <h2 className="section-title">{t.categories.title}</h2>
//             <p className="section-sub">{t.categories.sub}</p>
//           </div>
//           <div className="cat-grid" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
//             {t.categories.items.map((c, i) => (
//               <div key={i} className={`cat-card sb-reveal sb-d${(i%4)+1}`} style={{ transitionDelay:`${i*.05}s` }}>
//                 <div style={{ width:52, height:52, background: 'linear-gradient(135deg,#C7D9DD,#E8F0F2)', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>
//                   <CIcon k={c.k} s={24} c="#1A3263" />
//                 </div>
//                 <div style={{ fontWeight:700, color:'#1C1917', fontSize:'.9rem', marginBottom:4 }}>{c.name}</div>
//                 <div style={{ color:'#3D7FC4', fontSize:'.74rem', fontWeight:700 }}>{c.count}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ══════ HOW IT WORKS ══════ */}
//       <section style={{ background:'#fff', padding:'80px 5%' }}>
//         <div style={{ maxWidth:1000, margin:'0 auto' }}>
//           <div className="sb-reveal" style={{ textAlign:'center' }}>
//             <h2 className="section-title">{t.how.title}</h2>
//             <p className="section-sub">{t.how.sub}</p>
//           </div>
//           <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:16, flexWrap:'wrap' }}>
//             {t.how.steps.map((step, i) => (
//               <React.Fragment key={i}>
//                 <div className={`sb-reveal sb-d${i+1}`} style={{ textAlign:'center', maxWidth:260, flex:'1 1 200px' }}>
//                   <div style={{ width:74, height:74, background: i===1 ? 'linear-gradient(135deg,#1A3263,#3D7FC4)' : 'linear-gradient(135deg,#C7D9DD,#3D7FC4)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px', boxShadow: i===1 ? '0 8px 28px rgba(26,50,99,.26)' : '0 8px 28px rgba(199,217,221,.32)' }}>
//                     <CIcon k={step.k} s={32} c="#fff" />
//                   </div>
//                   <div style={{ background:'#F0F6F7', borderRadius:16, padding:22, border:'1px solid #E8F0F2' }}>
//                     <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.08rem', fontWeight:700, color:'#1C1917', marginBottom:10 }}>{step.t}</div>
//                     <p style={{ color:'#78716C', fontSize:'.86rem', lineHeight:1.68 }}>{step.d}</p>
//                     <div style={{ width:26, height:26, background: i===1 ? 'linear-gradient(135deg,#1A3263,#3D7FC4)' : 'linear-gradient(135deg,#C7D9DD,#3D7FC4)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:'.78rem', margin:'-13px auto 0', position:'relative' }}>{i+1}</div>
//                   </div>
//                 </div>
//                 {i < t.how.steps.length - 1 && <div className="step-line" />}
//               </React.Fragment>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ══════ FEATURED COURSES ══════ */}
//       <section id="featured" style={{ padding:'80px 5%', background:'#F0F6F7' }}>
//         <div style={{ maxWidth:1200, margin:'0 auto' }}>
//           <div className="sb-reveal" style={{ textAlign:'center' }}>
//             <h2 className="section-title">{t.featured.title}</h2>
//             <p className="section-sub">{t.featured.sub}</p>
//           </div>
//           <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:24 }}>
//             {MOCK_COURSES.map((course, i) => (
//               <div key={i} className={`course-card sb-reveal sb-d${i+1}`}>
//                 <div style={{ height:175, background:`linear-gradient(135deg,${course.bg},rgba(199,217,221,0.3))`, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', borderBottom:'1px solid #E8F0F2' }}>
//                   <div style={{ width:70, height:70, background:'rgba(255,255,255,.1)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(10px)', border:'1px solid rgba(255,255,255,.16)' }}>
//                     <CIcon k={course.k} s={36} c="#C7D9DD" />
//                   </div>
//                   <span style={{ position:'absolute', top:12, left:12, background:'linear-gradient(135deg,#C7D9DD,#3D7FC4)', color:'#1A3263', borderRadius:20, padding:'4px 12px', fontSize:'.68rem', fontWeight:800, boxShadow:'0 2px 8px rgba(199,217,221,.4)' }}>
//                     {lang === 'ar' ? 'الأكثر مبيعاً' : lang === 'fr' ? 'Populaire' : 'Popular'}
//                   </span>
//                   <span style={{ position:'absolute', top:12, right:12, background:'rgba(10,18,40,.5)', backdropFilter:'blur(8px)', color:'#C7D9DD', borderRadius:20, padding:'4px 12px', fontSize:'.68rem', fontWeight:600 }}>
//                     {course.cat}
//                   </span>
//                 </div>
//                 <div style={{ padding:22 }}>
//                   <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.02rem', fontWeight:700, color:'#1C1917', marginBottom:8 }}>{course.title}</h3>
//                   <p style={{ color:'#A8A29E', fontSize:'.8rem', marginBottom:16 }}>{cl('instructor')}: {course.instructor}</p>
//                   <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
//                     <span style={{ color:'#3D7FC4', fontWeight:700, fontSize:'.84rem', display:'flex', alignItems:'center', gap:5 }}>
//                       <Icon.Clock s={14} c="#3D7FC4" /> {course.dur}
//                     </span>
//                     <Link to="/register" style={{ textDecoration:'none' }}>
//                       <button className="btn-p" style={{ padding:'9px 18px', fontSize:'.78rem' }}>{cl('view')}</button>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ══════ TESTIMONIALS ══════ */}
//       <section style={{ background:'linear-gradient(135deg,#FFFBF0,#FFF8EE)', padding:'80px 5%' }}>
//         <div style={{ maxWidth:1100, margin:'0 auto' }}>
//           <div className="sb-reveal" style={{ textAlign:'center' }}>
//             <h2 className="section-title">{t.testimonials.title}</h2>
//             <p className="section-sub">{t.testimonials.sub}</p>
//           </div>
//           <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(285px,1fr))', gap:24 }}>
//             {t.testimonials.items.map((item, i) => (
//               <div key={i} className={`test-card sb-reveal sb-d${i+1}`}>
//                 <div style={{ display:'flex', gap:2, marginBottom:16 }}>
//                   {[...Array(item.stars)].map((_, s) => <Icon.Star key={s} s={14} c="#3D7FC4" />)}
//                 </div>
//                 <p style={{ color:'#44403C', lineHeight:1.74, marginBottom:22, fontSize:'.91rem', fontStyle:'italic' }}>"{item.text}"</p>
//                 <div style={{ display:'flex', alignItems:'center', gap:12 }}>
//                   <div style={{ width:42, height:42, background:'linear-gradient(135deg,#C7D9DD,#3D7FC4)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:'.78rem', boxShadow:'0 4px 12px rgba(61,127,196,.35)' }}>
//                     {item.av}
//                   </div>
//                   <div>
//                     <div style={{ fontWeight:700, color:'#1C1917' }}>{item.name}</div>
//                     <div style={{ color:'#3D7FC4', fontSize:'.76rem', fontWeight:700 }}>{item.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ══════ ABOUT ══════ */}
//       <section id="about" style={{ padding:'80px 5%', background:'#fff' }}>
//         <div className="about-grid" style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'center' }}>
//           <div className="sb-reveal">
//             <h2 className="section-title">{t.about.title}</h2>
//             <p style={{ fontSize:'1rem', color:'#3D7FC4', fontWeight:700, marginBottom:14 }}>{t.about.sub}</p>
//             <p style={{ color:'#78716C', lineHeight:1.82, marginBottom:32 }}>{t.about.body}</p>
//             <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:11 }}>
//               {t.about.values.map((v, i) => (
//                 <div key={i} style={{ background:'#F0F6F7', borderRadius:12, padding:'13px 16px', color:'#1C1917', fontWeight:600, fontSize:'.87rem', border:'1px solid #E8F0F2', display:'flex', alignItems:'center', gap:10 }}>
//                   <div style={{ width:28, height:28, background: i%2===0 ? 'linear-gradient(135deg,#C7D9DD,#3D7FC4)' : 'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
//                     <CIcon k={VAL_ICONS[i]} s={14} c="#fff" />
//                   </div>
//                   {v}
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div className="sb-reveal sb-d2">
//             <div style={{ background:'linear-gradient(135deg,#1A3263,#2A5298)', borderRadius:24, padding:42, color:'#fff', position:'relative', overflow:'hidden' }}>
//               <div style={{ position:'absolute', top:-30, right:-30, width:160, height:160, background:'rgba(199,217,221,.08)', borderRadius:'50%' }} />
//               <div style={{ position:'absolute', bottom:-20, left:-20, width:110, height:110, background:'rgba(199,217,221,.1)', borderRadius:'50%' }} />
//               <div style={{ width:50, height:50, background:'rgba(199,217,221,.15)', border:'1px solid rgba(199,217,221,.3)', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}>
//                 <Icon.Globe s={26} c="#C7D9DD" />
//               </div>
//               <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.42rem', marginBottom:14 }}>
//                 {lang==='ar' ? 'مهمتنا' : lang==='fr' ? 'Notre Mission' : 'Our Mission'}
//               </h3>
//               <p style={{ color:'rgba(199,217,221,.72)', lineHeight:1.74, marginBottom:24 }}>
//                 {lang==='ar' ? 'تمكين كل متعلم بالمهارات اللازمة للازدهار في العصر الرقمي.'
//                  : lang==='fr' ? "Doter chaque apprenant des compétences nécessaires pour prospérer à l'ère numérique."
//                  : 'Empowering every learner with the skills to thrive in the digital age.'}
//               </p>
//               {[
//                 lang==='ar' ? 'مقرها في المغرب' : lang==='fr' ? 'Basé au Maroc' : 'Based in Morocco',
//                 lang==='ar' ? 'انتشار عالمي'    : lang==='fr' ? 'Portée mondiale' : 'Global Reach',
//                 lang==='ar' ? 'محتوى عالمي المستوى' : lang==='fr' ? 'Contenu de classe mondiale' : 'World-Class Content',
//               ].map((item, i) => (
//                 <div key={i} style={{ display:'flex', alignItems:'center', gap:10, color:'rgba(199,217,221,.7)', fontSize:'.87rem', fontWeight:600, marginBottom:10 }}>
//                   <div style={{ width:20, height:20, borderRadius:'50%', background:'rgba(199,217,221,.2)', border:'1px solid rgba(199,217,221,.4)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
//                     <Icon.Check s={11} c="#C7D9DD" />
//                   </div>
//                   {item}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ══════ CERTIFICATE SHOWCASE (MOVED TO BOTTOM) ══════ */}
//       <section style={{ background:'linear-gradient(150deg,#0A1228,#1A3263)', padding:'80px 5%', position:'relative', overflow:'hidden' }}>
//         <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
//           <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:600, height:600, background:'radial-gradient(circle,rgba(199,217,221,.06) 0%,transparent 65%)', borderRadius:'50%' }} />
//         </div>
//         <div style={{ maxWidth:1100, margin:'0 auto', position:'relative' }}>
//           <div className="sb-reveal" style={{ textAlign:'center', marginBottom:48 }}>
//             <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:16 }}>
//               <div style={{ width:48, height:48, background:'rgba(199,217,221,.15)', border:'1px solid rgba(199,217,221,.3)', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center' }}>
//                 <Icon.Award s={24} c="#C7D9DD" />
//               </div>
//             </div>
//             <h2 className="section-title" style={{ color:'#fff' }}>
//               {lang === 'ar' ? 'احصل على شهادتك المعتمدة' : lang === 'fr' ? 'Obtenez votre certificat vérifié' : 'Earn Your Verified Certificate'}
//             </h2>
//             <p style={{ color:'rgba(199,217,221,.65)', fontSize:'1.03rem', maxWidth:520, margin:'0 auto' }}>
//               {lang === 'ar' 
//                 ? 'أكمل دوراتك واحصل على شهادات رقمية قابلة للتحقق تعزز مسيرتك المهنية.'
//                 : lang === 'fr'
//                 ? 'Terminez vos cours et recevez des certificats numériques vérifiables qui boostent votre carrière.'
//                 : 'Complete your courses and receive verifiable digital certificates that boost your career.'}
//             </p>
//           </div>

//           <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'center' }}>
//             <div className="sb-reveal">
//               <CertificateShowcase lang={lang} />
//             </div>
//             <div className="sb-reveal sb-d2">
//               <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
//                 {[
//                   { icon: 'Check', title: lang==='ar' ? 'شهادات معتمدة' : lang==='fr' ? 'Certificats Vérifiés' : 'Verified Certificates', desc: lang==='ar' ? 'شهادات رقمية قابلة للمشاركة على LinkedIn' : lang==='fr' ? 'Certificats numériques partageables sur LinkedIn' : 'Shareable digital certificates for LinkedIn' },
//                   { icon: 'Target', title: lang==='ar' ? 'مهارات عملية' : lang==='fr' ? 'Compétences Pratiques' : 'Practical Skills', desc: lang==='ar' ? 'تعلم من خلال مشاريع واقعية وتمارين عملية' : lang==='fr' ? 'Apprenez par des projets réels et des exercices pratiques' : 'Learn through real-world projects and hands-on exercises' },
//                   { icon: 'Users', title: lang==='ar' ? 'مدربون خبراء' : lang==='fr' ? 'Instructeurs Experts' : 'Expert Instructors', desc: lang==='ar' ? 'تعلم من محترفين ذوي خبرة في مجالهم' : lang==='fr' ? 'Apprenez auprès de professionnels expérimentés' : 'Learn from experienced professionals in their fields' },
//                   { icon: 'Globe', title: lang==='ar' ? 'اعتراف عالمي' : lang==='fr' ? 'Reconnaissance Mondiale' : 'Global Recognition', desc: lang==='ar' ? 'شهادات معترف بها من قبل الشركات في أكثر من 10 دول' : lang==='fr' ? 'Certificats reconnus par les entreprises dans plus de 10 pays' : 'Certificates recognized by companies across 10+ countries' },
//                 ].map((item, i) => (
//                   <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:14, padding:16, background:'rgba(199,217,221,.06)', borderRadius:14, border:'1px solid rgba(199,217,221,.12)' }}>
//                     <div style={{ width:36, height:36, background:'rgba(199,217,221,.15)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
//                       <CIcon k={item.icon} s={18} c="#C7D9DD" />
//                     </div>
//                     <div>
//                       <div style={{ color:'#C7D9DD', fontWeight:700, fontSize:'.95rem', marginBottom:4 }}>{item.title}</div>
//                       <div style={{ color:'rgba(199,217,221,.55)', fontSize:'.82rem', lineHeight:1.6 }}>{item.desc}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ══════ BECOME INSTRUCTOR ══════ */}
//       <section style={{ background:'linear-gradient(135deg,#F0F6F7,#E8F0F2)', padding:'80px 5%', position:'relative', overflow:'hidden' }}>
//         <div style={{ maxWidth:900, margin:'0 auto', textAlign:'center', position:'relative' }}>
//           <div className="sb-reveal" style={{ width:70, height:70, background:'rgba(199,217,221,.3)', border:'1px solid rgba(199,217,221,.4)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 22px' }}>
//             <Icon.Users s={34} c="#1A3263" />
//           </div>
//           <h2 className="sb-reveal section-title sb-d1">{t.instructor.title}</h2>
//           <p className="sb-reveal sb-d2" style={{ color:'#78716C', fontSize:'1.03rem', marginBottom:40 }}>{t.instructor.sub}</p>
//           <div className="sb-reveal sb-d3" style={{ display:'flex', justifyContent:'center', gap:22, flexWrap:'wrap', marginBottom:44 }}>
//             {t.instructor.perks.map((perk, i) => (
//               <div key={i} style={{ display:'flex', alignItems:'center', gap:8, color:'#1A3263', fontSize:'.9rem', fontWeight:600 }}>
//                 <div style={{ width:20, height:20, borderRadius:'50%', background:'rgba(199,217,221,.4)', display:'flex', alignItems:'center', justifyContent:'center' }}>
//                   <Icon.Check s={11} c="#1A3263" />
//                 </div>
//                 {perk}
//               </div>
//             ))}
//           </div>
//           <Link to="/register" style={{ textDecoration:'none' }}>
//             <button className="btn-p" style={{ fontSize:'1rem', padding:'16px 44px' }}>{t.instructor.cta} →</button>
//           </Link>
//         </div>
//       </section>

//       {/* ══════ FAQ ══════ */}
//       <section style={{ padding:'80px 5%', background:'#FFFBF0' }}>
//         <div style={{ maxWidth:780, margin:'0 auto' }}>
//           <div className="sb-reveal" style={{ textAlign:'center' }}>
//             <h2 className="section-title">{t.faq.title}</h2>
//             <p className="section-sub">{t.faq.sub}</p>
//           </div>
//           {t.faq.items.map((item, i) => (
//             <div key={i} className={`faq-item sb-reveal${openFaq===i ? ' open' : ''}`} style={{ transitionDelay:`${i*.04}s` }} onClick={() => setOpenFaq(openFaq===i ? null : i)}>
//               <div style={{ padding:'19px 22px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:14 }}>
//                 <span style={{ fontWeight:700, color:'#1C1917', fontSize:'.93rem' }}>{item.q}</span>
//                 <div style={{ flexShrink:0, transform: openFaq===i ? 'rotate(180deg)' : 'none', transition:'transform .3s' }}>
//                   <Icon.ChevronDown s={18} c="#3D7FC4" />
//                 </div>
//               </div>
//               {openFaq === i && (
//                 <div style={{ padding:'0 22px 18px', color:'#78716C', lineHeight:1.74, fontSize:'.89rem', borderTop:'1px solid #E8F0F2' }}>
//                   {item.a}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ══════ FOOTER ══════ */}
//       <footer style={{ background:'linear-gradient(135deg,#0A1228 0%,#1A3263 50%,#0A1228 100%)', padding:'58px 5% 28px', color:'#fff' }}>
//         <div style={{ maxWidth:1200, margin:'0 auto' }}>
//           <div className="foot-grid" style={{ display:'grid', gridTemplateColumns:'1.6fr repeat(3,1fr)', gap:42, marginBottom:42 }}>
//             <div>
//               <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
//                 <div style={{ width:36, height:36, background:'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
//                   <Icon.GradCap s={18} c="#C7D9DD" />
//                 </div>
//                 <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.2rem', fontWeight:700 }}>SkillBridge</span>
//               </div>
//               <p style={{ color:'rgba(199,217,221,.38)', lineHeight:1.72, fontSize:'.84rem', marginBottom:20 }}>{t.footer.tagline}</p>
//               <div style={{ display:'flex', gap:8 }}>
//                 {[<Icon.Globe s={16} c="#C7D9DD"/>, <Icon.Users s={16} c="#C7D9DD"/>, <Icon.TrendingUp s={16} c="#C7D9DD"/>, <Icon.Play s={14} c="#C7D9DD"/>].map((icon, i) => (
//                   <div key={i} style={{ width:34, height:34, background:'rgba(199,217,221,.08)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'background .2s' }}
//                     onMouseEnter={e => e.currentTarget.style.background = 'rgba(199,217,221,.2)'}
//                     onMouseLeave={e => e.currentTarget.style.background = 'rgba(199,217,221,.08)'}
//                   >{icon}</div>
//                 ))}
//               </div>
//             </div>

//             {Object.entries(t.footer.links).map(([group, links]) => (
//               <div key={group}>
//                 <h4 style={{ fontWeight:700, marginBottom:16, fontSize:'.88rem', color:'#C7D9DD' }}>{group}</h4>
//                 <ul style={{ listStyle:'none' }}>
//                   {links.map((link, j) => (
//                     <li key={j} style={{ marginBottom:10 }}>
//                       <a href="#" style={{ color:'rgba(199,217,221,.4)', textDecoration:'none', fontSize:'.82rem', transition:'color .2s' }}
//                         onMouseEnter={e => e.currentTarget.style.color = '#fff'}
//                         onMouseLeave={e => e.currentTarget.style.color = 'rgba(199,217,221,.4)'}
//                       >{link}</a>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>

//           {/* bottom bar */}
//           <div style={{ borderTop:'1px solid rgba(199,217,221,.12)', paddingTop:20, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
//             <span style={{ color:'rgba(199,217,221,.32)', fontSize:'.8rem' }}>{t.footer.copyright}</span>
//             <div style={{ display:'flex', gap:14 }}>
//               {['en','fr','ar'].map(l => (
//                 <button key={l} onClick={() => setLang(l)} style={{ background:'none', border:'none', cursor:'pointer', fontWeight:700, fontSize:'.8rem', color: lang===l ? '#C7D9DD' : 'rgba(199,217,221,.28)', transition:'color .2s', fontFamily:"'DM Sans',sans-serif" }}>
//                   {l.toUpperCase()}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }




// // import React, { useState, useEffect, useRef } from 'react';
// // import { Link } from 'react-router-dom';

// // // ─────────────────────────────────────────────────────────
// // // PALETTE
// // //  Blues  : #0E1F3D  #1A3263  #2A5298  #3D7FC4  #B4D3D9
// // //  Warms  : #F59E0B  #FBBF24  #F97316  #FDE68A
// // //  Cream  : #FFFBF0  #FFF8EE  #FEF3C7
// // //  Text   : #1C1917  #44403C  #78716C
// // // ─────────────────────────────────────────────────────────

// // // ─── SVG ICONS ──────────────────────────────────────────
// // const Icon = {
// //   Code:        ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
// //   Mobile:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
// //   Cloud:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
// //   Data:        ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
// //   Design:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
// //   Shield:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
// //   TrendingUp:  ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
// //   Globe:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
// //   Search:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
// //   BookOpen:    ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
// //   Award:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
// //   Users:       ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
// //   Star:        ({s=15,c='#F59E0B'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
// //   Play:        ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><polygon points="5 3 19 12 5 21 5 3"/></svg>,
// //   Check:       ({s=14,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>,
// //   ChevronDown: ({s=18,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>,
// //   Target:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
// //   Clock:       ({s=15,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
// //   Zap:         ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
// //   GradCap:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
// //   Ribbon:      ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 15l-2 5-5-3 7-12 7 12-5 3z"/><circle cx="12" cy="8" r="3"/></svg>,
// //   Sparkle:     ({s=24,c='currentColor'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 3c0 0-1 4-4 5 3 1 4 5 4 5s1-4 4-5c-3-1-4-5-4-5z"/><path d="M5 11c0 0-.5 2-2 2.5 1.5.5 2 2.5 2 2.5s.5-2 2-2.5c-1.5-.5-2-2.5-2-2.5z" opacity=".7"/><path d="M19 4c0 0-.5 2-2 2.5 1.5.5 2 2.5 2 2.5s.5-2 2-2.5c-1.5-.5-2-2.5-2-2.5z" opacity=".6"/></svg>,
// // };
// // const CIcon = ({k,s,c})=>{ const C=Icon[k]; return C?<C s={s} c={c}/>:null; };

// // // ─── TRANSLATIONS ────────────────────────────────────────
// // const T = {
// //   en:{dir:'ltr',nav:{courses:'Courses',about:'About',signin:'Sign In',register:'Get Started'},hero:{badge:'#1 Learning Platform in Morocco',title:['Learning That','Goes Beyond','Knowledge'],subtitle:'Skills that shape your present and build your future. Join 50,000+ learners worldwide on SkillBridge.',cta:'Start Learning Free',cta2:'Explore Courses'},stats:[{n:'50K+',l:'Active Students'},{n:'200+',l:'Expert Courses'},{n:'150+',l:'Top Instructors'},{n:'45+',l:'Countries'}],categories:{title:'Explore by Category',sub:'Find the perfect course for your goals',items:[{k:'Code',name:'Web Development',count:'45 courses'},{k:'Mobile',name:'Mobile Dev',count:'28 courses'},{k:'Cloud',name:'Cloud Computing',count:'32 courses'},{k:'Data',name:'Data Science',count:'38 courses'},{k:'Design',name:'UX/UI Design',count:'22 courses'},{k:'Shield',name:'Cyber Security',count:'18 courses'},{k:'TrendingUp',name:'Digital Marketing',count:'25 courses'},{k:'Globe',name:'Languages',count:'30 courses'}]},how:{title:'How SkillBridge Works',sub:'Your journey to mastery in 3 simple steps',steps:[{k:'Search',t:'Discover',d:'Browse hundreds of expert-led courses across all domains and skill levels.'},{k:'BookOpen',t:'Learn',d:'Access lessons anytime, anywhere. Learn at your own pace, on your schedule.'},{k:'Award',t:'Achieve',d:'Complete courses, earn certificates, and advance your career with confidence.'}]},featured:{title:'Most Popular Courses',sub:'Handpicked by our learning experts'},testimonials:{title:'What Our Students Say',sub:'Real stories from real learners',items:[{name:'Amira K.',role:'Web Developer',text:'SkillBridge completely changed my career trajectory. The courses are world-class!',av:'AK',stars:5},{name:'Youssef M.',role:'Data Analyst',text:'The Data Science track is incredibly structured. I landed my dream job in 3 months.',av:'YM',stars:5},{name:'Sofia R.',role:'UX Designer',text:'Beautiful platform, brilliant instructors. My design skills reached a whole new level.',av:'SR',stars:5}]},about:{title:'About SkillBridge',sub:"We're on a mission to make quality education accessible to everyone, everywhere.",body:'SkillBridge was born from a simple belief: great education should have no borders. We connect passionate instructors with ambitious learners across Morocco and beyond, delivering world-class skills for the digital age.',values:['Quality Content','Expert Instructors','Flexible Learning','Global Community']},instructor:{title:'Share Your Knowledge with the World',sub:'Become an instructor on SkillBridge and reach thousands of students globally.',cta:'Start Teaching Today',perks:['Join 150+ expert instructors','Earn on your own schedule','Build your personal brand','Access teaching tools']},faq:{title:'Frequently Asked Questions',sub:'Everything you need to know about SkillBridge',items:[{q:'Is SkillBridge free to use?',a:'You can browse and access many free courses. Premium courses require enrollment with affordable pricing.'},{q:'Can I learn at my own pace?',a:'Absolutely! All courses are self-paced. Learn whenever and wherever works best for you.'},{q:'Do I get a certificate after completing a course?',a:'Yes! Upon completing a course, you receive a verifiable digital certificate of completion.'},{q:'How do I become an instructor?',a:'Click "Teach on SkillBridge" and follow our simple onboarding process to start sharing your expertise.'},{q:'Is the platform available in Arabic and French?',a:'Yes! SkillBridge fully supports English, French, and Arabic including full RTL layout for Arabic.'}]},footer:{tagline:'Learning that goes beyond knowledge.',copyright:'© 2026 SkillBridge. All rights reserved.',links:{Company:['About Us','Careers','Blog','Press'],Learning:['All Courses','Categories','Instructors','Certificates'],Support:['Help Center','Contact Us','Privacy Policy','Terms of Service']}}},
// //   fr:{dir:'ltr',nav:{courses:'Cours',about:'À propos',signin:'Connexion',register:'Commencer'},hero:{badge:"Plateforme #1 au Maroc",title:["Un apprentissage","qui va au-delà","du savoir"],subtitle:"Des compétences qui façonnent votre présent. Rejoignez 50 000+ apprenants.",cta:'Commencer gratuitement',cta2:'Explorer les cours'},stats:[{n:'50K+',l:'Étudiants actifs'},{n:'200+',l:'Cours experts'},{n:'150+',l:'Instructeurs'},{n:'45+',l:'Pays'}],categories:{title:'Explorer par catégorie',sub:'Trouvez le cours parfait pour vos objectifs',items:[{k:'Code',name:'Développement Web',count:'45 cours'},{k:'Mobile',name:'Dev Mobile',count:'28 cours'},{k:'Cloud',name:'Cloud Computing',count:'32 cours'},{k:'Data',name:'Science des données',count:'38 cours'},{k:'Design',name:'Design UX/UI',count:'22 cours'},{k:'Shield',name:'Cybersécurité',count:'18 cours'},{k:'TrendingUp',name:'Marketing digital',count:'25 cours'},{k:'Globe',name:'Langues',count:'30 cours'}]},how:{title:'Comment fonctionne SkillBridge',sub:'Votre voyage vers la maîtrise en 3 étapes simples',steps:[{k:'Search',t:'Découvrir',d:"Parcourez des centaines de cours animés par des experts."},{k:'BookOpen',t:'Apprendre',d:"Accédez aux cours n'importe où, n'importe quand."},{k:'Award',t:'Réussir',d:"Obtenez des certificats et faites avancer votre carrière."}]},featured:{title:'Cours les plus populaires',sub:'Sélectionnés par nos experts pédagogiques'},testimonials:{title:'Ce que disent nos étudiants',sub:"Des histoires vraies d'apprenants réels",items:[{name:'Amira K.',role:'Développeuse Web',text:"SkillBridge a complètement changé ma carrière. Les cours sont de niveau mondial!",av:'AK',stars:5},{name:'Youssef M.',role:'Analyste données',text:"La formation Data Science est incroyablement bien structurée.",av:'YM',stars:5},{name:'Sofia R.',role:'Designer UX',text:"Plateforme magnifique. Mes compétences ont atteint un nouveau niveau.",av:'SR',stars:5}]},about:{title:'À propos de SkillBridge',sub:"Notre mission : rendre une éducation de qualité accessible à tous.",body:"SkillBridge est né d'une conviction simple : une grande éducation ne devrait avoir aucune frontière.",values:['Contenu de qualité','Instructeurs experts','Apprentissage flexible','Communauté mondiale']},instructor:{title:'Partagez vos connaissances avec le monde',sub:"Devenez instructeur sur SkillBridge.",cta:'Commencer à enseigner',perks:['Rejoignez 150+ instructeurs','Gagnez selon votre planning','Développez votre marque','Outils pédagogiques']},faq:{title:'Questions fréquemment posées',sub:'Tout ce que vous devez savoir sur SkillBridge',items:[{q:'SkillBridge est-il gratuit?',a:'Vous pouvez accéder à de nombreux cours gratuits.'},{q:'Puis-je apprendre à mon rythme?',a:'Absolument! Tous les cours sont en autonomie.'},{q:'Obtiens-je un certificat?',a:"Oui! À la fin d'un cours, vous recevez un certificat numérique."},{q:'Comment devenir instructeur?',a:"Cliquez sur 'Enseigner sur SkillBridge' et suivez notre processus."},{q:"La plateforme supporte-t-elle l'arabe?",a:"Oui! EN, FR et AR avec RTL complet."}]},footer:{tagline:"Un apprentissage qui va au-delà du savoir.",copyright:'© 2026 SkillBridge. Tous droits réservés.',links:{Entreprise:['À propos','Carrières','Blog','Presse'],Apprentissage:['Tous les cours','Catégories','Instructeurs','Certificats'],Support:["Centre d'aide",'Contactez-nous','Confidentialité','Conditions']}}},
// //   ar:{dir:'rtl',nav:{courses:'الدورات',about:'من نحن',signin:'تسجيل الدخول',register:'ابدأ الآن'},hero:{badge:'منصة التعلم الأولى في المغرب',title:['تعلّم يتجاوز','حدود المعرفة'],subtitle:'مهارات تصنع حاضرك وتبني مستقبلك. انضم إلى أكثر من 50,000 متعلم.',cta:'ابدأ التعلم مجاناً',cta2:'استكشف الدورات'},stats:[{n:'+50K',l:'طالب نشط'},{n:'+200',l:'دورة متخصصة'},{n:'+150',l:'مدرب خبير'},{n:'+45',l:'دولة'}],categories:{title:'استكشف حسب الفئة',sub:'اعثر على الدورة المثالية لأهدافك',items:[{k:'Code',name:'تطوير الويب',count:'45 دورة'},{k:'Mobile',name:'تطوير الموبايل',count:'28 دورة'},{k:'Cloud',name:'الحوسبة السحابية',count:'32 دورة'},{k:'Data',name:'علم البيانات',count:'38 دورة'},{k:'Design',name:'تصميم UX/UI',count:'22 دورة'},{k:'Shield',name:'الأمن السيبراني',count:'18 دورة'},{k:'TrendingUp',name:'التسويق الرقمي',count:'25 دورة'},{k:'Globe',name:'اللغات',count:'30 دورة'}]},how:{title:'كيف تعمل منصة SkillBridge',sub:'رحلتك نحو الإتقان في 3 خطوات بسيطة',steps:[{k:'Search',t:'اكتشف',d:'تصفح مئات الدورات التي يقودها خبراء.'},{k:'BookOpen',t:'تعلّم',d:'الوصول إلى الدروس في أي وقت وأي مكان.'},{k:'Award',t:'أنجز',d:'أكمل الدورات، احصل على الشهادات، وطور مسيرتك.'}]},featured:{title:'الدورات الأكثر شعبية',sub:'اختارها خبراء التعلم لدينا'},testimonials:{title:'ماذا يقول طلابنا',sub:'قصص حقيقية من متعلمين حقيقيين',items:[{name:'أميرة ك.',role:'مطورة ويب',text:'غيّرت SkillBridge مسار حياتي المهنية بالكامل!',av:'AK',stars:5},{name:'يوسف م.',role:'محلل بيانات',text:'حصلت على وظيفة أحلامي في 3 أشهر.',av:'YM',stars:5},{name:'صوفيا ر.',role:'مصممة UX',text:'منصة رائعة ومدربون متميزون.',av:'SR',stars:5}]},about:{title:'عن SkillBridge',sub:'مهمتنا: جعل التعليم الجيد متاحاً للجميع.',body:'وُلدت SkillBridge من اعتقاد بسيط: التعليم العظيم لا ينبغي أن تكون له حدود.',values:['محتوى عالي الجودة','مدربون خبراء','تعلم مرن','مجتمع عالمي']},instructor:{title:'شارك معرفتك مع العالم',sub:'كن مدرباً على SkillBridge.',cta:'ابدأ التدريس اليوم',perks:['انضم إلى 150+ مدرب','اكسب وفق جدولك','ابنِ علامتك','أدوات التدريس']},faq:{title:'الأسئلة الشائعة',sub:'كل ما تحتاج معرفته عن SkillBridge',items:[{q:'هل SkillBridge مجانية؟',a:'يمكنك الوصول إلى العديد من الدورات المجانية.'},{q:'هل يمكنني التعلم بوتيرتي؟',a:'بالطبع! جميع الدورات ذاتية الوتيرة.'},{q:'هل أحصل على شهادة؟',a:'نعم! شهادة رقمية قابلة للتحقق عند الإتمام.'},{q:'كيف أصبح مدرباً؟',a:'انقر على "ابدأ التدريس" واتبع عملية الانضمام.'},{q:'هل المنصة متاحة بالعربية؟',a:'نعم! مع دعم RTL كامل.'}]},footer:{tagline:'تعلّم يتجاوز حدود المعرفة.',copyright:'© 2026 SkillBridge. جميع الحقوق محفوظة.',links:{'الشركة':['من نحن','وظائف','مدونة','صحافة'],'التعلم':['جميع الدورات','الفئات','المدربون','الشهادات'],'الدعم':['مركز المساعدة','تواصل معنا','الخصوصية','الشروط']}}}
// // };

// // const MOCK_COURSES = [
// //   {k:'Globe',  title:'Complete French Beginner Course', cat:'Languages',       dur:'20 hrs', instructor:'Dr. Lefevre',  accent:'#F59E0B', bg:'#1A3263'},
// //   {k:'Code',   title:'Laravel Backend Masterclass',     cat:'Web Development', dur:'30 hrs', instructor:'Prof. Hassan', accent:'#3D7FC4', bg:'#0E1F3D'},
// //   {k:'Data',   title:'Python for Data Science',         cat:'Data Science',    dur:'45 hrs', instructor:'Dr. Amrani',   accent:'#F97316', bg:'#162240'},
// // ];
// // const VAL_ICONS = ['Target','Users','Zap','Globe'];

// // // ─────────────────────────────────────────────────────────
// // // CERTIFICATE HERO CARD
// // // ─────────────────────────────────────────────────────────
// // function CertificateHeroCard({ lang }) {
// //   const [animStep, setAnimStep] = useState(0);
// //   const [ringPct, setRingPct] = useState(0);
// //   const [showSparkle, setShowSparkle] = useState(false);

// //   // progress ring animation
// //   useEffect(() => {
// //     const t = setTimeout(() => {
// //       let p = 0;
// //       const iv = setInterval(() => {
// //         p += 2;
// //         setRingPct(Math.min(p, 97));
// //         if (p >= 97) { clearInterval(iv); setShowSparkle(true); }
// //       }, 18);
// //     }, 600);
// //     return () => clearTimeout(t);
// //   }, []);

// //   // cycle through badge highlights
// //   useEffect(() => {
// //     const iv = setInterval(() => setAnimStep(s => (s + 1) % 3), 2200);
// //     return () => clearInterval(iv);
// //   }, []);

// //   const lbl = {
// //     en: { cert: 'Certificate of Completion', issued: 'Issued to', name: 'Fatima Ezzahraa', course: 'Laravel Backend Masterclass', by: 'SkillBridge Academy', completed: 'Completion Rate', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'], badge1: 'Top Student', badge2: '30 hrs', badge3: '4.9 Rating' },
// //     fr: { cert: 'Certificat de Réussite', issued: 'Délivré à', name: 'Fatima Ezzahraa', course: 'Laravel Backend Masterclass', by: 'SkillBridge Academy', completed: 'Taux de complétion', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'], badge1: 'Top Étudiant', badge2: '30h', badge3: 'Note 4.9' },
// //     ar: { cert: 'شهادة إتمام', issued: 'صادرة لـ', name: 'فاطمة الزهراء', course: 'Laravel Backend Masterclass', by: 'أكاديمية SkillBridge', completed: 'نسبة الإتمام', skills: ['Laravel', 'PHP', 'REST API', 'MySQL'], badge1: 'أفضل طالب', badge2: '30 ساعة', badge3: 'تقييم 4.9' },
// //   }[lang] || {};

// //   // SVG circle ring
// //   const R = 42, circ = 2 * Math.PI * R;
// //   const dash = (ringPct / 100) * circ;

// //   const badges = [lbl.badge1, lbl.badge2, lbl.badge3];
// //   const badgeIcons = ['Award', 'Clock', 'Star'];
// //   const badgeColors = ['#F59E0B', '#3D7FC4', '#F97316'];

// //   return (
// //     <div style={{ position: 'relative', paddingTop: 14 }}>

// //       {/* ── main certificate card ── */}
// //       <div style={{
// //         background: 'linear-gradient(160deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.05) 100%)',
// //         backdropFilter: 'blur(28px)',
// //         border: '1px solid rgba(255,255,255,0.18)',
// //         borderRadius: 24,
// //         overflow: 'hidden',
// //         boxShadow: '0 32px 64px rgba(0,0,0,0.25)',
// //       }}>
// //         {/* gold header bar */}
// //         <div style={{
// //           background: 'linear-gradient(90deg, #1A3263, #2A5298, #F59E0B)',
// //           height: 6,
// //         }} />

// //         <div style={{ padding: '28px 28px 24px' }}>
// //           {/* logo row */}
// //           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
// //             <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
// //               <div style={{ width: 34, height: 34, background: 'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
// //                 <Icon.GradCap s={18} c="#FDE68A" />
// //               </div>
// //               <span style={{ color: '#fff', fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: '.92rem' }}>SkillBridge</span>
// //             </div>
// //             {/* sparkle */}
// //             <div style={{ opacity: showSparkle ? 1 : 0, transition: 'opacity .5s', animation: showSparkle ? 'sparkleIn .6s ease' : 'none' }}>
// //               <Icon.Sparkle s={22} c="#FBBF24" />
// //             </div>
// //           </div>

// //           {/* certificate title */}
// //           <div style={{ textAlign: 'center', marginBottom: 18 }}>
// //             <div style={{ fontSize: '.68rem', color: 'rgba(253,230,138,.7)', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>{lbl.cert}</div>
// //             <div style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.55)', marginBottom: 6 }}>{lbl.issued}</div>
// //             <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', fontWeight: 900, color: '#FDE68A', lineHeight: 1.1 }}>{lbl.name}</div>
// //             <div style={{ width: 60, height: 2, background: 'linear-gradient(90deg,transparent,#F59E0B,transparent)', margin: '10px auto 10px' }} />
// //             <div style={{ fontSize: '.8rem', color: 'rgba(180,211,217,.75)', fontWeight: 500 }}>{lbl.course}</div>
// //           </div>

// //           {/* ring + skills row */}
// //           <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
// //             {/* completion ring */}
// //             <div style={{ position: 'relative', flexShrink: 0, width: 96, height: 96 }}>
// //               <svg width="96" height="96" viewBox="0 0 96 96">
// //                 {/* bg ring */}
// //                 <circle cx="48" cy="48" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
// //                 {/* warm gold progress */}
// //                 <circle cx="48" cy="48" r={R} fill="none"
// //                   stroke="url(#ringGrad)" strokeWidth="7"
// //                   strokeLinecap="round"
// //                   strokeDasharray={`${dash} ${circ}`}
// //                   strokeDashoffset={0}
// //                   transform="rotate(-90 48 48)"
// //                   style={{ transition: 'stroke-dasharray 0.04s linear' }}
// //                 />
// //                 <defs>
// //                   <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
// //                     <stop offset="0%" stopColor="#F59E0B"/>
// //                     <stop offset="100%" stopColor="#FBBF24"/>
// //                   </linearGradient>
// //                 </defs>
// //               </svg>
// //               <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
// //                 <div style={{ color: '#FBBF24', fontWeight: 900, fontSize: '1.2rem', lineHeight: 1 }}>{ringPct}%</div>
// //                 <div style={{ color: 'rgba(255,255,255,.45)', fontSize: '.56rem', fontWeight: 600, textAlign: 'center', marginTop: 2 }}>{lbl.completed}</div>
// //               </div>
// //             </div>

// //             {/* skill tags */}
// //             <div style={{ flex: 1 }}>
// //               <div style={{ fontSize: '.7rem', color: 'rgba(180,211,217,.6)', fontWeight: 700, marginBottom: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Skills Earned</div>
// //               <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
// //                 {lbl.skills.map((sk, i) => (
// //                   <span key={i} style={{
// //                     padding: '4px 10px', borderRadius: 20, fontSize: '.7rem', fontWeight: 700,
// //                     background: i % 2 === 0 ? 'rgba(245,158,11,0.15)' : 'rgba(61,127,196,0.18)',
// //                     border: `1px solid ${i % 2 === 0 ? 'rgba(245,158,11,0.35)' : 'rgba(61,127,196,0.35)'}`,
// //                     color: i % 2 === 0 ? '#FBBF24' : '#B4D3D9',
// //                   }}>{sk}</span>
// //                 ))}
// //               </div>
// //             </div>
// //           </div>

// //           {/* issuer + seal row */}
// //           <div style={{
// //             background: 'rgba(245,158,11,0.08)',
// //             border: '1px solid rgba(245,158,11,0.2)',
// //             borderRadius: 12,
// //             padding: '10px 14px',
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'space-between',
// //           }}>
// //             <div>
// //               <div style={{ color: 'rgba(255,255,255,.4)', fontSize: '.63rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Certified by</div>
// //               <div style={{ color: '#FDE68A', fontWeight: 700, fontSize: '.82rem', marginTop: 2 }}>{lbl.by}</div>
// //             </div>
// //             {/* stamp */}
// //             <div style={{ width: 44, height: 44, borderRadius: '50%', border: '2px solid rgba(245,158,11,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(245,158,11,0.1)' }}>
// //               <Icon.Award s={20} c="#F59E0B" />
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* ── floating achievement badges ── */}
// //       {badges.map((badge, i) => {
// //         const positions = [
// //           { top: -18, right: -16 },
// //           { bottom: 60, left: -20 },
// //           { bottom: -16, right: 24 },
// //         ];
// //         const BIcon = Icon[badgeIcons[i]];
// //         return (
// //           <div key={i} style={{
// //             position: 'absolute',
// //             ...positions[i],
// //             background: 'rgba(14,31,61,0.92)',
// //             backdropFilter: 'blur(12px)',
// //             border: `1px solid ${badgeColors[i]}44`,
// //             borderRadius: 14,
// //             padding: '9px 14px',
// //             display: 'flex',
// //             alignItems: 'center',
// //             gap: 7,
// //             boxShadow: `0 8px 24px rgba(0,0,0,0.3), 0 0 0 1px ${badgeColors[i]}22`,
// //             transform: animStep === i ? 'scale(1.06) translateY(-2px)' : 'scale(1)',
// //             transition: 'transform .4s ease',
// //             zIndex: 10,
// //           }}>
// //             {BIcon && <BIcon s={14} c={badgeColors[i]} />}
// //             <span style={{ color: '#fff', fontSize: '.72rem', fontWeight: 700, whiteSpace: 'nowrap' }}>{badge}</span>
// //           </div>
// //         );
// //       })}

// //       {/* ── bottom social proof strip ── */}
// //       <div style={{
// //         marginTop: 16,
// //         background: 'rgba(255,255,255,0.07)',
// //         backdropFilter: 'blur(14px)',
// //         border: '1px solid rgba(180,211,217,0.14)',
// //         borderRadius: 14,
// //         padding: '12px 16px',
// //         display: 'flex',
// //         alignItems: 'center',
// //         gap: 12,
// //       }}>
// //         {/* stacked avatars */}
// //         <div style={{ display: 'flex' }}>
// //           {['FE','KA','NM','YM'].map((av, i) => (
// //             <div key={i} style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid rgba(14,31,61,.8)', background: `hsl(${210 + i * 30},55%,${40 + i * 6}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '.58rem', fontWeight: 700, marginLeft: i > 0 ? -8 : 0 }}>
// //               {av}
// //             </div>
// //           ))}
// //         </div>
// //         <div>
// //           <div style={{ color: '#fff', fontSize: '.75rem', fontWeight: 700 }}>
// //             {lang === 'ar' ? '+12,400 شهادة مُصدَرة هذا الشهر' : lang === 'fr' ? '+12 400 certificats émis ce mois' : '+12,400 certificates issued this month'}
// //           </div>
// //           <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
// //             {[...Array(5)].map((_, i) => <Icon.Star key={i} s={11} c="#F59E0B" />)}
// //             <span style={{ color: 'rgba(255,255,255,.45)', fontSize: '.65rem', marginLeft: 4 }}>4.9 / 5.0</span>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─────────────────────────────────────────────────────────
// // // GLOBAL CSS
// // // ─────────────────────────────────────────────────────────
// // const CSS = `
// // @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');
// // *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

// // .sb-reveal{opacity:0;transform:translateY(28px);transition:opacity .65s ease,transform .65s ease}
// // .sb-reveal.sb-visible{opacity:1;transform:translateY(0)}
// // .sb-d1{transition-delay:.08s!important}.sb-d2{transition-delay:.18s!important}
// // .sb-d3{transition-delay:.28s!important}.sb-d4{transition-delay:.38s!important}

// // @keyframes floatA{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-20px) rotate(3deg)}}
// // @keyframes floatB{0%,100%{transform:translateY(0)}50%{transform:translateY(14px)}}
// // @keyframes heroIn{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}
// // @keyframes warmPulse{0%,100%{opacity:.6}50%{opacity:1}}
// // @keyframes sparkleIn{0%{transform:scale(0) rotate(-20deg);opacity:0}60%{transform:scale(1.3) rotate(5deg)}100%{transform:scale(1) rotate(0);opacity:1}}
// // @keyframes badgePop{0%{transform:scale(1)}50%{transform:scale(1.08)}100%{transform:scale(1)}}

// // .fa{animation:floatA 7s ease-in-out infinite}
// // .fb{animation:floatB 9s ease-in-out infinite}

// // .display{font-family:'Playfair Display',serif;font-weight:900}

// // .section-title{
// //   font-family:'Playfair Display',serif;
// //   font-size:clamp(1.8rem,4vw,2.7rem);
// //   font-weight:700;color:#1C1917;margin-bottom:10px
// // }
// // .section-sub{color:#78716C;font-size:1rem;margin-bottom:44px}

// // /* warm gradient text for hero */
// // .grad-text{
// //   background:linear-gradient(135deg,#FBBF24 0%,#F59E0B 40%,#F97316 100%);
// //   -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text
// // }

// // /* primary button — warm gold */
// // .btn-p{
// //   background:linear-gradient(135deg,#F59E0B,#F97316);
// //   color:#1C1917;padding:14px 32px;border-radius:50px;border:none;
// //   font-size:1rem;font-weight:800;cursor:pointer;text-decoration:none;
// //   display:inline-block;transition:transform .2s,box-shadow .2s;
// //   box-shadow:0 4px 20px rgba(245,158,11,.45);
// //   font-family:'DM Sans',sans-serif;
// // }
// // .btn-p:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(245,158,11,.6)}

// // /* ghost button */
// // .btn-g{
// //   background:rgba(255,255,255,.1);backdrop-filter:blur(10px);
// //   color:#fff;padding:14px 32px;border-radius:50px;
// //   border:2px solid rgba(253,230,138,.35);font-size:1rem;font-weight:700;
// //   cursor:pointer;text-decoration:none;display:inline-block;
// //   transition:all .2s;font-family:'DM Sans',sans-serif;
// // }
// // .btn-g:hover{background:rgba(253,230,138,.12);border-color:rgba(253,230,138,.6);transform:translateY(-2px)}

// // /* category cards */
// // .cat-card{
// //   background:#fff;border-radius:16px;padding:26px 18px;
// //   text-align:center;cursor:pointer;transition:all .3s;
// //   border:2px solid transparent;
// //   box-shadow:0 2px 12px rgba(28,25,23,.07);
// // }
// // .cat-card:hover{transform:translateY(-6px);border-color:#F59E0B;box-shadow:0 12px 34px rgba(245,158,11,.18)}

// // /* course cards */
// // .course-card{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 20px rgba(28,25,23,.09);transition:all .3s}
// // .course-card:hover{transform:translateY(-7px);box-shadow:0 20px 48px rgba(28,25,23,.15)}

// // /* testimonial cards */
// // .test-card{background:#fff;border-radius:20px;padding:30px;box-shadow:0 4px 18px rgba(28,25,23,.06);border:1px solid #FEF3C7;transition:all .3s}
// // .test-card:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(245,158,11,.12)}

// // /* faq */
// // .faq-item{background:#fff;border-radius:12px;margin-bottom:12px;overflow:hidden;border:2px solid #FEF3C7;transition:border-color .25s;cursor:pointer}
// // .faq-item:hover{border-color:#F59E0B}
// // .faq-item.open{border-color:#F97316}

// // /* nav links */
// // .nav-a{color:rgba(255,255,255,.85);text-decoration:none;font-weight:600;transition:color .2s;font-size:.92rem;font-family:'DM Sans',sans-serif}
// // .nav-a:hover{color:#FDE68A}

// // /* step connector */
// // .step-line{width:60px;height:2px;flex-shrink:0;background:linear-gradient(90deg,#1A3263,#F59E0B)}

// // /* warm section bg */
// // .warm-bg{background:linear-gradient(135deg,#FFFBF0,#FFF8EE)}
// // .cool-bg{background:#F0F4FA}

// // @media(max-width:900px){
// //   .hero-grid{grid-template-columns:1fr!important}
// //   .about-grid{grid-template-columns:1fr!important}
// //   .stat-grid{grid-template-columns:repeat(2,1fr)!important}
// //   .step-line{display:none}
// //   .hero-visual{display:none}
// //   .foot-grid{grid-template-columns:1fr 1fr!important}
// // }
// // @media(max-width:600px){
// //   .hide-mob{display:none!important}
// //   .stat-grid{grid-template-columns:1fr 1fr}
// //   .foot-grid{grid-template-columns:1fr!important}
// //   .cat-grid{grid-template-columns:repeat(2,1fr)!important}
// // }
// // @media(min-width:601px){.show-mob{display:none!important}}
// // `;

// // // ─────────────────────────────────────────────────────────
// // // MAIN
// // // ─────────────────────────────────────────────────────────
// // export default function HomePage() {
// //   const [lang, setLang]         = useState('en');
// //   const [menuOpen, setMenuOpen] = useState(false);
// //   const [scrolled, setScrolled] = useState(false);
// //   const [openFaq, setOpenFaq]   = useState(null);
// //   const t = T[lang];

// //   useEffect(() => {
// //     const id = 'sb-hp-style';
// //     if (!document.getElementById(id)) {
// //       const el = document.createElement('style');
// //       el.id = id; el.textContent = CSS;
// //       document.head.appendChild(el);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     const fn = () => setScrolled(window.scrollY > 50);
// //     window.addEventListener('scroll', fn);
// //     return () => window.removeEventListener('scroll', fn);
// //   }, []);

// //   useEffect(() => {
// //     const io = new IntersectionObserver(
// //       entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('sb-visible'); }),
// //       { threshold: 0.1 }
// //     );
// //     document.querySelectorAll('.sb-reveal').forEach(el => io.observe(el));
// //     return () => io.disconnect();
// //   }, [lang]);

// //   const cl = f =>
// //     lang==='ar' ? {instructor:'المدرب',view:'عرض الدورة'}[f]
// //     : lang==='fr' ? {instructor:'Instructeur',view:'Voir le cours'}[f]
// //     : {instructor:'Instructor',view:'View Course'}[f];

// //   return (
// //     <div dir={t.dir} style={{ fontFamily:"'DM Sans',sans-serif", color:'#1C1917', background:'#F0F4FA' }}>

// //       {/* ══════ NAVBAR ══════ */}
// //       <nav style={{
// //         position:'fixed', top:0, left:0, right:0, zIndex:1000,
// //         background: scrolled ? 'rgba(10,18,40,0.97)' : 'transparent',
// //         backdropFilter: scrolled ? 'blur(20px)' : 'none',
// //         transition:'all .4s ease',
// //         boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,.28)' : 'none',
// //       }}>
// //         <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 5%', display:'flex', alignItems:'center', justifyContent:'space-between', height:70 }}>
// //           {/* Logo */}
// //           <Link to="/" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:10 }}>
// //             <div style={{ width:38, height:38, background:'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
// //               <Icon.GradCap s={20} c="#FDE68A" />
// //             </div>
// //             <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.35rem', fontWeight:700, color:'#fff' }}>SkillBridge</span>
// //           </Link>

// //           {/* Desktop nav */}
// //           <div className="hide-mob" style={{ display:'flex', gap:28, alignItems:'center' }}>
// //             <a href="#categories" className="nav-a">{t.nav.courses}</a>
// //             <a href="#about"      className="nav-a">{t.nav.about}</a>

// //             {/* Lang switcher */}
// //             <div style={{ display:'flex', gap:3, background:'rgba(253,230,138,.1)', borderRadius:30, padding:4 }}>
// //               {['en','fr','ar'].map(l => (
// //                 <button key={l} onClick={() => setLang(l)} style={{
// //                   padding:'4px 12px', borderRadius:20, border:'none', cursor:'pointer',
// //                   fontWeight:700, fontSize:12, transition:'all .2s',
// //                   background: lang===l ? '#F59E0B' : 'transparent',
// //                   color: lang===l ? '#1C1917' : 'rgba(255,255,255,.6)',
// //                   fontFamily:"'DM Sans',sans-serif",
// //                 }}>{l.toUpperCase()}</button>
// //               ))}
// //             </div>

// //             <Link to="/login" style={{ textDecoration:'none', padding:'8px 20px', border:'1.5px solid rgba(253,230,138,.3)', borderRadius:30, color:'#FDE68A', fontWeight:600, fontSize:'.88rem', transition:'all .2s' }}
// //               onMouseEnter={e => { e.currentTarget.style.borderColor='#F59E0B'; e.currentTarget.style.background='rgba(245,158,11,.1)'; }}
// //               onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(253,230,138,.3)'; e.currentTarget.style.background='transparent'; }}
// //             >{t.nav.signin}</Link>

// //             <Link to="/register" style={{ textDecoration:'none' }}>
// //               <button className="btn-p" style={{ padding:'10px 22px', fontSize:'.88rem' }}>{t.nav.register}</button>
// //             </Link>
// //           </div>

// //           <button className="show-mob" onClick={() => setMenuOpen(!menuOpen)} style={{ background:'none', border:'none', cursor:'pointer', color:'#FDE68A', fontSize:'1.5rem', lineHeight:1 }}>
// //             {menuOpen ? '✕' : '☰'}
// //           </button>
// //         </div>

// //         {menuOpen && (
// //           <div style={{ background:'rgba(10,18,40,.97)', padding:'16px 5% 24px', display:'flex', flexDirection:'column', gap:14 }}>
// //             <a href="#categories" className="nav-a" onClick={() => setMenuOpen(false)}>{t.nav.courses}</a>
// //             <a href="#about"      className="nav-a" onClick={() => setMenuOpen(false)}>{t.nav.about}</a>
// //             <div style={{ display:'flex', gap:6 }}>
// //               {['en','fr','ar'].map(l => (
// //                 <button key={l} onClick={() => { setLang(l); setMenuOpen(false); }} style={{ padding:'6px 14px', borderRadius:20, border:'none', cursor:'pointer', fontWeight:700, background: lang===l ? '#F59E0B' : 'rgba(245,158,11,.15)', color: lang===l ? '#1C1917' : '#fff', fontFamily:"'DM Sans',sans-serif" }}>{l.toUpperCase()}</button>
// //               ))}
// //             </div>
// //             <Link to="/login" className="nav-a" onClick={() => setMenuOpen(false)}>{t.nav.signin}</Link>
// //             <Link to="/register" style={{ textDecoration:'none' }} onClick={() => setMenuOpen(false)}>
// //               <button className="btn-p">{t.nav.register}</button>
// //             </Link>
// //           </div>
// //         )}
// //       </nav>

// //       {/* ══════ HERO ══════ */}
// //       <section style={{
// //         minHeight:'100vh',
// //         background:'linear-gradient(150deg,#0A1228 0%,#1A3263 35%,#162240 65%,#0E1F3D 100%)',
// //         position:'relative', overflow:'hidden',
// //         display:'flex', alignItems:'center',
// //         padding:'100px 5% 60px',
// //       }}>
// //         {/* warm glow blobs */}
// //         <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
// //           {/* cool blue blobs */}
// //           <div className="fa" style={{ position:'absolute', top:'5%', left:'0%', width:380, height:380, background:'radial-gradient(circle,rgba(42,82,152,.22) 0%,transparent 65%)', borderRadius:'50%' }} />
// //           <div className="fb" style={{ position:'absolute', bottom:'8%', right:'0%', width:300, height:300, background:'radial-gradient(circle,rgba(61,127,196,.18) 0%,transparent 65%)', borderRadius:'50%' }} />
// //           {/* warm amber glow — the KEY addition */}
// //           <div className="fa" style={{ position:'absolute', top:'18%', right:'12%', width:220, height:220, background:'radial-gradient(circle,rgba(245,158,11,.14) 0%,transparent 70%)', borderRadius:'50%', animationDelay:'-2s' }} />
// //           <div className="fb" style={{ position:'absolute', bottom:'22%', left:'28%', width:160, height:160, background:'radial-gradient(circle,rgba(249,115,22,.1) 0%,transparent 70%)', borderRadius:'50%', animationDelay:'-5s' }} />
// //           {/* dot grid */}
// //           <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(253,230,138,.04) 1px,transparent 1px)', backgroundSize:'48px 48px' }} />
// //           {/* diagonal warm stripe */}
// //           <div style={{ position:'absolute', top:0, right:'25%', width:'1px', height:'100%', background:'linear-gradient(180deg,transparent,rgba(245,158,11,.1),transparent)', transform:'rotate(12deg)', transformOrigin:'top' }} />
// //         </div>

// //         <div className="hero-grid" style={{ maxWidth:1200, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center', width:'100%', position:'relative' }}>
// //           {/* LEFT */}
// //           <div>
// //             {/* badge */}
// //             <div style={{ animation:'heroIn 1s ease 0s both', display:'inline-flex', alignItems:'center', gap:8, background:'rgba(245,158,11,.12)', border:'1px solid rgba(245,158,11,.28)', borderRadius:30, padding:'8px 18px', marginBottom:28 }}>
// //               <div style={{ width:7, height:7, borderRadius:'50%', background:'#F59E0B', animation:'warmPulse 2s ease-in-out infinite' }} />
// //               <span style={{ fontSize:'.79rem', color:'#FDE68A', fontWeight:700 }}>{t.hero.badge}</span>
// //             </div>

// //             {/* title */}
// //             <h1 className="display" style={{ fontSize:'clamp(2.4rem,5.5vw,4.8rem)', lineHeight:1.08, color:'#fff', animation:'heroIn 1s ease .2s both' }}>
// //               {t.hero.title.map((line, i) => (
// //                 <span key={i} style={{ display:'block' }}>
// //                   {i === t.hero.title.length - 1
// //                     ? <span className="grad-text">{line}</span>
// //                     : line}
// //                 </span>
// //               ))}
// //             </h1>

// //             {/* subtitle */}
// //             <p style={{ color:'rgba(253,230,138,.7)', fontSize:'1.04rem', lineHeight:1.78, marginTop:24, marginBottom:40, maxWidth:480, animation:'heroIn 1s ease .45s both' }}>
// //               {t.hero.subtitle}
// //             </p>

// //             {/* CTAs */}
// //             <div style={{ display:'flex', gap:14, flexWrap:'wrap', animation:'heroIn 1s ease .7s both' }}>
// //               <Link to="/register" className="btn-p">{t.hero.cta}</Link>
// //               <a href="#featured" className="btn-g">{t.hero.cta2} →</a>
// //             </div>

// //             {/* mini stats */}
// //             <div style={{ display:'flex', gap:32, marginTop:50, flexWrap:'wrap', animation:'heroIn 1s ease .95s both' }}>
// //               {t.stats.slice(0,3).map((s, i) => (
// //                 <div key={i}>
// //                   <div className="display" style={{ fontSize:'1.85rem', color:'#FBBF24' }}>{s.n}</div>
// //                   <div style={{ fontSize:'.75rem', color:'rgba(253,230,138,.52)', fontWeight:600 }}>{s.l}</div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* RIGHT — Certificate Card */}
// //           <div className="hero-visual" style={{ animation:'heroIn 1s ease .5s both' }}>
// //             <CertificateHeroCard lang={lang} />
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════ STATS BAND ══════ */}
// //       <section style={{ background:'linear-gradient(135deg,#1A3263,#2A5298)', padding:'52px 5%' }}>
// //         <div className="stat-grid" style={{ maxWidth:1000, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:18 }}>
// //           {t.stats.map((s, i) => (
// //             <div key={i} className="sb-reveal" style={{ background:'rgba(253,230,138,.08)', border:'1px solid rgba(245,158,11,.2)', borderRadius:16, padding:'20px 18px', textAlign:'center', transitionDelay:`${i*.07}s` }}>
// //               <div className="display" style={{ fontSize:'2rem', color:'#FBBF24' }}>{s.n}</div>
// //               <div style={{ color:'rgba(253,230,138,.65)', fontSize:'.84rem', fontWeight:600, marginTop:4 }}>{s.l}</div>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ══════ CATEGORIES ══════ */}
// //       <section id="categories" style={{ padding:'80px 5%', background:'#F0F4FA' }}>
// //         <div style={{ maxWidth:1200, margin:'0 auto' }}>
// //           <div className="sb-reveal" style={{ textAlign:'center' }}>
// //             <h2 className="section-title">{t.categories.title}</h2>
// //             <p className="section-sub">{t.categories.sub}</p>
// //           </div>
// //           <div className="cat-grid" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
// //             {t.categories.items.map((c, i) => (
// //               <div key={i} className={`cat-card sb-reveal sb-d${(i%4)+1}`} style={{ transitionDelay:`${i*.05}s` }}>
// //                 <div style={{ width:52, height:52, background: i%2===0 ? 'linear-gradient(135deg,#FEF3C7,#FDE68A)' : 'linear-gradient(135deg,#EAF2F8,#D4E8EF)', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>
// //                   <CIcon k={c.k} s={24} c={ i%2===0 ? '#B45309' : '#1A3263' } />
// //                 </div>
// //                 <div style={{ fontWeight:700, color:'#1C1917', fontSize:'.9rem', marginBottom:4 }}>{c.name}</div>
// //                 <div style={{ color:'#F59E0B', fontSize:'.74rem', fontWeight:700 }}>{c.count}</div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════ HOW IT WORKS ══════ */}
// //       <section style={{ background:'#fff', padding:'80px 5%' }}>
// //         <div style={{ maxWidth:1000, margin:'0 auto' }}>
// //           <div className="sb-reveal" style={{ textAlign:'center' }}>
// //             <h2 className="section-title">{t.how.title}</h2>
// //             <p className="section-sub">{t.how.sub}</p>
// //           </div>
// //           <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:16, flexWrap:'wrap' }}>
// //             {t.how.steps.map((step, i) => (
// //               <React.Fragment key={i}>
// //                 <div className={`sb-reveal sb-d${i+1}`} style={{ textAlign:'center', maxWidth:260, flex:'1 1 200px' }}>
// //                   {/* icon with alternating warm/cool */}
// //                   <div style={{ width:74, height:74, background: i===1 ? 'linear-gradient(135deg,#1A3263,#3D7FC4)' : 'linear-gradient(135deg,#F59E0B,#F97316)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px', boxShadow: i===1 ? '0 8px 28px rgba(26,50,99,.26)' : '0 8px 28px rgba(245,158,11,.32)' }}>
// //                     <CIcon k={step.k} s={32} c="#fff" />
// //                   </div>
// //                   <div style={{ background:'#FFFBF0', borderRadius:16, padding:22, border:'1px solid #FEF3C7' }}>
// //                     <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.08rem', fontWeight:700, color:'#1C1917', marginBottom:10 }}>{step.t}</div>
// //                     <p style={{ color:'#78716C', fontSize:'.86rem', lineHeight:1.68 }}>{step.d}</p>
// //                     <div style={{ width:26, height:26, background: i===1 ? 'linear-gradient(135deg,#1A3263,#3D7FC4)' : 'linear-gradient(135deg,#F59E0B,#F97316)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:'.78rem', margin:'-13px auto 0', position:'relative' }}>{i+1}</div>
// //                   </div>
// //                 </div>
// //                 {i < t.how.steps.length - 1 && <div className="step-line" />}
// //               </React.Fragment>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════ FEATURED COURSES ══════ */}
// //       <section id="featured" style={{ padding:'80px 5%', background:'#F0F4FA' }}>
// //         <div style={{ maxWidth:1200, margin:'0 auto' }}>
// //           <div className="sb-reveal" style={{ textAlign:'center' }}>
// //             <h2 className="section-title">{t.featured.title}</h2>
// //             <p className="section-sub">{t.featured.sub}</p>
// //           </div>
// //           <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:24 }}>
// //             {MOCK_COURSES.map((course, i) => (
// //               <div key={i} className={`course-card sb-reveal sb-d${i+1}`}>
// //                 <div style={{ height:175, background:`linear-gradient(135deg,${course.bg},${course.accent}33)`, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', borderBottom:'1px solid #FEF3C7' }}>
// //                   <div style={{ width:70, height:70, background:'rgba(255,255,255,.1)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(10px)', border:'1px solid rgba(255,255,255,.16)' }}>
// //                     <CIcon k={course.k} s={36} c={course.accent} />
// //                   </div>
// //                   <span style={{ position:'absolute', top:12, left:12, background:'linear-gradient(135deg,#F59E0B,#F97316)', color:'#fff', borderRadius:20, padding:'4px 12px', fontSize:'.68rem', fontWeight:800, boxShadow:'0 2px 8px rgba(245,158,11,.4)' }}>Bestseller</span>
// //                   <span style={{ position:'absolute', top:12, right:12, background:'rgba(10,18,40,.5)', backdropFilter:'blur(8px)', color:'#FDE68A', borderRadius:20, padding:'4px 12px', fontSize:'.68rem', fontWeight:600 }}>{course.cat}</span>
// //                 </div>
// //                 <div style={{ padding:22 }}>
// //                   <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.02rem', fontWeight:700, color:'#1C1917', marginBottom:8 }}>{course.title}</h3>
// //                   <p style={{ color:'#A8A29E', fontSize:'.8rem', marginBottom:16 }}>{cl('instructor')}: {course.instructor}</p>
// //                   <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
// //                     <span style={{ color:'#F59E0B', fontWeight:700, fontSize:'.84rem', display:'flex', alignItems:'center', gap:5 }}>
// //                       <Icon.Clock s={14} c="#F59E0B" /> {course.dur}
// //                     </span>
// //                     <Link to="/register" style={{ textDecoration:'none' }}>
// //                       <button className="btn-p" style={{ padding:'9px 18px', fontSize:'.78rem' }}>{cl('view')}</button>
// //                     </Link>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════ TESTIMONIALS ══════ */}
// //       <section style={{ background:'linear-gradient(135deg,#FFFBF0,#FFF8EE)', padding:'80px 5%' }}>
// //         <div style={{ maxWidth:1100, margin:'0 auto' }}>
// //           <div className="sb-reveal" style={{ textAlign:'center' }}>
// //             <h2 className="section-title">{t.testimonials.title}</h2>
// //             <p className="section-sub">{t.testimonials.sub}</p>
// //           </div>
// //           <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(285px,1fr))', gap:24 }}>
// //             {t.testimonials.items.map((item, i) => (
// //               <div key={i} className={`test-card sb-reveal sb-d${i+1}`}>
// //                 <div style={{ display:'flex', gap:2, marginBottom:16 }}>
// //                   {[...Array(item.stars)].map((_, s) => <Icon.Star key={s} s={14} c="#F59E0B" />)}
// //                 </div>
// //                 <p style={{ color:'#44403C', lineHeight:1.74, marginBottom:22, fontSize:'.91rem', fontStyle:'italic' }}>"{item.text}"</p>
// //                 <div style={{ display:'flex', alignItems:'center', gap:12 }}>
// //                   <div style={{ width:42, height:42, background:'linear-gradient(135deg,#F59E0B,#F97316)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:'.78rem', boxShadow:'0 4px 12px rgba(245,158,11,.35)' }}>
// //                     {item.av}
// //                   </div>
// //                   <div>
// //                     <div style={{ fontWeight:700, color:'#1C1917' }}>{item.name}</div>
// //                     <div style={{ color:'#F59E0B', fontSize:'.76rem', fontWeight:700 }}>{item.role}</div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════ ABOUT ══════ */}
// //       <section id="about" style={{ padding:'80px 5%', background:'#fff' }}>
// //         <div className="about-grid" style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'center' }}>
// //           <div className="sb-reveal">
// //             <h2 className="section-title">{t.about.title}</h2>
// //             <p style={{ fontSize:'1rem', color:'#F59E0B', fontWeight:700, marginBottom:14 }}>{t.about.sub}</p>
// //             <p style={{ color:'#78716C', lineHeight:1.82, marginBottom:32 }}>{t.about.body}</p>
// //             <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:11 }}>
// //               {t.about.values.map((v, i) => (
// //                 <div key={i} style={{ background:'#FFFBF0', borderRadius:12, padding:'13px 16px', color:'#1C1917', fontWeight:600, fontSize:'.87rem', border:'1px solid #FDE68A', display:'flex', alignItems:'center', gap:10 }}>
// //                   <div style={{ width:28, height:28, background: i%2===0 ? 'linear-gradient(135deg,#F59E0B,#F97316)' : 'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
// //                     <CIcon k={VAL_ICONS[i]} s={14} c="#fff" />
// //                   </div>
// //                   {v}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //           <div className="sb-reveal sb-d2">
// //             <div style={{ background:'linear-gradient(135deg,#1A3263,#2A5298)', borderRadius:24, padding:42, color:'#fff', position:'relative', overflow:'hidden' }}>
// //               <div style={{ position:'absolute', top:-30, right:-30, width:160, height:160, background:'rgba(245,158,11,.08)', borderRadius:'50%' }} />
// //               <div style={{ position:'absolute', bottom:-20, left:-20, width:110, height:110, background:'rgba(249,115,22,.1)', borderRadius:'50%' }} />
// //               <div style={{ width:50, height:50, background:'rgba(245,158,11,.15)', border:'1px solid rgba(245,158,11,.3)', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}>
// //                 <Icon.Globe s={26} c="#F59E0B" />
// //               </div>
// //               <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.42rem', marginBottom:14 }}>
// //                 {lang==='ar' ? 'مهمتنا' : lang==='fr' ? 'Notre Mission' : 'Our Mission'}
// //               </h3>
// //               <p style={{ color:'rgba(253,230,138,.72)', lineHeight:1.74, marginBottom:24 }}>
// //                 {lang==='ar' ? 'تمكين كل متعلم بالمهارات اللازمة للازدهار في العصر الرقمي.'
// //                  : lang==='fr' ? "Doter chaque apprenant des compétences nécessaires pour prospérer à l'ère numérique."
// //                  : 'Empowering every learner with the skills to thrive in the digital age.'}
// //               </p>
// //               {[
// //                 lang==='ar' ? 'مقرها في المغرب' : lang==='fr' ? 'Basé au Maroc' : 'Based in Morocco',
// //                 lang==='ar' ? 'انتشار عالمي'    : lang==='fr' ? 'Portée mondiale' : 'Global Reach',
// //                 lang==='ar' ? 'محتوى عالمي المستوى' : lang==='fr' ? 'Contenu de classe mondiale' : 'World-Class Content',
// //               ].map((item, i) => (
// //                 <div key={i} style={{ display:'flex', alignItems:'center', gap:10, color:'rgba(253,230,138,.7)', fontSize:'.87rem', fontWeight:600, marginBottom:10 }}>
// //                   <div style={{ width:20, height:20, borderRadius:'50%', background:'rgba(245,158,11,.2)', border:'1px solid rgba(245,158,11,.4)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
// //                     <Icon.Check s={11} c="#F59E0B" />
// //                   </div>
// //                   {item}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ══════ BECOME INSTRUCTOR ══════ */}
// //       <section style={{ background:'linear-gradient(150deg,#0A1228,#1A3263)', padding:'80px 5%', position:'relative', overflow:'hidden' }}>
// //         {/* warm glow accent */}
// //         <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:500, height:500, background:'radial-gradient(circle,rgba(245,158,11,.08) 0%,transparent 65%)', borderRadius:'50%', pointerEvents:'none' }} />
// //         <div style={{ maxWidth:900, margin:'0 auto', textAlign:'center', position:'relative' }}>
// //           <div className="sb-reveal" style={{ width:70, height:70, background:'rgba(245,158,11,.12)', border:'1px solid rgba(245,158,11,.28)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 22px' }}>
// //             <Icon.Users s={34} c="#F59E0B" />
// //           </div>
// //           <h2 className="sb-reveal section-title sb-d1" style={{ color:'#fff' }}>{t.instructor.title}</h2>
// //           <p className="sb-reveal sb-d2" style={{ color:'rgba(253,230,138,.65)', fontSize:'1.03rem', marginBottom:40 }}>{t.instructor.sub}</p>
// //           <div className="sb-reveal sb-d3" style={{ display:'flex', justifyContent:'center', gap:22, flexWrap:'wrap', marginBottom:44 }}>
// //             {t.instructor.perks.map((perk, i) => (
// //               <div key={i} style={{ display:'flex', alignItems:'center', gap:8, color:'rgba(253,230,138,.82)', fontSize:'.9rem', fontWeight:600 }}>
// //                 <div style={{ width:20, height:20, borderRadius:'50%', background:'rgba(245,158,11,.25)', display:'flex', alignItems:'center', justifyContent:'center' }}>
// //                   <Icon.Check s={11} c="#F59E0B" />
// //                 </div>
// //                 {perk}
// //               </div>
// //             ))}
// //           </div>
// //           <Link to="/register" style={{ textDecoration:'none' }}>
// //             <button className="btn-p" style={{ fontSize:'1rem', padding:'16px 44px' }}>{t.instructor.cta} →</button>
// //           </Link>
// //         </div>
// //       </section>

// //       {/* ══════ FAQ ══════ */}
// //       <section style={{ padding:'80px 5%', background:'#FFFBF0' }}>
// //         <div style={{ maxWidth:780, margin:'0 auto' }}>
// //           <div className="sb-reveal" style={{ textAlign:'center' }}>
// //             <h2 className="section-title">{t.faq.title}</h2>
// //             <p className="section-sub">{t.faq.sub}</p>
// //           </div>
// //           {t.faq.items.map((item, i) => (
// //             <div key={i} className={`faq-item sb-reveal${openFaq===i ? ' open' : ''}`} style={{ transitionDelay:`${i*.04}s` }} onClick={() => setOpenFaq(openFaq===i ? null : i)}>
// //               <div style={{ padding:'19px 22px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:14 }}>
// //                 <span style={{ fontWeight:700, color:'#1C1917', fontSize:'.93rem' }}>{item.q}</span>
// //                 <div style={{ flexShrink:0, transform: openFaq===i ? 'rotate(180deg)' : 'none', transition:'transform .3s' }}>
// //                   <Icon.ChevronDown s={18} c="#F59E0B" />
// //                 </div>
// //               </div>
// //               {openFaq === i && (
// //                 <div style={{ padding:'0 22px 18px', color:'#78716C', lineHeight:1.74, fontSize:'.89rem', borderTop:'1px solid #FEF3C7' }}>
// //                   {item.a}
// //                 </div>
// //               )}
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ══════ FOOTER ══════ */}
// //       <footer style={{ background:'linear-gradient(135deg,#0A1228 0%,#1A3263 50%,#0A1228 100%)', padding:'58px 5% 28px', color:'#fff' }}>
// //         <div style={{ maxWidth:1200, margin:'0 auto' }}>
// //           <div className="foot-grid" style={{ display:'grid', gridTemplateColumns:'1.6fr repeat(3,1fr)', gap:42, marginBottom:42 }}>
// //             <div>
// //               <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
// //                 <div style={{ width:36, height:36, background:'linear-gradient(135deg,#1A3263,#3D7FC4)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
// //                   <Icon.GradCap s={18} c="#FDE68A" />
// //                 </div>
// //                 <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.2rem', fontWeight:700 }}>SkillBridge</span>
// //               </div>
// //               <p style={{ color:'rgba(253,230,138,.38)', lineHeight:1.72, fontSize:'.84rem', marginBottom:20 }}>{t.footer.tagline}</p>
// //               {/* warm social icons */}
// //               <div style={{ display:'flex', gap:8 }}>
// //                 {[<Icon.Globe s={16} c="#F59E0B"/>, <Icon.Users s={16} c="#F59E0B"/>, <Icon.TrendingUp s={16} c="#F59E0B"/>, <Icon.Play s={14} c="#F59E0B"/>].map((icon, i) => (
// //                   <div key={i} style={{ width:34, height:34, background:'rgba(245,158,11,.08)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'background .2s' }}
// //                     onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,158,11,.2)'}
// //                     onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,158,11,.08)'}
// //                   >{icon}</div>
// //                 ))}
// //               </div>
// //             </div>

// //             {Object.entries(t.footer.links).map(([group, links]) => (
// //               <div key={group}>
// //                 <h4 style={{ fontWeight:700, marginBottom:16, fontSize:'.88rem', color:'#FDE68A' }}>{group}</h4>
// //                 <ul style={{ listStyle:'none' }}>
// //                   {links.map((link, j) => (
// //                     <li key={j} style={{ marginBottom:10 }}>
// //                       <a href="#" style={{ color:'rgba(253,230,138,.4)', textDecoration:'none', fontSize:'.82rem', transition:'color .2s' }}
// //                         onMouseEnter={e => e.currentTarget.style.color = '#fff'}
// //                         onMouseLeave={e => e.currentTarget.style.color = 'rgba(253,230,138,.4)'}
// //                       >{link}</a>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             ))}
// //           </div>

// //           {/* bottom bar */}
// //           <div style={{ borderTop:'1px solid rgba(245,158,11,.12)', paddingTop:20, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
// //             <span style={{ color:'rgba(253,230,138,.32)', fontSize:'.8rem' }}>{t.footer.copyright}</span>
// //             <div style={{ display:'flex', gap:14 }}>
// //               {['en','fr','ar'].map(l => (
// //                 <button key={l} onClick={() => setLang(l)} style={{ background:'none', border:'none', cursor:'pointer', fontWeight:700, fontSize:'.8rem', color: lang===l ? '#F59E0B' : 'rgba(253,230,138,.28)', transition:'color .2s', fontFamily:"'DM Sans',sans-serif" }}>
// //                   {l.toUpperCase()}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// ═══════════════════════════════════════════════════════
//  DESIGN TOKENS  ← update colors here in one place
// ═══════════════════════════════════════════════════════
const CLR = {
  // Greens — primary brand color
  green:      '#C7D9DD',
  greenMid:   '#8BBFC6',
  greenDark:  '#4A9AA2',

  // Navys — dark surfaces & hero background
  navyDark:   '#0E1F3D',
  navyMid:    '#1A3263',

  // Orange — warm accent (step numbers, buttons, highlights)
  orange:     '#F97316',
  orangeHover:'#EA6B0E',

  // Backgrounds
  bg:         '#F0F6F7',   // cool light (default page bg)
  bgWarm:     '#FFFBF0',   // warm cream (alternating sections)

  // Text
  text:       '#1C1917',
  textMid:    '#44403C',
  textSub:    '#78716C',

  // Borders & whites
  border:     '#E8F0F2',
  white:      '#FFFFFF',
};

// ═══════════════════════════════════════════════════════
//  ICONS  ← inline SVGs, no npm icon library needed
// ═══════════════════════════════════════════════════════
const ICONS = {
  Code:     ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  Mobile:   ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  Cloud:    ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
  Data:     ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  Design:   ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
  Shield:   ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Trending: ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Globe:    ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Search:   ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Book:     ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  Award:    ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  Users:    ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Star:     ({s=14,c='#F59E0B'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Check:    ({s=14,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>,
  ChevDown: ({s=18,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>,
  GradCap:  ({s=24,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
  Clock:    ({s=14,c='currentColor'}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
};

// Helper: render any icon by name string
const Icon = ({ name, size = 24, color = 'currentColor' }) => {
  const C = ICONS[name];
  return C ? <C s={size} c={color} /> : null;
};

// ═══════════════════════════════════════════════════════
//  GLOBAL CSS  ← all shared styles in one place
// ═══════════════════════════════════════════════════════
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Reveal-on-scroll animation ── */
.reveal { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
.d1 { transition-delay: .1s !important; }
.d2 { transition-delay: .2s !important; }
.d3 { transition-delay: .3s !important; }
.d4 { transition-delay: .4s !important; }

/* ── Floating blobs in hero ── */
@keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
@keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(14px)} }
.float1 { animation: float1 7s ease-in-out infinite; }
.float2 { animation: float2 9s ease-in-out infinite; }

/* ── Hero entrance ── */
@keyframes heroIn { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }

/* ── Navigation links ── */
.nav-link {
  color: rgba(255,255,255,.85); text-decoration: none;
  font-weight: 600; font-size: .92rem; transition: color .2s;
}
.nav-link:hover { color: #C7D9DD; }

/* ── Category cards ── */
.cat-card {
  background: #fff; border-radius: 16px; padding: 26px 18px;
  text-align: center; cursor: pointer; transition: all .3s;
  border: 2px solid transparent; box-shadow: 0 2px 12px rgba(0,0,0,.07);
}
.cat-card:hover { transform: translateY(-6px); border-color: #C7D9DD; box-shadow: 0 12px 32px rgba(199,217,221,.25); }

/* ── Course cards ── */
.course-card {
  background: #fff; border-radius: 20px; overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,.08); transition: all .3s;
}
.course-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(0,0,0,.14); }

/* ── Testimonial cards ── */
.test-card {
  background: #fff; border-radius: 20px; padding: 28px;
  box-shadow: 0 4px 18px rgba(0,0,0,.06); border: 1px solid #E8F0F2; transition: all .3s;
}
.test-card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(199,217,221,.15); }

/* ── FAQ accordion ── */
.faq-item {
  background: #fff; border-radius: 12px; margin-bottom: 12px;
  overflow: hidden; border: 2px solid #E8F0F2;
  transition: border-color .25s; cursor: pointer;
}
.faq-item:hover { border-color: #C7D9DD; }
.faq-item.open  { border-color: #F97316; }

/* ── Buttons ── */

/* Primary — green gradient */
.btn-primary {
  background: linear-gradient(135deg, #C7D9DD, #4A9AA2);
  color: #0E1F3D; padding: 14px 32px; border-radius: 50px; border: none;
  font-size: 1rem; font-weight: 800; cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  box-shadow: 0 4px 20px rgba(199,217,221,.45);
  transition: all .2s; text-decoration: none; display: inline-block;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(199,217,221,.6); }

/* Ghost — transparent with green border */
.btn-ghost {
  background: rgba(199,217,221,.1); backdrop-filter: blur(10px);
  color: #C7D9DD; padding: 14px 32px; border-radius: 50px;
  border: 2px solid rgba(199,217,221,.35);
  font-size: 1rem; font-weight: 700; cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  text-decoration: none; display: inline-block; transition: all .2s;
}
.btn-ghost:hover { background: rgba(199,217,221,.2); border-color: rgba(199,217,221,.6); transform: translateY(-2px); }

/* Warm — orange gradient (used for "View Course", CTAs, instructor) */
.btn-warm {
  background: linear-gradient(135deg, #F97316, #FB923C);
  color: #fff; padding: 10px 24px; border-radius: 50px; border: none;
  font-weight: 700; font-size: .9rem; cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  box-shadow: 0 4px 16px rgba(249,115,22,.35); transition: all .2s;
}
.btn-warm:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(249,115,22,.48); }

/* ── Typography helpers ── */
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 700; color: #1C1917; margin-bottom: 10px;
}
.section-sub { color: #78716C; font-size: 1rem; margin-bottom: 44px; }

/* ── Responsive breakpoints ── */
@media (max-width: 900px) {
  .hero-grid  { grid-template-columns: 1fr !important; }
  .about-grid { grid-template-columns: 1fr !important; }
  .hero-right { display: none !important; }
  .steps-row  { flex-direction: column !important; align-items: center !important; }
  .step-conn  { display: none !important; }
  .foot-grid  { grid-template-columns: 1fr 1fr !important; }
  .courses-grid { grid-template-columns: repeat(2, 1fr) !important; }
}
@media (max-width: 600px) {
  .hide-mobile  { display: none !important; }
  .cat-grid     { grid-template-columns: repeat(2, 1fr) !important; }
  .courses-grid { grid-template-columns: 1fr !important; }
  .foot-grid    { grid-template-columns: 1fr !important; }
  .test-grid    { grid-template-columns: 1fr !important; }
}
@media (min-width: 601px) { .show-mobile { display: none !important; } }
`;

// ═══════════════════════════════════════════════════════
//  TRANSLATIONS  ← all UI text in EN / FR / AR
// ═══════════════════════════════════════════════════════
const T = {

  // ── English ──────────────────────────────────────────
  en: {
    dir: 'ltr',
    nav: { courses: 'Courses', about: 'About', signin: 'Sign In', register: 'Get Started' },
    hero: {
      badge:    '#1 Learning Platform in Morocco',
      title:    ['Learning That', 'Goes Beyond', 'Knowledge'],
      subtitle: 'Skills that shape your present and build your future. Join our growing community of learners on SkillBridge.',
      cta:      'Start Learning Free',
      cta2:     'Explore Courses',
    },
    categories: {
      title: 'Explore by Category',
      sub:   'Find the perfect course for your goals',
      items: [
        { icon: 'Code',     name: 'Web Development',   count: '12 courses' },
        { icon: 'Mobile',   name: 'Mobile Dev',         count: '8 courses'  },
        { icon: 'Cloud',    name: 'Cloud Computing',    count: '6 courses'  },
        { icon: 'Data',     name: 'Data Science',       count: '10 courses' },
        { icon: 'Design',   name: 'UX/UI Design',       count: '5 courses'  },
        { icon: 'Shield',   name: 'Cyber Security',     count: '4 courses'  },
        { icon: 'Trending', name: 'Digital Marketing',  count: '7 courses'  },
        { icon: 'Globe',    name: 'Languages',          count: '9 courses'  },
      ],
    },
    how: {
      title: 'How SkillBridge Works',
      sub:   'Your journey to mastery in 3 simple steps',
      steps: [
        { icon: 'Search', title: 'Discover', desc: 'Browse hundreds of expert-led courses across all domains and skill levels.' },
        { icon: 'Book',   title: 'Learn',    desc: 'Access lessons anytime, anywhere. Learn at your own pace, on your schedule.' },
        { icon: 'Award',  title: 'Achieve',  desc: 'Complete courses, earn certificates, and advance your career with confidence.' },
      ],
    },
    featured:     { title: 'Most Popular Courses', sub: 'Handpicked by our learning experts' },
    viewCourse:   'View Course',
    instructorLbl:'Instructor',
    testimonials: {
      title: 'What Our Students Say',
      sub:   'Real stories from real learners',
      items: [
        { name: 'Amira K.',   role: 'Web Developer', av: 'AK', stars: 5, text: 'SkillBridge completely changed my career trajectory. The courses are world-class!' },
        { name: 'Youssef M.', role: 'Data Analyst',  av: 'YM', stars: 5, text: 'The Data Science track is incredibly structured. I landed my dream job in 3 months.' },
        { name: 'Sofia R.',   role: 'UX Designer',   av: 'SR', stars: 5, text: 'Beautiful platform, brilliant instructors. My design skills reached a whole new level.' },
      ],
    },
    about: {
      title:  'About SkillBridge',
      sub:    "We're on a mission to make quality education accessible to everyone, everywhere.",
      body:   'SkillBridge was born from a simple belief: great education should have no borders. We connect passionate instructors with ambitious learners across Morocco and beyond.',
      values: ['Quality Content', 'Expert Instructors', 'Flexible Learning', 'Global Community'],
    },
    instructor: {
      title: 'Share Your Knowledge with the World',
      sub:   'Become an instructor on SkillBridge and reach thousands of students globally.',
      cta:   'Start Teaching Today',
      perks: ['Join expert instructors', 'Earn on your schedule', 'Build your personal brand', 'Access teaching tools'],
    },
    faq: {
      title: 'Frequently Asked Questions',
      sub:   'Everything you need to know about SkillBridge',
      items: [
        { q: 'Is SkillBridge free to use?',          a: 'You can browse and access many free courses. Premium courses require enrollment with affordable pricing.' },
        { q: 'Can I learn at my own pace?',          a: 'Absolutely! All courses are self-paced. Learn whenever and wherever works best for you.' },
        { q: 'Do I get a certificate?',              a: 'Yes! Upon completing a course, you receive a verifiable digital certificate of completion.' },
        { q: 'How do I become an instructor?',       a: 'Click "Teach on SkillBridge" and follow our simple onboarding process to start sharing your expertise.' },
        { q: 'Is the platform available in Arabic?', a: 'Yes! SkillBridge fully supports English, French, and Arabic including full RTL layout.' },
      ],
    },
    footer: {
      tagline:   'Learning that goes beyond knowledge.',
      copyright: '© 2026 SkillBridge. All rights reserved.',
      links: {
        Company:  ['About Us', 'Careers'],
        Learning: ['All Courses', 'Categories'],
        Support:  ['Help Center', 'Contact Us', 'Privacy Policy'],
      },
    },
  },

  // ── French ───────────────────────────────────────────
  fr: {
    dir: 'ltr',
    nav: { courses: 'Cours', about: 'À propos', signin: 'Connexion', register: 'Commencer' },
    hero: {
      badge:    'Plateforme #1 au Maroc',
      title:    ["Un apprentissage", "qui va au-delà", "du savoir"],
      subtitle: "Des compétences qui façonnent votre présent. Rejoignez notre communauté d'apprenants sur SkillBridge.",
      cta:      'Commencer gratuitement',
      cta2:     'Explorer les cours',
    },
    categories: {
      title: 'Explorer par catégorie',
      sub:   'Trouvez le cours parfait pour vos objectifs',
      items: [
        { icon: 'Code',     name: 'Développement Web',   count: '12 cours' },
        { icon: 'Mobile',   name: 'Dev Mobile',           count: '8 cours'  },
        { icon: 'Cloud',    name: 'Cloud Computing',      count: '6 cours'  },
        { icon: 'Data',     name: 'Science des données',  count: '10 cours' },
        { icon: 'Design',   name: 'Design UX/UI',         count: '5 cours'  },
        { icon: 'Shield',   name: 'Cybersécurité',        count: '4 cours'  },
        { icon: 'Trending', name: 'Marketing digital',    count: '7 cours'  },
        { icon: 'Globe',    name: 'Langues',              count: '9 cours'  },
      ],
    },
    how: {
      title: 'Comment fonctionne SkillBridge',
      sub:   'Votre voyage vers la maîtrise en 3 étapes simples',
      steps: [
        { icon: 'Search', title: 'Découvrir', desc: 'Parcourez des centaines de cours animés par des experts.' },
        { icon: 'Book',   title: 'Apprendre', desc: "Accédez aux cours n'importe quand et n'importe où." },
        { icon: 'Award',  title: 'Réussir',   desc: 'Obtenez des certificats et faites avancer votre carrière.' },
      ],
    },
    featured:     { title: 'Cours les plus populaires', sub: 'Sélectionnés par nos experts pédagogiques' },
    viewCourse:   'Voir le cours',
    instructorLbl:'Instructeur',
    testimonials: {
      title: 'Ce que disent nos étudiants',
      sub:   "Des histoires vraies d'apprenants réels",
      items: [
        { name: 'Amira K.',   role: 'Développeuse Web', av: 'AK', stars: 5, text: "SkillBridge a complètement changé ma carrière. Les cours sont de niveau mondial!" },
        { name: 'Youssef M.', role: 'Analyste données',  av: 'YM', stars: 5, text: "La formation Data Science est incroyablement bien structurée." },
        { name: 'Sofia R.',   role: 'Designer UX',       av: 'SR', stars: 5, text: "Plateforme magnifique. Mes compétences ont atteint un nouveau niveau." },
      ],
    },
    about: {
      title:  'À propos de SkillBridge',
      sub:    "Notre mission : rendre une éducation de qualité accessible à tous.",
      body:   "SkillBridge est né d'une conviction simple : une grande éducation ne devrait avoir aucune frontière.",
      values: ['Contenu de qualité', 'Instructeurs experts', 'Apprentissage flexible', 'Communauté mondiale'],
    },
    instructor: {
      title: 'Partagez vos connaissances avec le monde',
      sub:   "Devenez instructeur sur SkillBridge et atteignez des milliers d'étudiants.",
      cta:   'Commencer à enseigner',
      perks: ['Rejoignez des instructeurs experts', 'Gagnez selon votre planning', 'Développez votre marque', 'Outils pédagogiques'],
    },
    faq: {
      title: 'Questions fréquemment posées',
      sub:   'Tout ce que vous devez savoir sur SkillBridge',
      items: [
        { q: 'SkillBridge est-il gratuit?',       a: 'Vous pouvez accéder à de nombreux cours gratuits.' },
        { q: 'Puis-je apprendre à mon rythme?',   a: 'Absolument! Tous les cours sont en autonomie.' },
        { q: 'Obtiens-je un certificat?',         a: "Oui! À la fin d'un cours, vous recevez un certificat numérique." },
        { q: 'Comment devenir instructeur?',      a: "Cliquez sur 'Enseigner sur SkillBridge' et suivez notre processus simple." },
        { q: "La plateforme supporte l'arabe?",   a: "Oui! EN, FR et AR avec RTL complet." },
      ],
    },
    footer: {
      tagline:   "Un apprentissage qui va au-delà du savoir.",
      copyright: '© 2026 SkillBridge. Tous droits réservés.',
      links: {
        Entreprise:    ['À propos', 'Carrières'],
        Apprentissage: ['Tous les cours', 'Catégories'],
        Support:       ["Centre d'aide", 'Contactez-nous', 'Confidentialité'],
      },
    },
  },

  // ── Arabic ────────────────────────────────────────────
  ar: {
    dir: 'rtl',
    nav: { courses: 'الدورات', about: 'من نحن', signin: 'تسجيل الدخول', register: 'ابدأ الآن' },
    hero: {
      badge:    'منصة التعلم الأولى في المغرب',
      title:    ['تعلّم يتجاوز', 'حدود المعرفة'],
      subtitle: 'مهارات تصنع حاضرك وتبني مستقبلك. انضم إلى مجتمعنا المتنامي من المتعلمين.',
      cta:      'ابدأ التعلم مجاناً',
      cta2:     'استكشف الدورات',
    },
    categories: {
      title: 'استكشف حسب الفئة',
      sub:   'اعثر على الدورة المثالية لأهدافك',
      items: [
        { icon: 'Code',     name: 'تطوير الويب',       count: '12 دورة' },
        { icon: 'Mobile',   name: 'تطوير الموبايل',    count: '8 دورة'  },
        { icon: 'Cloud',    name: 'الحوسبة السحابية',  count: '6 دورة'  },
        { icon: 'Data',     name: 'علم البيانات',      count: '10 دورة' },
        { icon: 'Design',   name: 'تصميم UX/UI',       count: '5 دورة'  },
        { icon: 'Shield',   name: 'الأمن السيبراني',   count: '4 دورة'  },
        { icon: 'Trending', name: 'التسويق الرقمي',    count: '7 دورة'  },
        { icon: 'Globe',    name: 'اللغات',            count: '9 دورة'  },
      ],
    },
    how: {
      title: 'كيف تعمل منصة SkillBridge',
      sub:   'رحلتك نحو الإتقان في 3 خطوات بسيطة',
      steps: [
        { icon: 'Search', title: 'اكتشف', desc: 'تصفح مئات الدورات التي يقودها خبراء في جميع المجالات.' },
        { icon: 'Book',   title: 'تعلّم',  desc: 'الوصول إلى الدروس في أي وقت وأي مكان وبوتيرتك الخاصة.' },
        { icon: 'Award',  title: 'أنجز',   desc: 'أكمل الدورات، احصل على الشهادات، وطور مسيرتك المهنية.' },
      ],
    },
    featured:     { title: 'الدورات الأكثر شعبية', sub: 'اختارها خبراء التعلم لدينا' },
    viewCourse:   'عرض الدورة',
    instructorLbl:'المدرب',
    testimonials: {
      title: 'ماذا يقول طلابنا',
      sub:   'قصص حقيقية من متعلمين حقيقيين',
      items: [
        { name: 'أميرة ك.',  role: 'مطورة ويب',  av: 'AK', stars: 5, text: 'غيّرت SkillBridge مسار حياتي المهنية بالكامل. الدورات على مستوى عالمي!' },
        { name: 'يوسف م.',  role: 'محلل بيانات', av: 'YM', stars: 5, text: 'حصلت على وظيفة أحلامي في 3 أشهر بفضل مسار علم البيانات.' },
        { name: 'صوفيا ر.', role: 'مصممة UX',    av: 'SR', stars: 5, text: 'منصة رائعة ومدربون متميزون. مهاراتي وصلت لمستوى جديد.' },
      ],
    },
    about: {
      title:  'عن SkillBridge',
      sub:    'مهمتنا: جعل التعليم الجيد متاحاً للجميع في كل مكان.',
      body:   'وُلدت SkillBridge من اعتقاد بسيط: التعليم العظيم لا ينبغي أن تكون له حدود. نربط المدربين المتحمسين بالمتعلمين الطموحين في المغرب وخارجه.',
      values: ['محتوى عالي الجودة', 'مدربون خبراء', 'تعلم مرن', 'مجتمع عالمي'],
    },
    instructor: {
      title: 'شارك معرفتك مع العالم',
      sub:   'كن مدرباً على SkillBridge وصل إلى آلاف الطلاب حول العالم.',
      cta:   'ابدأ التدريس اليوم',
      perks: ['انضم إلى مدربين خبراء', 'اكسب وفق جدولك الخاص', 'ابنِ علامتك الشخصية', 'أدوات تدريس متقدمة'],
    },
    faq: {
      title: 'الأسئلة الشائعة',
      sub:   'كل ما تحتاج معرفته عن SkillBridge',
      items: [
        { q: 'هل SkillBridge مجانية؟',        a: 'يمكنك الوصول إلى العديد من الدورات المجانية. الدورات المميزة تتطلب اشتراكاً بأسعار معقولة.' },
        { q: 'هل يمكنني التعلم بوتيرتي؟',    a: 'بالطبع! جميع الدورات ذاتية الوتيرة. تعلم متى وأينما تريد.' },
        { q: 'هل أحصل على شهادة؟',            a: 'نعم! شهادة رقمية قابلة للتحقق عند إتمام كل دورة.' },
        { q: 'كيف أصبح مدرباً؟',              a: 'انقر على "ابدأ التدريس اليوم" واتبع عملية الانضمام البسيطة.' },
        { q: 'هل المنصة متاحة بالعربية؟',     a: 'نعم! تدعم المنصة العربية والفرنسية والإنجليزية مع تخطيط RTL كامل.' },
      ],
    },
    footer: {
      tagline:   'تعلّم يتجاوز حدود المعرفة.',
      copyright: '© 2026 SkillBridge. جميع الحقوق محفوظة.',
      links: {
        'الشركة': ['من نحن', 'وظائف'],
        'التعلم': ['جميع الدورات', 'الفئات'],
        'الدعم':  ['مركز المساعدة', 'تواصل معنا', 'الخصوصية'],
      },
    },
  },
};

// ═══════════════════════════════════════════════════════
//  COURSE DATA  ← edit here to change the course cards
// ═══════════════════════════════════════════════════════
const COURSES = [
  { icon: 'Code',    title: 'Complete React & Node.js Bootcamp',   cat: 'Web Development', hours: '32 hrs', instructor: 'Hassan El Amrani', rating: 4.9, students: 2840 },
  { icon: 'Data',    title: 'Python for Data Science',             cat: 'Data Science',    hours: '28 hrs', instructor: 'Dr. Fatima Zahra', rating: 4.8, students: 3120 },
  { icon: 'Mobile',  title: 'Flutter Cross-Platform Development',  cat: 'Mobile Dev',      hours: '24 hrs', instructor: 'Youssef Benali',   rating: 4.9, students: 1890 },
  { icon: 'Cloud',   title: 'AWS Cloud Practitioner Essentials',   cat: 'Cloud Computing', hours: '20 hrs', instructor: 'Karim Moussaoui',  rating: 4.7, students: 2240 },
  { icon: 'Design',  title: 'UI/UX Design Masterclass with Figma', cat: 'UX/UI Design',    hours: '18 hrs', instructor: 'Sofia Rami',       rating: 4.8, students: 1650 },
  { icon: 'Shield',  title: 'Ethical Hacking & Cyber Security',    cat: 'Cyber Security',  hours: '26 hrs', instructor: 'Ahmed Tazi',       rating: 4.9, students: 2100 },
];

// ═══════════════════════════════════════════════════════
//  HERO STATS CARD  (rendered in the right column of hero)
// ═══════════════════════════════════════════════════════
function HeroStatsCard({ lang }) {
  const data = {
    en: {
      heading: 'Platform Stats',
      growth:  'Growth Rate',
      tiles: [
        { n: '120+', label: 'Active Students', icon: 'Users' },
        { n: '15+',  label: 'Expert Courses',  icon: 'Book'  },
        { n: '8+',   label: 'Instructors',     icon: 'Award' },
        { n: '10',   label: 'Countries',       icon: 'Globe' },
      ],
    },
    fr: {
      heading: 'Statistiques',
      growth:  'Croissance',
      tiles: [
        { n: '120+', label: 'Étudiants actifs', icon: 'Users' },
        { n: '15+',  label: 'Cours experts',    icon: 'Book'  },
        { n: '8+',   label: 'Instructeurs',     icon: 'Award' },
        { n: '10',   label: 'Pays',             icon: 'Globe' },
      ],
    },
    ar: {
      heading: 'إحصائيات المنصة',
      growth:  'معدل النمو',
      tiles: [
        { n: '+120', label: 'طالب نشط',      icon: 'Users' },
        { n: '+15',  label: 'دورة متخصصة',  icon: 'Book'  },
        { n: '+8',   label: 'مدرب خبير',    icon: 'Award' },
        { n: '10',   label: 'دولة',         icon: 'Globe' },
      ],
    },
  };

  const d = data[lang] || data.en;

  return (
    <div style={{
      background: 'linear-gradient(160deg, rgba(199,217,221,.15), rgba(26,50,99,.4))',
      backdropFilter: 'blur(24px)',
      border: '1px solid rgba(199,217,221,.25)',
      borderRadius: 24, padding: 28,
      boxShadow: '0 24px 48px rgba(0,0,0,.25)',
    }}>
      {/* Card heading */}
      <div style={{ color: CLR.green, fontWeight: 700, fontSize: '.8rem', marginBottom: 18, textAlign: 'center', letterSpacing: '.1em', textTransform: 'uppercase' }}>
        {d.heading}
      </div>

      {/* 2×2 stat tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {d.tiles.map((tile, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '14px 10px', background: 'rgba(255,255,255,.06)', borderRadius: 14, border: '1px solid rgba(199,217,221,.12)' }}>
            <Icon name={tile.icon} size={20} color={CLR.green} />
            <div style={{ color: CLR.white, fontWeight: 800, fontSize: '1.25rem', marginTop: 6, fontFamily: "'Playfair Display', serif" }}>
              {tile.n}
            </div>
            <div style={{ color: 'rgba(199,217,221,.65)', fontSize: '.68rem', marginTop: 2, fontWeight: 600 }}>
              {tile.label}
            </div>
          </div>
        ))}
      </div>

      {/* Growth progress bar */}
      <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(199,217,221,.08)', borderRadius: 10, border: '1px solid rgba(199,217,221,.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ color: 'rgba(199,217,221,.75)', fontSize: '.72rem', fontWeight: 600 }}>{d.growth}</span>
          <span style={{ color: CLR.green, fontSize: '.78rem', fontWeight: 800 }}>+24%</span>
        </div>
        <div style={{ height: 4, background: 'rgba(255,255,255,.08)', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ width: '65%', height: '100%', background: `linear-gradient(90deg, ${CLR.green}, ${CLR.greenDark})`, borderRadius: 2 }} />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  MAIN HOMEPAGE COMPONENT
// ═══════════════════════════════════════════════════════
export default function HomePage() {
  const [lang,     setLang]     = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq,  setOpenFaq]  = useState(null);

  const t = T[lang]; // shortcut to current language data

  // Inject CSS once on mount
  useEffect(() => {
    const id = 'sb-home-styles';
    if (!document.getElementById(id)) {
      const el = document.createElement('style');
      el.id = id;
      el.textContent = CSS;
      document.head.appendChild(el);
    }
  }, []);

  // Solid navbar appears after scrolling 50px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fade-in sections as they scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]); // re-run when language changes so new elements are observed

  // ── RENDER ──────────────────────────────────────────
  return (
    <div dir={t.dir} style={{ fontFamily: "'DM Sans', sans-serif", color: CLR.text, background: CLR.bg }}>


      {/* ══════════════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════════════ */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(10,18,40,.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,.28)' : 'none',
        transition: 'all .4s ease',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>

          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 38, height: 38, background: `linear-gradient(135deg, ${CLR.navyMid}, ${CLR.greenDark})`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="GradCap" size={20} color={CLR.green} />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 700, color: CLR.white }}>
              SkillBridge
            </span>
          </Link>

          {/* Desktop: links + lang switcher + auth buttons */}
          <div className="hide-mobile" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            <a href="#categories" className="nav-link">{t.nav.courses}</a>
            <a href="#about"      className="nav-link">{t.nav.about}</a>

            {/* Language switcher pills */}
            <div style={{ display: 'flex', gap: 3, background: 'rgba(199,217,221,.1)', borderRadius: 30, padding: 4 }}>
              {['en', 'fr', 'ar'].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{
                  padding: '4px 12px', borderRadius: 20, border: 'none', cursor: 'pointer',
                  fontWeight: 700, fontSize: 12, transition: 'all .2s',
                  background: lang === l ? CLR.green : 'transparent',
                  color:      lang === l ? CLR.navyMid : 'rgba(255,255,255,.6)',
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <Link to="/login" style={{ textDecoration: 'none', padding: '8px 20px', border: '1.5px solid rgba(199,217,221,.3)', borderRadius: 30, color: CLR.green, fontWeight: 600, fontSize: '.88rem' }}>
              {t.nav.signin}
            </Link>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button className="btn-primary" style={{ padding: '10px 22px', fontSize: '.88rem' }}>
                {t.nav.register}
              </button>
            </Link>
          </div>

          {/* Mobile: hamburger toggle */}
          <button className="show-mobile" onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: CLR.green, fontSize: '1.5rem' }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div style={{ background: CLR.navyDark, padding: '20px 5%', borderTop: '1px solid rgba(199,217,221,.1)' }}>
            {[['#categories', t.nav.courses], ['#about', t.nav.about]].map(([href, label]) => (
              <a key={href} href={href} className="nav-link"
                onClick={() => setMenuOpen(false)}
                style={{ display: 'block', padding: '12px 0', borderBottom: '1px solid rgba(199,217,221,.08)', fontSize: '1rem' }}>
                {label}
              </a>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <Link to="/login" style={{ flex: 1, textAlign: 'center', padding: '10px', border: '1px solid rgba(199,217,221,.3)', borderRadius: 30, color: CLR.green, textDecoration: 'none', fontWeight: 600 }}>
                {t.nav.signin}
              </Link>
              <Link to="/register" style={{ flex: 1, textDecoration: 'none' }}>
                <button className="btn-primary" style={{ width: '100%', padding: '10px' }}>{t.nav.register}</button>
              </Link>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              {['en', 'fr', 'ar'].map(l => (
                <button key={l} onClick={() => { setLang(l); setMenuOpen(false); }} style={{
                  flex: 1, padding: '8px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  background: lang === l ? CLR.green : 'rgba(199,217,221,.1)',
                  color:      lang === l ? CLR.navyMid : CLR.green,
                  fontWeight: 700, fontSize: 13,
                }}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>


      {/* ══════════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════════ */}
      <section style={{
        background: `linear-gradient(135deg, ${CLR.navyDark} 0%, ${CLR.navyMid} 60%, #162240 100%)`,
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        padding: '100px 5% 80px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative background blobs */}
        <div className="float1" style={{ position: 'absolute', top: '18%', right: '6%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(199,217,221,.07), transparent 70%)', pointerEvents: 'none' }} />
        <div className="float2" style={{ position: 'absolute', bottom: '12%', left: '4%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(249,115,22,.06), transparent 70%)', pointerEvents: 'none' }} />

        <div className="hero-grid" style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>

          {/* Left side: text content */}
          <div style={{ animation: 'heroIn .9s ease both' }}>

            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(199,217,221,.1)', border: '1px solid rgba(199,217,221,.25)', borderRadius: 30, padding: '8px 18px', marginBottom: 28 }}>
              <span style={{ fontSize: 14 }}>🏆</span>
              <span style={{ color: CLR.green, fontWeight: 700, fontSize: '.85rem' }}>{t.hero.badge}</span>
            </div>

            {/* Main title — middle line gets green gradient */}
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, lineHeight: 1.1, marginBottom: 24 }}>
              {t.hero.title.map((line, i) => (
                <div key={i} style={{
                  fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                  // Only the middle line gets the green gradient treatment
                  color:                    i === 1 ? 'transparent' : CLR.white,
                  background:               i === 1 ? `linear-gradient(135deg, ${CLR.green}, ${CLR.greenDark})` : undefined,
                  WebkitBackgroundClip:     i === 1 ? 'text' : undefined,
                  WebkitTextFillColor:      i === 1 ? 'transparent' : undefined,
                  backgroundClip:           i === 1 ? 'text' : undefined,
                }}>
                  {line}
                </div>
              ))}
            </h1>

            <p style={{ color: 'rgba(255,255,255,.65)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: 36, maxWidth: 480 }}>
              {t.hero.subtitle}
            </p>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/register" style={{ textDecoration: 'none' }}>
                <button className="btn-primary">{t.hero.cta}</button>
              </Link>
              <a href="#categories" className="btn-ghost">{t.hero.cta2}</a>
            </div>
          </div>

          {/* Right side: stats card */}
          <div className="hero-right" style={{ animation: 'heroIn 1.1s ease both' }}>
            <HeroStatsCard lang={lang} />
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          CATEGORIES
      ══════════════════════════════════════════════ */}
      <section id="categories" style={{ padding: '90px 5%', background: CLR.white }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div className="reveal" style={{ textAlign: 'center' }}>
            <h2 className="section-title">{t.categories.title}</h2>
            <p className="section-sub">{t.categories.sub}</p>
          </div>

          <div className="cat-grid reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {t.categories.items.map((cat, i) => (
              <div key={i} className={`cat-card d${(i % 4) + 1}`}>
                {/* Icon in a soft green circle */}
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${CLR.bg}, #D4E5E8)`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Icon name={cat.icon} size={26} color={CLR.greenDark} />
                </div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: CLR.text, marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: '.8rem', color: CLR.textSub, fontWeight: 500 }}>{cat.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          HOW IT WORKS  — warm orange step numbers
      ══════════════════════════════════════════════ */}
      <section style={{ padding: '90px 5%', background: CLR.bgWarm }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>

          <div className="reveal" style={{ textAlign: 'center' }}>
            <h2 className="section-title">{t.how.title}</h2>
            <p className="section-sub">{t.how.sub}</p>
          </div>

          {/* Steps laid out in a row with connecting lines between them */}
          <div className="steps-row reveal" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
            {t.how.steps.map((step, i) => (
              <React.Fragment key={i}>

                {/* Individual step card */}
                <div className={`d${i + 1}`} style={{ flex: 1, maxWidth: 300, textAlign: 'center', padding: '36px 28px', background: CLR.white, borderRadius: 24, boxShadow: '0 4px 24px rgba(0,0,0,.07)', border: `1px solid ${CLR.border}` }}>

                  {/* Step number — warm orange badge */}
                  <div style={{
                    width: 52, height: 52,
                    background: `linear-gradient(135deg, ${CLR.orange}, #FB923C)`,
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 18px',
                    boxShadow: '0 6px 20px rgba(249,115,22,.35)',
                    color: CLR.white,
                    fontWeight: 900, fontSize: '1.15rem',
                    fontFamily: "'Playfair Display', serif",
                  }}>
                    {String(i + 1).padStart(2, '0')}   {/* renders 01, 02, 03 */}
                  </div>

                  {/* Step icon in a soft green square */}
                  <div style={{ width: 64, height: 64, borderRadius: 18, background: `linear-gradient(135deg, ${CLR.bg}, #D4E5E8)`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                    <Icon name={step.icon} size={28} color={CLR.greenDark} />
                  </div>

                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 700, color: CLR.text, marginBottom: 10 }}>
                    {step.title}
                  </h3>
                  <p style={{ color: CLR.textSub, lineHeight: 1.7, fontSize: '.9rem' }}>
                    {step.desc}
                  </p>
                </div>

                {/* Connector line between steps (hidden on mobile via CSS) */}
                {i < t.how.steps.length - 1 && (
                  <div className="step-conn" style={{ width: 60, height: 2, background: `linear-gradient(90deg, ${CLR.orange}, ${CLR.green})`, marginTop: 82, flexShrink: 0 }} />
                )}

              </React.Fragment>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          FEATURED COURSES  — orange "View Course" buttons
      ══════════════════════════════════════════════ */}
      <section style={{ padding: '90px 5%', background: CLR.white }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div className="reveal" style={{ textAlign: 'center' }}>
            <h2 className="section-title">{t.featured.title}</h2>
            <p className="section-sub">{t.featured.sub}</p>
          </div>

          <div className="courses-grid reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {COURSES.map((course, i) => (
              <div key={i} className={`course-card d${(i % 3) + 1}`}>

                {/* Card top: dark navy header */}
                <div style={{ background: `linear-gradient(135deg, ${CLR.navyDark}, ${CLR.navyMid})`, padding: '28px 24px 22px', position: 'relative', overflow: 'hidden' }}>
                  {/* Soft glow in corner */}
                  <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(199,217,221,.1), transparent)', pointerEvents: 'none' }} />

                  {/* Category badge */}
                  <div style={{ display: 'inline-block', background: 'rgba(199,217,221,.12)', border: '1px solid rgba(199,217,221,.22)', borderRadius: 20, padding: '4px 12px', fontSize: '.7rem', fontWeight: 700, color: CLR.green, marginBottom: 16 }}>
                    {course.cat}
                  </div>

                  {/* Icon */}
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(199,217,221,.1)', border: '1px solid rgba(199,217,221,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon name={course.icon} size={26} color={CLR.green} />
                  </div>

                  {/* Title */}
                  <h3 style={{ color: CLR.white, fontWeight: 700, fontSize: '1rem', lineHeight: 1.4, marginBottom: 12 }}>
                    {course.title}
                  </h3>

                  {/* Rating */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ display: 'flex', gap: 2 }}>
                      {[...Array(5)].map((_, j) => <Icon key={j} name="Star" size={12} color="#F59E0B" />)}
                    </div>
                    <span style={{ color: '#F59E0B', fontWeight: 700, fontSize: '.8rem' }}>{course.rating}</span>
                    <span style={{ color: 'rgba(199,217,221,.45)', fontSize: '.75rem' }}>({course.students.toLocaleString()})</span>
                  </div>
                </div>

                {/* Card bottom: instructor info + button */}
                <div style={{ padding: '16px 24px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    {/* "Instructor" label */}
                    <div style={{ fontSize: '.68rem', color: CLR.textSub, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 2 }}>
                      {t.instructorLbl}
                    </div>
                    <div style={{ fontSize: '.88rem', fontWeight: 700, color: CLR.text }}>{course.instructor}</div>
                    {/* Duration */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                      <Icon name="Clock" size={13} color={CLR.textSub} />
                      <span style={{ fontSize: '.75rem', color: CLR.textSub }}>{course.hours}</span>
                    </div>
                  </div>

                  {/* "View Course" — warm orange button */}
                  <button className="btn-warm">{t.viewCourse}</button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════ */}
      <section style={{ padding: '90px 5%', background: CLR.bg }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div className="reveal" style={{ textAlign: 'center' }}>
            <h2 className="section-title">{t.testimonials.title}</h2>
            <p className="section-sub">{t.testimonials.sub}</p>
          </div>

          <div className="test-grid reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {t.testimonials.items.map((item, i) => (
              <div key={i} className={`test-card d${i + 1}`}>

                {/* Star rating */}
                <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                  {[...Array(item.stars)].map((_, j) => <Icon key={j} name="Star" size={16} color="#F59E0B" />)}
                </div>

                {/* Quote text */}
                <p style={{ color: CLR.textMid, lineHeight: 1.7, fontSize: '.95rem', marginBottom: 22, fontStyle: 'italic' }}>
                  "{item.text}"
                </p>

                {/* Author row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: `linear-gradient(135deg, ${CLR.navyMid}, ${CLR.greenDark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: CLR.white, fontWeight: 700, fontSize: '.85rem', flexShrink: 0 }}>
                    {item.av}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '.9rem', color: CLR.text }}>{item.name}</div>
                    <div style={{ fontSize: '.78rem', color: CLR.textSub }}>{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          ABOUT
      ══════════════════════════════════════════════ */}
      <section id="about" style={{ padding: '90px 5%', background: CLR.white }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="about-grid reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, alignItems: 'center' }}>

            {/* Left: text + values */}
            <div>
              <h2 className="section-title">{t.about.title}</h2>
              <p style={{ color: CLR.textSub, fontSize: '1.05rem', marginBottom: 18 }}>{t.about.sub}</p>
              <p style={{ color: CLR.textMid, lineHeight: 1.8, marginBottom: 32 }}>{t.about.body}</p>

              {/* 2-column values grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {t.about.values.map((value, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: CLR.bg, borderRadius: 12, border: `1px solid ${CLR.border}` }}>
                    {/* Orange check circle */}
                    <div style={{ width: 26, height: 26, borderRadius: '50%', background: `linear-gradient(135deg, ${CLR.orange}, #FB923C)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon name="Check" size={13} color={CLR.white} />
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '.88rem', color: CLR.text }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: decorative visual with floating stat bubbles */}
            <div className="reveal d2" style={{ position: 'relative', height: 380 }}>
              {/* Background card */}
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${CLR.bg}, #D4E5E8)`, borderRadius: 28 }} />

              {/* Center icon */}
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 96, height: 96, background: `linear-gradient(135deg, ${CLR.navyMid}, ${CLR.greenDark})`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 16px 40px rgba(26,50,99,.25)` }}>
                <Icon name="GradCap" size={42} color={CLR.green} />
              </div>

              {/* Floating stat bubbles at four corners */}
              {[
                { style: { top: '10%',    left: '5%'   }, label: '120+ Students', icon: 'Users' },
                { style: { top: '10%',    right: '5%'  }, label: '10 Countries',  icon: 'Globe' },
                { style: { bottom: '10%', left: '5%'   }, label: '8+ Instructors',icon: 'Award' },
                { style: { bottom: '10%', right: '5%'  }, label: '15+ Courses',   icon: 'Book'  },
              ].map((b, i) => (
                <div key={i} style={{ position: 'absolute', ...b.style, background: CLR.white, borderRadius: 16, padding: '10px 14px', boxShadow: '0 8px 24px rgba(0,0,0,.1)', border: `1px solid ${CLR.border}`, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 9, background: `linear-gradient(135deg, ${CLR.bg}, #D4E5E8)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={b.icon} size={15} color={CLR.greenDark} />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '.76rem', color: CLR.text }}>{b.label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          BECOME AN INSTRUCTOR CTA
      ══════════════════════════════════════════════ */}
      <section style={{ padding: '90px 5%', background: `linear-gradient(135deg, ${CLR.navyDark}, ${CLR.navyMid})` }}>
        <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
          <div className="reveal">
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, color: CLR.white, marginBottom: 14 }}>
              {t.instructor.title}
            </h2>
            <p style={{ color: 'rgba(199,217,221,.7)', fontSize: '1.05rem', marginBottom: 40, maxWidth: 560, margin: '0 auto 40px' }}>
              {t.instructor.sub}
            </p>

            {/* Perks list */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginBottom: 40 }}>
              {t.instructor.perks.map((perk, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(199,217,221,.1)', border: '1px solid rgba(199,217,221,.2)', borderRadius: 30, padding: '8px 18px' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: `linear-gradient(135deg, ${CLR.orange}, #FB923C)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="Check" size={11} color={CLR.white} />
                  </div>
                  <span style={{ color: CLR.green, fontWeight: 600, fontSize: '.85rem' }}>{perk}</span>
                </div>
              ))}
            </div>

            {/* Orange CTA */}
            <button className="btn-warm" style={{ fontSize: '1rem', padding: '14px 38px' }}>
              {t.instructor.cta}
            </button>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          FAQ
      ══════════════════════════════════════════════ */}
      <section style={{ padding: '90px 5%', background: CLR.bgWarm }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>

          <div className="reveal" style={{ textAlign: 'center' }}>
            <h2 className="section-title">{t.faq.title}</h2>
            <p className="section-sub">{t.faq.sub}</p>
          </div>

          <div className="reveal">
            {t.faq.items.map((item, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}>

                {/* Question row */}
                <div style={{ padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontWeight: 700, color: CLR.text, fontSize: '.95rem' }}>{item.q}</span>
                  {/* Chevron rotates when open */}
                  <div style={{ flexShrink: 0, transition: 'transform .25s', transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)' }}>
                    <Icon name="ChevDown" size={18} color={openFaq === i ? CLR.orange : CLR.textSub} />
                  </div>
                </div>

                {/* Answer — shown only when this FAQ is open */}
                {openFaq === i && (
                  <div style={{ padding: '0 22px 18px', paddingTop: 14, color: CLR.textSub, lineHeight: 1.7, borderTop: `1px solid ${CLR.border}` }}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer style={{ background: CLR.navyDark, padding: '60px 5% 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          {/* Top: brand column + link columns */}
          <div className="foot-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>

            {/* Brand */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${CLR.navyMid}, ${CLR.greenDark})`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="GradCap" size={18} color={CLR.green} />
                </div>
                <span style={{ fontFamily: "'Playfair Display', serif", color: CLR.white, fontWeight: 700, fontSize: '1.2rem' }}>SkillBridge</span>
              </div>
              <p style={{ color: 'rgba(199,217,221,.5)', fontSize: '.85rem', lineHeight: 1.7, maxWidth: 220 }}>
                {t.footer.tagline}
              </p>
            </div>

            {/* Link columns — generated from translation data */}
            {Object.entries(t.footer.links).map(([heading, links]) => (
              <div key={heading}>
                <div style={{ color: CLR.green, fontWeight: 700, fontSize: '.78rem', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 16 }}>
                  {heading}
                </div>
                {links.map((link, j) => (
                  <a key={j} href="#"
                    style={{ display: 'block', color: 'rgba(199,217,221,.48)', fontSize: '.85rem', marginBottom: 10, textDecoration: 'none', transition: 'color .2s' }}
                    onMouseEnter={e => e.target.style.color = CLR.green}
                    onMouseLeave={e => e.target.style.color = 'rgba(199,217,221,.48)'}>
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>

          {/* Bottom: copyright + language switcher */}
          <div style={{ borderTop: '1px solid rgba(199,217,221,.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ color: 'rgba(199,217,221,.38)', fontSize: '.8rem' }}>{t.footer.copyright}</p>

            {/* Compact lang pills */}
            <div style={{ display: 'flex', gap: 4 }}>
              {['en', 'fr', 'ar'].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{
                  padding: '4px 12px', borderRadius: 16, border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 700,
                  background: lang === l ? CLR.green : 'rgba(199,217,221,.08)',
                  color:      lang === l ? CLR.navyDark : 'rgba(199,217,221,.45)',
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}