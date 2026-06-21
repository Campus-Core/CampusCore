export const categories = [
  { id: "pyq", label: "Previous Year Question Papers", tone: "gold" },
  { id: "unit-notes", label: "Unit Notes", tone: "blue" },
  { id: "important", label: "Important Questions", tone: "copper" },
  { id: "faculty", label: "Faculty Resources", tone: "green" },
  { id: "practical", label: "Practical Resources", tone: "violet" }
];

const pdf = (subject, file) => `assets/pdfs/${subject}/${file}.pdf`;

const makeResources = (slug, subjectName, updatedSeed = 11) => [
  {
    id: `${slug}-midsem`,
    type: "paper",
    category: "pyq",
    section: "Question Papers",
    name: "Mid Semester Paper",
    subjectName,
    path: pdf(slug, "midsem"),
    size: "1.8 MB",
    updated: `2026-02-${updatedSeed}`
  },
  {
    id: `${slug}-endsem`,
    type: "paper",
    category: "pyq",
    section: "Question Papers",
    name: "End Semester Paper",
    subjectName,
    path: pdf(slug, "endsem"),
    size: "2.4 MB",
    updated: `2026-04-${updatedSeed + 2}`
  },
  {
    id: `${slug}-important`,
    type: "important",
    category: "important",
    section: "Important Questions",
    name: "Important Questions",
    subjectName,
    path: pdf(slug, "important-questions"),
    size: "1.1 MB",
    updated: `2026-05-${updatedSeed}`
  },
  ...[1, 2, 3, 4, 5].map((unit) => ({
    id: `${slug}-unit-${unit}`,
    type: "unit",
    category: "unit-notes",
    section: "Study Material",
    name: `Unit ${unit} PDF`,
    unitName: `Unit ${unit}`,
    subjectName,
    path: pdf(slug, `unit${unit}`),
    size: `${(1.2 + unit / 4).toFixed(1)} MB`,
    updated: `2026-03-${String(updatedSeed + unit).padStart(2, "0")}`
  })),
  {
    id: `${slug}-lab`,
    type: "practical",
    category: "practical",
    section: "Practical Resources",
    name: "Practical File Guide",
    subjectName,
    path: pdf(slug, "practical-guide"),
    size: "980 KB",
    updated: `2026-04-${updatedSeed}`
  },
  {
    id: `${slug}-faculty`,
    type: "faculty",
    category: "faculty",
    section: "Faculty Resources",
    name: "Faculty Reference Sheet",
    subjectName,
    path: pdf(slug, "faculty-reference"),
    size: "760 KB",
    updated: `2026-05-${updatedSeed + 1}`
  }
];

