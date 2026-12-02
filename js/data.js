/* Credenza demo data.
   Everything here is sample content for the clickable build. Nothing is sent anywhere. */
(function () {
  const today = new Date();
  const iso = (d) => new Date(d).toISOString();

  window.CREDENZA_SEED = function () {
    return {
      version: 4,
      session: null, // set on login
      pendingSignup: null,
      user: {
        id: "udemo",
        firstName: "Tobenna",
        middleName: "",
        lastName: "Nwosu",
        email: "demo@credenza.app",
        password: "Credenza123!",
        phone: "+2348000000000",
        country: "Nigeria",
        ninVerified: true,
        emailNotifications: true,
        promoEmails: true,
        createdAt: iso("2026-09-01"),
        lastLogin: iso(today),
      },
      plan: { id: "free", aiUsed: 1, downloadsUsed: 0, expires: iso("2026-12-31") },
      folders: [
        { id: "funi", name: "University", description: "Degree and transcripts", color: "#008081" },
        { id: "fpro", name: "Professional", description: "Certifications", color: "#7c3aed" },
      ],
      credentials: [
        { id: "cbsc", provider: "akowe", name: "BSc Computer Science", institution: "University of Benin", degree: "BSc", course: "Computer Science", grade: "Second Class Upper", issuedBy: "University of Benin", issued: "2018-11-20", folderId: "funi", status: "VERIFIED", holder: "Tobenna Nwosu" },
        { id: "cuda", provider: "akowe", name: "Data Analytics Certificate", institution: "Lagos Business School", degree: "Certificate", course: "Data Analytics", grade: "Completed", issuedBy: "Lagos Business School", issued: "2021-03-02", folderId: "fpro", status: "VERIFIED", holder: "Tobenna Nwosu" },
        { id: "cgrw", provider: "akowe", name: "Project Management Certificate", institution: "Akowe Academy", degree: "Certificate", course: "Project Management", grade: "Pass", issuedBy: "Akowe", issued: "2023-05-18", folderId: "fpro", status: "VERIFIED", holder: "Tobenna Nwosu" },
        { id: "cwaec", provider: "waec", name: "WAEC SSCE Result 2012", institution: "WAEC", degree: "SSCE", course: "May/June", grade: "9 credits", issuedBy: "WAEC", issued: "2012-08-10", folderId: null, status: "PENDING", holder: "Tobenna Nwosu" },
      ],
      applications: [],
      career: {
        isPublic: true,
        general: { firstName: "Tobenna", middleName: "", lastName: "Nwosu", email: "demo@credenza.app", phone: "+2348000000000", title: "Software Engineer", location: "Abuja, Nigeria", summary: "Software engineer with experience building web and mobile products for logistics and financial services." },
        educations: [{ institution: "University of Benin", degree: "BSc", field: "Computer Science", start: "2013", end: "2018", description: "" }],
        work: [
          { company: "Brightline Technologies", role: "Software Engineer", location: "Abuja", start: "2022", end: "", current: true, description: "Builds and maintains customer facing web applications." },
          { company: "Northwind Labs", role: "Frontend Developer", location: "Remote", start: "2019", end: "2022", current: false, description: "Built dashboards and internal tools." },
        ],
        volunteer: [],
        skills: [{ category: "Engineering", skills: "JavaScript, React, Node.js, SQL" }],
        projects: [{ name: "Route Planner", url: "https://example.com", description: "Delivery route planning tool for small logistics teams." }],
        certifications: [{ name: "Data Analytics Certificate", issuer: "Lagos Business School", date: "2021" }],
        languages: [{ language: "English", proficiency: "Native" }],
      },
      resumes: [{ id: "r1", title: "Software Engineer Resume", template: "classic", color: "#1e293b", updatedAt: iso(today), fromProfile: true }],
    };
  };

  /* Sample academic directory used by the claim search. */
  window.CREDENZA_DIRECTORY = [
    { id: "akw_uniben_2018_0142", name: "NWOSU TOBENNA", institution: "University of Benin", faculty: "Physical Sciences", department: "Computer Science", course: "Computer Science", degree: "BSc", grade: "Second Class Upper", year: "2018" },
    { id: "akw_uniben_2018_0377", name: "NWOSU TOBENNA K.", institution: "University of Benin", faculty: "Physical Sciences", department: "Physics", course: "Physics", degree: "BSc", grade: "First Class", year: "2018" },
    { id: "akw_unilag_2018_2210", name: "ADEYEMI TOLUWANI GRACE", institution: "University of Lagos", faculty: "Social Sciences", department: "Economics", course: "Economics", degree: "BSc", grade: "Second Class Upper", year: "2018" },
    { id: "akw_ui_2020_0911", name: "OKAFOR CHIDINMA ADA", institution: "University of Ibadan", faculty: "Arts", department: "English", course: "English Language", degree: "BA", grade: "Second Class Upper", year: "2020" },
    { id: "akw_unn_2017_0420", name: "EZE EMEKA JOHN", institution: "University of Nigeria, Nsukka", faculty: "Engineering", department: "Electrical Engineering", course: "Electrical Engineering", degree: "BEng", grade: "First Class", year: "2017" },
    { id: "akw_cu_2021_0055", name: "BELLO AISHA FATIMA", institution: "Covenant University", faculty: "Business", department: "Accounting", course: "Accounting", degree: "BSc", grade: "Second Class Upper", year: "2021" },
  ];

  window.CREDENZA_PLANS = [
    { id: "free", name: "Free", description: "Get started with the basics", price: 0, days: 30, ai: 5, downloads: 2 },
    { id: "pro", name: "Pro", description: "For active job seekers", price: 2500, days: 30, ai: 50, downloads: 20 },
    { id: "premium", name: "Premium", description: "Unlimited everything", price: 6000, days: 90, ai: null, downloads: null },
  ];

  window.CREDENZA_WAEC_RESULT = {
    centre: "LAGOS MODEL COLLEGE",
    subjects: [
      ["ENGLISH LANGUAGE", "B3"], ["MATHEMATICS", "A1"], ["FURTHER MATHEMATICS", "A1"], ["PHYSICS", "B2"],
      ["CHEMISTRY", "B3"], ["BIOLOGY", "B2"], ["ECONOMICS", "A1"], ["CIVIC EDUCATION", "A1"], ["DATA PROCESSING", "B2"],
    ],
  };

  window.CREDENZA_PRICES = { waecResult: 6500, waecCertificate: 15000 };
})();
