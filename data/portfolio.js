export const portfolioData = {
  personal: {
    name: "Divyam Bansal",
    wordmark: "DIVYAM BANSAL",
    title: "Computer Engineering Student | Software Developer",
    heroLabel: "HELLO, I'M DIVYAM BANSAL",
    heroHeading: "Building Digital Experiences Through Code.",
    heroIntro:
      "I'm a Computer Engineering student at Thapar Institute of Engineering and Technology, passionate about software development, full-stack applications and machine learning. I enjoy turning ideas into practical digital solutions.",
    profileImage: "/images/profile.jpg",
    email: "dbansal60_be24@thapar.edu",
    emails: ["dbansal60_be24@thapar.edu", "divyambansal976@gmail.com"],
    phone: "8427529368",
  },

  socials: {
    github: "https://github.com/divyambansal7",
    linkedin: "https://linkedin.com/in/divyam-bansal-34a452428/",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    heading: "A Little About Me",
    description:
      "I'm a Computer Engineering student with a strong interest in building useful software products. I enjoy working across the frontend and backend, exploring machine learning, and solving programming challenges. I believe good software combines thoughtful design, clean code and practical problem-solving.",
    highlights: [
      {
        label: "Education",
        value: "Thapar Institute of Engineering and Technology.",
        icon: "GraduationCap",
      },
      {
        label: "Focus",
        value: "Full-Stack Development and Machine Learning.",
        icon: "Layers",
      },
      {
        label: "Interests",
        value: "Software Development, Data Analytics and Problem Solving.",
        icon: "Compass",
      },
    ],
  },

  skills: {
    heading: "Technologies I Work With",
    groups: [
      {
        title: "Programming Languages",
        icon: "Code2",
        items: ["C++", "JavaScript", "Python", "SQL"],
      },
      {
        title: "Frontend Development",
        icon: "Layout",
        items: ["HTML", "CSS", "React.js", "Next.js"],
      },
      {
        title: "Backend & Database",
        icon: "Server",
        items: ["Node.js", "FastAPI", "MongoDB"],
      },
      {
        title: "Tools & Data",
        icon: "Database",
        items: ["Git", "GitHub", "Scikit-learn", "Microsoft Excel"],
      },
    ],
  },

  projects: {
    heading: "Selected Projects",
    items: [
      {
        id: "smartcare",
        number: "01",
        title: "SmartCare – Healthcare Risk Prediction Platform",
        description:
          "An intelligent healthcare platform that predicts diabetes and heart disease risks using machine learning models. Built with a FastAPI backend and Next.js frontend, providing an intuitive interface for risk assessment.",
        image: "/images/smartcare.png",
        imageAlt: "SmartCare Healthcare Risk Prediction Platform preview",
        technologies: [
          "Next.js",
          "FastAPI",
          "Python",
          "Scikit-learn",
          "JavaScript",
          "Tailwind CSS",
        ],
        github: "https://github.com/divyambansal7/smartcare",
        liveDemo: "https://smartcare-peach.vercel.app/",
        featured: true,
      },
      {
        id: "jewelry-store",
        number: "02",
        title: "Jewelry E-Commerce Website",
        description:
          "A modern e-commerce website focused on presenting jewelry products through an attractive interface and smooth shopping experience.",
        image: "/images/jewelry-store.jpg",
        imageAlt: "Jewelry E-Commerce Website preview",
        technologies: ["Next.js", "React.js", "JavaScript", "HTML", "CSS"],
        github: "https://github.com/divyambansal7/Jewellery-E-commerce-Website",
        liveDemo: "",
        featured: true,
      },
    ],
  },

  education: {
    heading: "Education",
    items: [
      {
        degree: "Bachelor of Engineering – Computer Engineering",
        institution: "Thapar Institute of Engineering and Technology",
        status: "Currently Pursuing",
        scoreLabel: "CGPA",
        scoreValue: "7.16",
      },
      {
        degree: "Class 10th (Secondary)",
        institution: "CBSE Board",
        status: "Completed",
        scoreLabel: "Score",
        scoreValue: "85.4%",
      },
    ],
  },

  contact: {
    heading: "Let's Build Something Together",
    description:
      "Have an interesting idea, opportunity or project in mind? I'd love to connect and explore how we can make it happen.",
  },
};
