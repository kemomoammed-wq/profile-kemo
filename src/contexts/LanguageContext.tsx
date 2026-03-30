import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Lang = "ar" | "en";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  dir: "rtl" | "ltr";
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.about": { ar: "نبذة", en: "About" },
  "nav.skills": { ar: "مهارات", en: "Skills" },
  "nav.experience": { ar: "خبرة", en: "Experience" },
  "nav.education": { ar: "تعليم", en: "Education" },
  "nav.projects": { ar: "مشاريع", en: "Projects" },
  "nav.services": { ar: "خدمات", en: "Services" },
  "nav.testimonials": { ar: "آراء", en: "Reviews" },
  "nav.contact": { ar: "تواصل", en: "Contact" },
  "nav.cv": { ar: "السيرة الذاتية", en: "Resume" },

  // Hero
  "hero.name": { ar: "كريم محمد رجب", en: "Karim Mohamed Ragab" },
  "hero.title": { ar: "مطور برمجيات | Software Developer", en: "Software Developer" },
  "hero.tech": { ar: "Flutter • C# • ASP.NET • Desktop Apps • Web Applications • Database", en: "Flutter • C# • ASP.NET • Desktop Apps • Web Applications • Database" },
  "hero.experience": { ar: "3 سنوات دراسة وخبرة", en: "3 Years of Study & Experience" },
  "hero.viewProjects": { ar: "استعرض المشاريع", en: "View Projects" },
  "hero.contactMe": { ar: "تواصل معي", en: "Contact Me" },

  // Stats
  "stats.subjects": { ar: "مادة مدروسة", en: "Subjects Studied" },
  "stats.projects": { ar: "مشروع مكتمل", en: "Completed Projects" },
  "stats.years": { ar: "سنوات خبرة", en: "Years Experience" },
  "stats.technologies": { ar: "تقنية متقنة", en: "Technologies" },

  // About
  "about.title": { ar: "نبذة عني", en: "About Me" },
  "about.text1": {
    ar: "مطور برمجيات شغوف بتطوير تطبيقات Desktop و Web و Mobile باستخدام أحدث التقنيات. درست البرمجة لمدة 3 سنوات وأمتلك خبرة في تطوير تطبيقات Flutter، C#، ASP.NET، وتطبيقات سطح المكتب، مع إلمام جيد بقواعد البيانات، الأمن السيبراني، وحل المشكلات البرمجية.",
    en: "A passionate software developer specializing in Desktop, Web, and Mobile applications using the latest technologies. With 3 years of programming study, I have experience in Flutter, C#, ASP.NET, and desktop applications, along with strong knowledge of databases, cybersecurity, and problem-solving.",
  },
  "about.text2": {
    ar: "أصلي من المنيا وأسكن حالياً في القاهرة. أسعى دائماً للتعلم والتطوير ومتابعة أحدث التقنيات في عالم البرمجة.",
    en: "Originally from Minya, currently based in Cairo. I constantly strive to learn, grow, and stay updated with the latest technologies in the programming world.",
  },

  // Skills
  "skills.title": { ar: "المهارات", en: "Skills" },

  // Experience
  "experience.title": { ar: "الخبرة المهنية", en: "Professional Experience" },
  "exp1.title": { ar: "دراسة البرمجة - 3 سنوات", en: "Programming Studies - 3 Years" },
  "exp1.period": { ar: "2021 – 2024", en: "2021 – 2024" },
  "exp1.item1": { ar: "دراسة شاملة لعلوم الحاسب والبرمجة لمدة 3 سنوات", en: "Comprehensive study of computer science and programming for 3 years" },
  "exp1.item2": { ar: "تطوير مشاريع عملية في Flutter و C# و ASP.NET", en: "Developing practical projects in Flutter, C#, and ASP.NET" },
  "exp1.item3": { ar: "بناء تطبيقات Desktop و Web و Mobile متكاملة", en: "Building integrated Desktop, Web, and Mobile applications" },
  "exp1.item4": { ar: "تعلم قواعد البيانات والأمن السيبراني والذكاء الاصطناعي", en: "Learning databases, cybersecurity, and artificial intelligence" },
  "exp1.item5": { ar: "العمل على مشاريع حقيقية وحل المشاكل البرمجية", en: "Working on real projects and solving programming challenges" },
  "exp2.title": { ar: "مشاريع تخرج وتطبيقات عملية", en: "Graduation Projects & Practical Applications" },
  "exp2.period": { ar: "2023 – 2024", en: "2023 – 2024" },
  "exp2.item1": { ar: "تطوير تطبيقات Flutter متكاملة للموبايل", en: "Developing full Flutter mobile applications" },
  "exp2.item2": { ar: "بناء تطبيقات Desktop باستخدام C# و .NET", en: "Building Desktop applications using C# and .NET" },
  "exp2.item3": { ar: "تطوير Web Applications باستخدام ASP.NET MVC", en: "Developing Web Applications using ASP.NET MVC" },
  "exp2.item4": { ar: "تصميم واجهات المستخدم باستخدام Figma", en: "Designing user interfaces using Figma" },
  "exp2.item5": { ar: "تطبيق مبادئ Software Testing على المشاريع", en: "Applying Software Testing principles to projects" },

  // Education
  "education.title": { ar: "التعليم والشهادات", en: "Education & Certificates" },
  "education.subtitle": { ar: "المواد والتخصصات المدروسة", en: "Subjects & Specializations Studied" },
  "edu.programming": { ar: "لغات البرمجة", en: "Programming Languages" },
  "edu.appDev": { ar: "تطوير التطبيقات", en: "App Development" },
  "edu.database": { ar: "قواعد البيانات والAPI", en: "Database & API" },
  "edu.cs": { ar: "علوم الحاسب", en: "Computer Science" },
  "edu.security": { ar: "الأمن والاختبار", en: "Security & Testing" },
  "edu.advanced": { ar: "متقدم", en: "Advanced" },

  // Services
  "services.title": { ar: "الخدمات التي أقدمها", en: "Services I Offer" },
  "service1.title": { ar: "تطوير تطبيقات الموبايل", en: "Mobile App Development" },
  "service2.title": { ar: "تطبيقات سطح المكتب", en: "Desktop Applications" },
  "service3.title": { ar: "تطوير تطبيقات الويب", en: "Web App Development" },

  // Projects
  "projects.title": { ar: "المشاريع البارزة", en: "Featured Projects" },
  "projects.all": { ar: "الكل", en: "All" },
  "project1.title": { ar: "منصة تجارة إلكترونية متكاملة", en: "Full E-Commerce Platform" },
  "project1.desc": { ar: "منصة متقدمة بنظام إدارة كامل، دفع آمن، وتجربة مستخدم سلسة", en: "Advanced platform with full management system, secure payment, and smooth UX" },
  "project2.title": { ar: "منصة إدارة محتوى (CMS)", en: "Content Management System (CMS)" },
  "project2.desc": { ar: "نظام CMS حديث مع محرر نصوص متقدم ولوحة تحكم سهلة", en: "Modern CMS with advanced text editor and easy dashboard" },
  "project3.title": { ar: "تطبيق ويب تفاعلي بـ Flutter", en: "Interactive Flutter Web App" },
  "project3.desc": { ar: "تطبيق ويب عالي الأداء مع واجهة حديثة وتفاعلية", en: "High-performance web app with modern interactive UI" },
  "project4.title": { ar: "لوحة تحكم تحليلية (Dashboard)", en: "Analytics Dashboard" },
  "project4.desc": { ar: "لوحة تحكم متقدمة ببيانات فورية ورسوم بيانية تفاعلية", en: "Advanced dashboard with real-time data and interactive charts" },
  "project5.title": { ar: "تطبيق دردشة فورية", en: "Real-Time Chat App" },
  "project5.desc": { ar: "تطبيق دردشة بميزات متقدمة مع إشعارات فورية", en: "Chat app with advanced features and real-time notifications" },
  "project6.title": { ar: "موقع بورتفوليو إبداعي", en: "Creative Portfolio Website" },
  "project6.desc": { ar: "موقع بورتفوليو مع تأثيرات 3D وحركات مذهلة", en: "Portfolio website with 3D effects and amazing animations" },

  // Testimonials
  "testimonials.title": { ar: "آراء العملاء", en: "Client Testimonials" },
  "t1.text": { ar: "كريم مطور استثنائي، التزامه بالجودة والمواعيد مذهل. المشروع نجح بفضله وأصبحت منصتنا الأفضل في السوق.", en: "Karim is an exceptional developer. His commitment to quality and deadlines is amazing. The project succeeded thanks to him." },
  "t1.name": { ar: "أحمد علي", en: "Ahmed Ali" },
  "t1.role": { ar: "CEO - شركة الابتكارات الذكية", en: "CEO - Smart Innovations Co." },
  "t2.text": { ar: "العمل مع كريم كان تجربة رائعة! فهمه العميق للتقنيات الحديثة وقدرته على تحويل الأفكار لواقع مميز.", en: "Working with Karim was an amazing experience! His deep understanding of modern tech and ability to turn ideas into reality." },
  "t2.name": { ar: "سارة محمود", en: "Sara Mahmoud" },
  "t2.role": { ar: "مديرة مشاريع - شركة ديجيتال بلس", en: "Project Manager - Digital Plus" },
  "t3.text": { ar: "مهارات كريم التقنية والإبداعية لا مثيل لها. ساعدنا في بناء منصة احترافية زادت من تفاعل العملاء بنسبة 80%.", en: "Karim's technical and creative skills are unmatched. He helped us build a professional platform that increased engagement by 80%." },
  "t3.name": { ar: "محمد حسن", en: "Mohamed Hassan" },
  "t3.role": { ar: "مؤسس - منصة التعليم الإلكتروني", en: "Founder - E-Learning Platform" },
  "t4.text": { ar: "احترافية عالية، تواصل ممتاز، وتسليم في الوقت المحدد. كريم شريك تقني موثوق ومبدع في حل المشاكل.", en: "High professionalism, excellent communication, and on-time delivery. Karim is a reliable and creative tech partner." },
  "t4.name": { ar: "نورا عبدالله", en: "Nora Abdullah" },
  "t4.role": { ar: "Product Manager - Tech Solutions", en: "Product Manager - Tech Solutions" },

  // Contact
  "contact.title": { ar: "تواصل معي", en: "Contact Me" },
  "contact.ready": { ar: "جاهز للعمل على مشروعك؟ 🚀", en: "Ready to work on your project? 🚀" },
  "contact.location": { ar: "القاهرة (أصلي من المنيا)", en: "Cairo (Originally from Minya)" },
  "contact.whatsapp": { ar: "تواصل معي على واتساب", en: "Contact me on WhatsApp" },

  // Footer
  "footer.name": { ar: "كريم محمد رجب", en: "Karim Mohamed Ragab" },
  "footer.role": { ar: "Software Developer • القاهرة، مصر", en: "Software Developer • Cairo, Egypt" },

  // CV Page
  "cv.name": { ar: "كريم محمد رجب", en: "Karim Mohamed Ragab" },
  "cv.role": { ar: "مطور برمجيات | Flutter • C# • ASP.NET • Desktop & Web Apps", en: "Software Developer | Flutter • C# • ASP.NET • Desktop & Web Apps" },
  "cv.phone": { ar: "01040513621", en: "01040513621" },
  "cv.location": { ar: "القاهرة (أصلي من المنيا)", en: "Cairo (Originally from Minya)" },
  "cv.studyYears": { ar: "3 سنوات دراسة برمجة", en: "3 Years Programming Study" },
  "cv.summary.title": { ar: "نبذة مختصرة", en: "Summary" },
  "cv.summary.text": {
    ar: "مطور برمجيات شغوف بتطوير تطبيقات Desktop و Web و Mobile باستخدام أحدث التقنيات. درست البرمجة لمدة 3 سنوات وأمتلك خبرة عملية في تطوير تطبيقات Flutter للموبايل، C# و .NET لتطبيقات سطح المكتب، ASP.NET MVC لتطبيقات الويب، مع إلمام جيد بقواعد البيانات، الأمن السيبراني، وحل المشكلات البرمجية. أسعى دائماً للتعلم والتطوير ومتابعة أحدث التقنيات.",
    en: "A passionate software developer specializing in Desktop, Web, and Mobile applications using the latest technologies. With 3 years of programming study, I have hands-on experience in Flutter mobile development, C# & .NET for desktop apps, ASP.NET MVC for web apps, along with strong knowledge of databases, cybersecurity, and problem-solving. I constantly strive to learn and stay updated with the latest technologies.",
  },
  "cv.skills.title": { ar: "المهارات التقنية", en: "Technical Skills" },
  "cv.skill.programming": { ar: "لغات البرمجة", en: "Programming Languages" },
  "cv.skill.mobile": { ar: "تطوير الموبايل", en: "Mobile Development" },
  "cv.skill.desktop": { ar: "تطبيقات سطح المكتب", en: "Desktop Apps" },
  "cv.skill.web": { ar: "تطوير الويب", en: "Web Development" },
  "cv.skill.database": { ar: "قواعد البيانات", en: "Databases" },
  "cv.skill.design": { ar: "التصميم", en: "Design" },
  "cv.skill.security": { ar: "الأمن والاختبار", en: "Security & Testing" },
  "cv.skill.cs": { ar: "علوم الحاسب", en: "Computer Science" },
  "cv.skill.extra": { ar: "مهارات إضافية", en: "Additional Skills" },
  "cv.education.title": { ar: "التعليم والدراسة", en: "Education" },
  "cv.education.degree": { ar: "دراسة البرمجة - 3 سنوات", en: "Programming Studies - 3 Years" },
  "cv.education.major": { ar: "تخصص علوم الحاسب وهندسة البرمجيات", en: "Computer Science & Software Engineering" },
  "cv.edu.1": { ar: "دراسة شاملة لعلوم الحاسب (Computer Science)", en: "Comprehensive Computer Science study" },
  "cv.edu.2": { ar: "البرمجة بلغات C++ و C# وHTML/CSS/JavaScript", en: "Programming in C++, C#, HTML/CSS/JavaScript" },
  "cv.edu.3": { ar: "تطوير تطبيقات Flutter للموبايل", en: "Flutter mobile app development" },
  "cv.edu.4": { ar: "تطوير Desktop Applications باستخدام C# و .NET", en: "Desktop Applications with C# & .NET" },
  "cv.edu.5": { ar: "تطوير Web Applications باستخدام ASP.NET MVC", en: "Web Applications with ASP.NET MVC" },
  "cv.edu.6": { ar: "تصميم وإدارة قواعد البيانات (Database)", en: "Database design & management" },
  "cv.edu.7": { ar: "تطوير Web APIs", en: "Web API development" },
  "cv.edu.8": { ar: "Operating Systems وLogic Circuits والـ Hardware", en: "Operating Systems, Logic Circuits & Hardware" },
  "cv.edu.9": { ar: "Software Testing وتطبيق مبادئ الاختبار", en: "Software Testing principles" },
  "cv.edu.10": { ar: "Cyber Security والأمن السيبراني", en: "Cyber Security" },
  "cv.edu.11": { ar: "Problem Solving وحل المشاكل البرمجية", en: "Problem Solving" },
  "cv.edu.12": { ar: "Multimedia & AI (الوسائط المتعددة والذكاء الاصطناعي)", en: "Multimedia & AI" },
  "cv.edu.13": { ar: "التصميم باستخدام Figma", en: "Design with Figma" },
  "cv.edu.14": { ar: "React وNext.js (مستوى متوسط)", en: "React & Next.js (intermediate)" },
  "cv.experience.title": { ar: "المشاريع والخبرة العملية", en: "Projects & Experience" },
  "cv.exp1.title": { ar: "مشاريع Flutter للموبايل", en: "Flutter Mobile Projects" },
  "cv.exp1.company": { ar: "تطبيقات Mobile متكاملة", en: "Full Mobile Applications" },
  "cv.exp1.1": { ar: "تطوير تطبيقات Flutter متكاملة للأندرويد وiOS", en: "Full Flutter apps for Android & iOS" },
  "cv.exp1.2": { ar: "بناء واجهات مستخدم جذابة وتفاعلية", en: "Building attractive & interactive UIs" },
  "cv.exp1.3": { ar: "التعامل مع APIs واستهلاك البيانات", en: "Working with APIs & data consumption" },
  "cv.exp1.4": { ar: "إدارة الحالة (State Management)", en: "State Management" },
  "cv.exp1.5": { ar: "تطبيق مبادئ Material Design", en: "Applying Material Design principles" },
  "cv.exp2.title": { ar: "تطبيقات Desktop باستخدام C#", en: "Desktop Apps with C#" },
  "cv.exp2.company": { ar: "Windows Desktop Applications", en: "Windows Desktop Applications" },
  "cv.exp2.1": { ar: "تطوير تطبيقات سطح المكتب باستخدام C# و .NET", en: "Desktop apps with C# & .NET" },
  "cv.exp2.2": { ar: "بناء واجهات Windows Forms احترافية", en: "Professional Windows Forms UIs" },
  "cv.exp2.3": { ar: "الربط مع قواعد البيانات (SQL Server)", en: "Database integration (SQL Server)" },
  "cv.exp2.4": { ar: "تطبيق مبادئ OOP والبرمجة الكائنية", en: "Applying OOP principles" },
  "cv.exp2.5": { ar: "معالجة الملفات والبيانات", en: "File & data processing" },
  "cv.exp3.title": { ar: "تطبيقات الويب (ASP.NET MVC)", en: "Web Apps (ASP.NET MVC)" },
  "cv.exp3.company": { ar: "Web Applications Development", en: "Web Applications Development" },
  "cv.exp3.1": { ar: "تطوير تطبيقات ويب باستخدام ASP.NET MVC", en: "Web apps with ASP.NET MVC" },
  "cv.exp3.2": { ar: "بناء Web APIs للتواصل مع قواعد البيانات", en: "Building Web APIs for database communication" },
  "cv.exp3.3": { ar: "تصميم واجهات المستخدم بـ HTML, CSS, JavaScript", en: "UI design with HTML, CSS, JavaScript" },
  "cv.exp3.4": { ar: "إدارة الجلسات والمصادقة (Authentication)", en: "Session & authentication management" },
  "cv.exp3.5": { ar: "تطبيق مبادئ MVC Pattern", en: "Applying MVC Pattern" },
  "cv.languages.title": { ar: "اللغات", en: "Languages" },
  "cv.lang.arabic": { ar: "العربية", en: "Arabic" },
  "cv.lang.arabic.level": { ar: "اللغة الأم - ممتاز", en: "Native - Excellent" },
  "cv.lang.english": { ar: "الإنجليزية", en: "English" },
  "cv.lang.english.level": { ar: "متوسط", en: "Intermediate" },
  "cv.interests.title": { ar: "الاهتمامات", en: "Interests" },
  "cv.interest.dev": { ar: "تطوير التطبيقات", en: "App Development" },
  "cv.interest.mobile": { ar: "تطبيقات الموبايل", en: "Mobile Apps" },
  "cv.interest.problem": { ar: "حل المشاكل البرمجية", en: "Problem Solving" },
  "cv.interest.ai": { ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" },
  "cv.interest.security": { ar: "الأمن السيبراني", en: "Cybersecurity" },
  "cv.interest.learning": { ar: "التعلم المستمر", en: "Continuous Learning" },
  "cv.download": { ar: "تحميل PDF", en: "Download PDF" },
  "cv.back": { ar: "العودة للموقع", en: "Back to Website" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem("lang") as Lang) || "ar";
  });

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.style.direction = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
