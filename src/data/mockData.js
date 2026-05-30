export const MOCK_USERS = [
  {
    id: "u1",
    name: "Ahmed Hassan",
    email: "ahmed@example.com",
    password: "Ahmed1234",
    role: "jobseeker",
    avatar: "AH",
  },
  {
    id: "u2",
    name: "Sara Mohamed",
    email: "sara@example.com",
    password: "Sara1234",
    role: "employer",
    avatar: "SM",
    company: "Instabug",
  },
];

export const MOCK_JOBS = [
  {
    id: "j1",
    title: "Frontend Developer",
    company: "Instabug",
    companyId: "u2",
    location: "Cairo, Egypt",
    type: "Full-time",
    workMode: "Remote",
    salary: "$3,000 – $5,000",
    stack: ["React", "TypeScript", "Tailwind"],
    level: "Mid",
    description:
      "We are looking for a passionate Frontend Developer to join our Cairo-based team. You will work on Instabug's SDK dashboard used by thousands of developers worldwide.",
    requirements: [
      "2+ years of React experience",
      "Strong TypeScript skills",
      "Experience with REST APIs",
      "Git & team collaboration",
    ],
    postedAt: "2024-03-10",
    isNew: true,
    applicants: 12,
  },
  {
    id: "j2",
    title: "React Developer",
    company: "Breadfast",
    companyId: "u2",
    location: "Cairo, Egypt",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$2,500 – $4,000",
    stack: ["React", "Next.js", "Redux"],
    level: "Junior",
    description:
      "Join Breadfast's engineering team and help us build the future of grocery delivery. You will collaborate closely with product and design.",
    requirements: [
      "1+ year React experience",
      "Familiarity with Next.js",
      "Responsive design skills",
    ],
    postedAt: "2024-03-09",
    isNew: true,
    applicants: 28,
  },
  {
    id: "j3",
    title: "UI Engineer",
    company: "Swvl",
    companyId: "u2",
    location: "Dubai / Remote",
    type: "Full-time",
    workMode: "Remote",
    salary: "$4,000 – $6,000",
    stack: ["React", "TypeScript", "GraphQL"],
    level: "Senior",
    description:
      "Help build world-class transportation interfaces used by millions across MENA & Africa.",
    requirements: [
      "4+ years React experience",
      "TypeScript required",
      "GraphQL knowledge",
      "Design system experience",
    ],
    postedAt: "2024-03-08",
    isNew: false,
    applicants: 7,
  },
  {
    id: "j4",
    title: "Junior Frontend Engineer",
    company: "Vezeeta",
    companyId: "u2",
    location: "Cairo, Egypt",
    type: "Full-time",
    workMode: "On-site",
    salary: "$1,500 – $2,500",
    stack: ["Vue", "JavaScript", "SCSS"],
    level: "Junior",
    description:
      "Great opportunity to grow in a fast-paced healthcare startup. Mentorship provided.",
    requirements: ["Vue.js basics", "HTML/CSS mastery", "Eagerness to learn"],
    postedAt: "2024-03-07",
    isNew: false,
    applicants: 45,
  },
  {
    id: "j5",
    title: "Next.js Developer",
    company: "Paymob",
    companyId: "u2",
    location: "Cairo, Egypt",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$3,000 – $5,000",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    level: "Mid",
    description:
      "Build fast, SEO-friendly payment interfaces that power businesses across Africa and the Middle East.",
    requirements: [
      "Next.js SSR/SSG experience",
      "TypeScript proficiency",
      "Performance optimization skills",
    ],
    postedAt: "2024-03-06",
    isNew: false,
    applicants: 19,
  },
  {
    id: "j6",
    title: "Vue.js Developer",
    company: "Elmenus",
    companyId: "u2",
    location: "Cairo, Egypt",
    type: "Part-time",
    workMode: "On-site",
    salary: "$2,000 – $3,500",
    stack: ["Vue", "Vuex", "JavaScript"],
    level: "Mid",
    description:
      "Join the #1 food discovery platform in Egypt and help shape the user experience for millions of food lovers.",
    requirements: [
      "Vue.js + Vuex",
      "REST API integration",
      "Agile workflow experience",
    ],
    postedAt: "2024-03-05",
    isNew: false,
    applicants: 33,
  },
  {
    id: "j7",
    title: "React Native Developer",
    company: "Halan",
    companyId: "u2",
    location: "Cairo, Egypt",
    type: "Full-time",
    workMode: "Remote",
    salary: "$3,500 – $5,500",
    stack: ["React Native", "TypeScript", "Redux"],
    level: "Mid",
    description:
      "Build mobile apps for Egypt's leading fintech super-app serving millions of users.",
    requirements: [
      "2+ years React Native",
      "iOS & Android publishing",
      "Redux Toolkit experience",
    ],
    postedAt: "2024-03-04",
    isNew: false,
    applicants: 21,
  },
  {
    id: "j8",
    title: "Frontend Tech Lead",
    company: "Fawry",
    companyId: "u2",
    location: "Cairo, Egypt",
    type: "Full-time",
    workMode: "On-site",
    salary: "$5,000 – $8,000",
    stack: ["React", "TypeScript", "Micro-Frontend"],
    level: "Senior",
    description:
      "Lead a team of 5 frontend engineers building Egypt's largest payment network interfaces.",
    requirements: [
      "6+ years frontend experience",
      "Team leadership skills",
      "Micro-frontend architecture",
      "Strong system design skills",
    ],
    postedAt: "2024-03-03",
    isNew: false,
    applicants: 5,
  },
];

const delay = (ms = 3000) => new Promise((res) => setTimeout(res, ms));

export const api = {
  getJobs: async () => {
    await delay(1000);
    return MOCK_JOBS;
  },

  getJob: async (jobId) => {
    await delay(1000);
    const job = MOCK_JOBS.find((j) => j.id === jobId);
    if (!job) throw new Error("Job Not Found");
    return job;
  },

  login: async (email, password) => {
    await delay(1000);
    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password,
    );
    if (!user) throw new Error("Invalid Email Or Password");
    const { password: _, ...safeUser } = user;
    return safeUser;
  },

  register: async (name, email, password, role) => {
    await delay(1000);
    const exist = MOCK_USERS.find((u) => u.email === email);
    if (exist) throw new Error("Email Already Registered");
    const newUser = {
      id: `u${Date.now()}`,
      name,
      email,
      password,
      role,
      avatar: name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2),
    };
    MOCK_USERS.push(newUser);
    const { password: _, ...safeUser } = newUser;
    return safeUser;
  },

  createJob: async (jobData) => {
    await delay(1000);
    const newJob = {
      id: `j${Date.now()}`,
      ...jobData,
      postedAt: new Date().toISOString().split("T")[0],
      isNew: true,
      applicants: 0,
    };

    return newJob;
  },

  applyJob: async (jobId, userId) => {
    await delay(1000);
    return {
      success: true,
      jobId,
      userId,
      appliedAt: new Date().toISOString(),
    };
  },
};