export const subjects = [
  {
    slug: "applied-physics",
    semester: "Electrical Group",
    icon: "atom",
    name: "Applied Physics",
    code: "25AS101/25AS201",
    description: "Quantum Physics, Emerging Physics, Semiconductor, Electromagnetic Theory, Engineering Optics",
    accent: "#d7aa4b",
    resources: makeResources("engineering-physics", "Engineering Physics", 10)
  },
  {
    slug: "electrical-engineering",
    semester: "Electrical Group",
    icon: "bolt",
    name: "Electrical Engineering",
    code: "25EL101/25EL201",
    description: "Solving Electrical Circuit, Steady State Analysis of A.C Circuit, 1-phase Transformer, D.C Machines, Electrical Energy.",
    accent: "#c7773f",
    resources: makeResources("electrical-engineering", "Electrical Engineering", 8)
  },
  {
    slug: "mathematics-1",
    semester: "1",
    icon: "sigma",
    name: "Mathematics-I",
    code: "25AS102",
    description: "Vector Space, Linear Transformation, Matrices, Statistics-I, Statistics-II.",
    accent: "#85a9c8",
    resources: makeResources("mathematics-1", "Mathematics-I", 13)
  },
  {
    slug: "mathematics-2",
    semester: 2,
    icon: "axis",
    name: "Mathematics-II",
    code: "25AS201",
    description: "Jacobians and Properrties of Jacobians, Multivariable Calculus ,Vector Calculus, Ordinary Differential Equation, Laplace Transform.",
    accent: "#85a9c8",
    resources: makeResources("mathematics-2", "Mathematics-II", 14)
  },
  {
    slug: "dsa-1",
    semester: "1",
    icon: "nodes",
    name: "DSA-I",
    code: "25CS101",
    description: "What is Data Structure?, Intro to C++, Loops and Array, Functions, Strings.",
    accent: "#69b68d",
    resources: makeResources("dsa-1", "DSA-I", 7)
  },
  {
    slug: "dsa-2",
    semester: "2",
    icon: "nodes",
    name: "DSA-II",
    code: "25CS201",
    description: "What is Data Structure?, Intro to C++, Loops and Array, Functions, Strings.",
    accent: "#69b68d",
    resources: makeResources("dsa-2", "DSA-II", 7)
  },
  {
    slug: "design-thinking",
    semester: "Electronics Group",
    icon: "draft",
    name: "Design Thinking",
    code: "25HU102",
    description: "Design Thinking Introduction, Design Thinking Framework, Design Thinking Techniques, Innovation, IPR and Enterpreneurship.",
    accent: "#d7aa4b",
    resources: makeResources("design-thinking", "Design Thinking", 9)
  },
  {
    slug: "soft-skills",
    semester: "Electronics Group",
    icon: "speech",
    name: "Soft Skills",
    code: "25HU101",
    description: "Communication, presentation, group discussion, professional etiquette, and interviews.",
    accent: "#b995d8",
    resources: makeResources("soft-skills", "Soft Skills", 12)
  },
  {
    slug: "electronics-engineering",
    semester: "Electronics Group",
    icon: "chip",
    name: "Electronics Engineering",
    code: "25EC101/25EC201",
    description: "Semiconductor, BJT and FET, Digital Electronics, Basics of Integral Circuit, Generation of Cellular Network.",
    accent: "#c7773f",
    resources: makeResources("electronics-engineering", "Electronics Engineering", 9)
  },
  {
    slug: "mechanical-engineering",
    semester: "Electronics Group",
    icon: "gear",
    name: "Mechanical Engineering",
    code: "25ME101/25ME201",
    description: "Basics of M.E, E.V and I.C Engine, Thermodynamics, Automation, Robotics and 3D Printing.",
    accent: "#d7aa4b",
    resources: makeResources("mechanical-engineering", "Mechanical Engineering", 11)
  },
  {
    slug: "environmental-and-sustainability",
    semester: "Electrical Group",
    icon: "leaf",
    name: "Environmental and Sustainability (EVS)",
    code: "25AS103/25AS203",
    description: "Environmental System and Sustainability Principles, Pollution control, climate Energy Alternatives, Importace of ISO, Laws and Policies.",
    accent: "#69b68d",
    resources: makeResources("environmental-and-sustainability", "Environmental and Sustainability (EVS)", 10)
  },
  {
    slug: "essentials-of-ai",
    semester: "Electrical Group",
    icon: "brain",
    name: "Essentials of AI",
    code: "25AI101/25AI201",
    description: "Statistics, Intelligent Agents, Python, Prompt Engineering, Modern AI Approach and Ethics.",
    accent: "#b995d8",
    resources: makeResources("essentials-of-ai", "Essentials of AI", 13)
  }
];

export const notices = [
  {
    id: "notice-midsem",
    title: "Mid Semester Schedule Released",
    tag: "Examination",
    date: "2026-02-28",
    priority: "High",
    body: "Updated mid semester assessment windows and reporting instructions are available for Semester 1 and 2."
  },
  {
    id: "notice-endsem",
    title: "End Semester Form Verification",
    tag: "Academic",
    date: "2026-04-18",
    priority: "Medium",
    body: "Students should verify subject registrations and practical eligibility records before the final submission window."
  },
  {
    id: "notice-practical",
    title: "Practical Examination Notices",
    tag: "Labs",
    date: "2026-04-25",
    priority: "High",
    body: "Department lab coordinators have published revised batches, viva slots, and file submission checkpoints."
  },
  {
    id: "notice-calendar",
    title: "Academic Calendar Update",
    tag: "Calendar",
    date: "2026-05-04",
    priority: "Low",
    body: "The autonomous batch academic calendar now includes project review weeks and final remedial sessions."
  }
];

export const quickLinks = [
  "Latest Unit Notes",
  "Semester 1 PYQs",
  "Semester 2 PYQs",
  "Important Questions",
  "Practical Guides"
];

export const getAllResources = () =>
  subjects.flatMap((subject) =>
    subject.resources.map((resource) => ({
      ...resource,
      subjectSlug: subject.slug,
      subjectCode: subject.code,
      semester: subject.semester
    }))
  );

export const getSubject = (slug) => subjects.find((subject) => subject.slug === slug);

export const getResource = (id) => getAllResources().find((resource) => resource.id === id);
