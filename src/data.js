// Sob content ekhane. Ekhane edit korle website e change hobe.

// public/ folder er file gulor jonyo base path (GitHub Pages e "/Portfolio/")
export const BASE = import.meta.env.BASE_URL;

export const roles = ["UI/UX Designer","Frontend Developer","Web Developer"];

export const navLinks = [
  { id: "about", label: "About Me" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "design", label: "Design" },
  { id: "achievements", label: "Achievements" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact Me" },
];

export const socialLinks = [
  { href: "https://www.facebook.com/Alif.Mahmud.Talha", icon: "fab fa-facebook-f", label: "Facebook" },
  { href: "https://www.instagram.com/a.m_talha/", icon: "fab fa-instagram", label: "Instagram" },
  { href: "https://www.linkedin.com/in/alif-mahmud-talha-40278a2bb/", icon: "fab fa-linkedin-in", label: "LinkedIn" },
  { href: "https://github.com/Alif44-MT", icon: "fab fa-github", label: "GitHub" },
];

export const aboutText =
  "I am a Computer Science and Engineering graduate from the University of Asia Pacific, with a strong interest in Web Development and Software Engineering. I have hands-on experience with C++, Python, Django, REST APIs, and data structures. I recently completed my internship as a Frontend Developer at Eutropia IT, gaining practical experience in frontend development, UI/UX design, and building responsive web interfaces.I am passionate about learning new technologies, solving problems, and continuously improving my technical skills to build meaningful solutions and contribute to real-world projects.";

export const experience = [
  // DEMO: company, date, description, certificate ekhane tomar real info diye replace koro
  {
    title: "Frontend Developer",
    company: "Eutropia IT",
    date: "August 2026 – December 2026 · 4 months",
    description: "Gained practical experience in React.js, Vite, Figma, and API integration while designing UI/UX and developing responsive frontend interfaces for a web application in collaboration with the backend team.",
    certificate: "https://drive.google.com/file/d/1S07Q2ROPrhiUQCwdIS7FL9sZQYs-eLec/view?usp=drive_link",
    certLinkText: "View certificate",
  },

];

export const skillIcons = [
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", label: "React", glow: "#61dafb" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", label: "JS", glow: "#f7df1e" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", label: "C++", glow: "#4a8fd6" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", label: "CSS3", glow: "#2965f1" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", label: "HTML5", glow: "#e34f26" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", label: "Python", glow: "#3776ab" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg", label: "Canva", glow: "#00c4cc" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", label: "Figma", glow: "#a259ff" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg", label: "Django", tile: "django", glow: "#44b78b" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", label: "Git", glow: "#f05032" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", label: "GitHub", tile: "github", glow: "#a9bfe8" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", label: "MySQL", glow: "#4479a1" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", label: "VS Code", glow: "#007acc" },
];

// Skill tag -> hover-e card-er background e je chobi/icon dekhabe
const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
export const skillMedia = {
  "C++": { src: `${DEV}/cplusplus/cplusplus-original.svg`, glow: "#4a8fd6" },
  "Python": { src: `${DEV}/python/python-original.svg`, glow: "#3776ab" },
  "JavaScript": { src: `${DEV}/javascript/javascript-original.svg`, glow: "#f7df1e" },
  "HTML": { src: `${DEV}/html5/html5-original.svg`, glow: "#e34f26" },
  "CSS": { src: `${DEV}/css3/css3-original.svg`, glow: "#2965f1" },
  "React.js": { src: `${DEV}/react/react-original.svg`, glow: "#61dafb" },
  "Django": { src: `${DEV}/django/django-plain.svg`, glow: "#44b78b" },
  "Bootstrap": { src: `${DEV}/bootstrap/bootstrap-original.svg`, glow: "#7952b3" },
  "Git": { src: `${DEV}/git/git-original.svg`, glow: "#f05032" },
  "GitHub": { src: `${DEV}/github/github-original.svg`, glow: "#a9bfe8" },
  "VS Code": { src: `${DEV}/vscode/vscode-original.svg`, glow: "#007acc" },
  "MySQL": { src: `${DEV}/mysql/mysql-original.svg`, glow: "#4479a1" },
  "Figma": { src: `${DEV}/figma/figma-original.svg`, glow: "#a259ff" },
  "Canva": { src: `${DEV}/canva/canva-original.svg`, glow: "#00c4cc" },
  "OOP": { src: `${DEV}/java/java-original.svg`, glow: "#f89820" },
  "Data Structures": { icon: "fa-solid fa-sitemap", glow: "#4fd1c5" },
  "Algorithms": { icon: "fa-solid fa-diagram-project", glow: "#facc15" },
  "Machine Learning": { src: `${DEV}/tensorflow/tensorflow-original.svg`, glow: "#ff6f00" },
};

// Technical skill bars (name skillMedia-er key diye icon pabe)
export const technicalSkills = [
  { name: "HTML", value: 90 },
  { name: "CSS", value: 75 },
  { name: "JavaScript", value: 70 },
  { name: "Python", value: 75 },
  { name: "React", value: 70 },
];

// Professional skill rings
export const professionalSkills = [
  { name: "Creativity", value: 80 },
  { name: "Communication", value: 75 },
  { name: "Problem Solving", value: 65 },
  { name: "Teamwork", value: 85 },
];

export const skillGroups = [
  { title: "Languages", items: ["C++", "Python", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks", items: ["React", "Django", "Bootstrap", "React.js"] },
  { title: "Tools & Databases", items: ["Git", "GitHub", "VS Code", "MySQL", "Figma", "Canva"] },
  { title: "Fundamentals", items: ["OOP", "Data Structures", "Machine Learning"] },
];

export const projects = [
  {
    title: "Plantopia",
    description: "An e-commerce website built for a store that sells plants and plant accessories",
    icon: "fa-solid fa-code",
    image: "demo/project-plantopia.png",
    tags: ["HTML", "CSS", "JavaScript", "Python", "Django"],
    github: "https://github.com/Alif44-MT/Plantopia",
    live: "",
  },

  {
    title: "NearBite",
    description:
      "A donation-based web application for giving items, food, and money, and supporting NGO emergency appeals.",
    icon: "fa-solid fa-laptop-code",
    image: "demo/NearBite.png",
    tags: ["React", "Rest API", "Python", "Django", "Internship Project", "Frontend"],
    github: "https://github.com/Nusrat-Nabila/NearBite",
    live: "https://near-bite-alpha.vercel.app/",
  },

  {
    title: "Donature",
    description:
      "A donation-based web application for giving items, food, and money, and supporting NGO emergency appeals.",
    icon: "fa-solid fa-laptop-code",
    image: "demo/project-donature.png",
    tags: ["HTML", "CSS", "Python", "Django", "Team & University Project"],
    github: "https://github.com/nishat248/donature",
    live: "",
  },
  
];

export const achievements = [
  {
    title: "Inter University Collaborative Programming Contest 1.0 (UAP)",
    image: "demo/cp.png",
    icon: "fa-solid fa-trophy",
    link: "https://drive.google.com/file/d/1I8-e08bm0fybVH3FJnyge_HzA9-6ULLo/view",
    linkText: "Contest Certificate",
    year: "2024",
  },
  {
    title: "CTF Contest 1.0 (Cyber Security) (UAP)",
    image: "demo/Logo 2.png",
    icon: "fa-solid fa-medal",
    link: "https://drive.google.com/file/d/1QZfnIr3EiO956kAFetVXq52hAgbsTBbq/view",
    linkText: "CTF Contest Certificate",
    year: "2023",
  },
  {
    title: "Graphics Design Work Shop (WIT Institute)",
    image: "demo/WIT.png",
    icon: "fa-solid fa-certificate",
    link: "https://drive.google.com/file/d/1mRVTzaRICfN03yIxhPNzxj7HVHCJa_bb/view",
    linkText: "Graphics Design Work Shop Certificate",
    year: "2023",
  },
  {
    title: "English Spoken (Mentors)",
    image: "demo/men.png",
    icon: "fa-solid fa-certificate",
    link: "https://drive.google.com/file/d/1nmieF7f-iU51I_kx8aPan7ZNLR7MPPZ1/view",
    linkText: "English Spoken Certificate",
    year: "2023",
  },
];

export const contactInfo = [
  { icon: "fa-solid fa-envelope", text: "alifmahmud574@gmail.com" },
  { icon: "fa-solid fa-phone", text: "+8801604697632" },
  { icon: "fa-solid fa-location-dot", text: "Bangladesh, Dhaka" },
];

// Testimonial / review cards.
// DEMO: pore tomar actual pic (public/ folder-e), naam, role, comment diye replace koro.
// 3-ti-r beshi card hole arrow ashbe, 3-ti ba kom hole arrow ashbe na.
// DEMO card: publish korar age sob text, naam ar avatar tomar real content diye replace koro.
// Real review na thakle array khali rakho, tahole section ta ar dekhabe na.
export const testimonials = [
  { avatar: "demo/Nabila.png", name: "Nusrat Nabila", role: "Eutropia IT", text: "He is a hardworking, supportive and reliable teammate with excellent communication skills and great potential. Working with him was a great experience." },
  { avatar: "demo/Rafi.jpeg", name: "Al Rafi", role: "AIUB", text: "His strong skills in AI tools and others, along with report writing and research, helped me work faster and more productively. I truly appreciate his support and willingness to share his knowledge." },
];

// DEMO card: tomar actual design project diye replace koro (image, description, Figma link).
// DEMO: link gulo-te nijer Figma file-er URL boshao (ekhon placeholder)
export const designWork = [
  { title: "Donature", description: "Donature is a donation-based website where people can send their old goods to those who need them, donate money, and give charity to appeals posted by NGOs. It brings these ways of helping together in one place, making it easier for people to support others.", image: "demo/Donature.png", icon: "fab fa-figma", tags: ["Prototype","Website", "Charity"], link: "https://www.figma.com/design/Ph3POG8IF8dWdeqhCtzmFF/Donature?node-id=0-1&t=vT41AeMjTaKLFysP-1", linkText: "View in Figma" },

  { title: "NearBite", description: "NearBite is a web-based platform designed to help users discover restaurants, explore menus, view offers, and find suitable dining options. It includes features for customers, restaurant owners, and administrators, providing an interactive and user-friendly experience.", image: "demo/Near_Bite.png", icon: "fab fa-figma", tags: ["Prototype", "Website", "Restaurant"], link: "https://www.figma.com/", linkText: "View in Figma" },

  { title: "Lets Learn", description: "Let's Learn is a SaaS-style learning web app where users can explore courses, learn at their own pace and track progress through a clean, easy-to-use interface.", image: "demo/Lets Learn.png", icon: "fab fa-figma", tags: ["Web UI", "Saas"], link: "https://www.figma.com/", linkText: "View in Figma" },

  { title: "Trip_Expo", description: "Trip_Expo is a travel planning web app that helps users discover new destinations, create itineraries, and connect with Agencies.", image: "demo/Trip.png", icon: "fab fa-figma", tags: ["Landing Page","Mobile Responsive", "Travel Platform"], link: "https://www.figma.com/", linkText: "View in Figma" },
];

// ---- About section er avatar ----
// public/ folder e avatar file rakho (webm / mp4 / gif). Naam ta ekhane likho.
export const avatarMedia = "avatar.webp";

// ---- Contact / Footer config ----
export const CONTACT_EMAIL = "alifmahmud574@gmail.com";

// Formspree (free) form endpoint, jemon "https://formspree.io/f/abcdwxyz".
// Khali thakle: contact form Gmail compose khule message prefilled kore dibe.
export const CONTACT_ENDPOINT = "https://formspree.io/f/xgakoljn";

// WhatsApp: country code 880 + number (0 chara). 01604697632 -> 8801604697632
export const WHATSAPP_URL = "https://wa.me/8801604697632";

// Gmail compose: recipient already filled (alifmahmud574@gmail.com)
export const gmailComposeUrl = (subject = "", body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}` +
  `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// ---- Hero intro ----
export const heroIntro =
  "I build modern, responsive, and user-friendly web applications, combining frontend development with backend technologies to create complete web solutions.";


// ---- Section visibility ----
// Real content thakle section + nav link automatic dekhabe. Khali thakle nijei hide hobe.
export const hasTestimonials = testimonials.length > 0;
export const hasDesign = designWork.length > 0;
export const visibleNavLinks = navLinks.filter(
  (l) => (l.id !== "testimonials" || hasTestimonials) && (l.id !== "design" || hasDesign)
);
