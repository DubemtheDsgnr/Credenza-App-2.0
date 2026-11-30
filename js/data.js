/* Credenza demo data.
   Everything here is sample content for the clickable build. Nothing is sent anywhere. */
(function () {
  const today = new Date();
  const iso = (d) => new Date(d).toISOString();

  window.CREDENZA_SEED = function () {
    return {
      version: 3,
      session: null, // set on login
      pendingSignup: null,
      user: {
        id: "udemo",
        firstName: "Ifedubem",
        middleName: "",
        lastName: "Ezike",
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
        { id: "cbsc", provider: "akowe", name: "BSc Industrial Mathematics", institution: "Covenant University", degree: "BSc", course: "Industrial Mathematics", grade: "Second Class Upper", issuedBy: "Covenant University", issued: "2019-07-11", folderId: "funi", status: "VERIFIED", holder: "Ifedubem Ezike" },
        { id: "cuda", provider: "akowe", name: "Business Analytics Nanodegree", institution: "Udacity", degree: "Nanodegree", course: "Business Analytics", grade: "Completed", issuedBy: "Udacity", issued: "2021-03-02", folderId: "fpro", status: "VERIFIED", holder: "Ifedubem Ezike" },
        { id: "cgrw", provider: "akowe", name: "Growth Engineering Certificate", institution: "Akowe Academy", degree: "Certificate", course: "Growth Engineering", grade: "Pass", issuedBy: "Akowe", issued: "2023-05-18", folderId: "fpro", status: "VERIFIED", holder: "Ifedubem Ezike" },
        { id: "cwaec", provider: "waec", name: "WAEC SSCE Result 2014", institution: "WAEC", degree: "SSCE", course: "May/June", grade: "9 credits", issuedBy: "WAEC", issued: "2014-07-14", folderId: null, status: "PENDING", holder: "Ifedubem Ezike" },
      ],
      applications: [],
      career: {
        isPublic: true,
        general: { firstName: "Ifedubem", middleName: "", lastName: "Ezike", email: "demo@credenza.app", phone: "+2348000000000", title: "Lead Product Designer", location: "Lagos, Nigeria", summary: "Product designer with 5+ years shipping user focused products across EdTech, Fintech and digital credentialing." },
        educations: [{ institution: "Covenant University", degree: "BSc", field: "Industrial Mathematics", start: "2014", end: "2019", description: "" }],
        work: [
          { company: "Akowe", role: "Lead Product Designer", location: "Lagos", start: "2022", end: "", current: true, description: "Leading design for Issuance, Verify and Credenza." },
          { company: "Boostmate", role: "Product QA and Feature Testing", location: "Remote", start: "2026", end: "", current: true, description: "Feature testing and QA." },
        ],
        volunteer: [],
        skills: [{ category: "Design", skills: "Product strategy, UX research, Usability testing, Figma" }],
        projects: [{ name: "Akowe Credenza", url: "https://credenza.akowe.app", description: "Credential wallet for students and graduates." }],
        certifications: [{ name: "Business Analytics Nanodegree", issuer: "Udacity", date: "2021" }],
        languages: [{ language: "English", proficiency: "Native" }],
      },
      resumes: [{ id: "r1", title: "Product Designer Resume", template: "classic", color: "#1e293b", updatedAt: iso(today), fromProfile: true }],
    };
  };

  /* Sample academic directory used by the claim search. */
  window.CREDENZA_DIRECTORY = [
    { id: "akw_cu_2019_0142", name: "EZIKE IFEDUBEM", institution: "Covenant University", faculty: "Engineering", department: "Mathematics", course: "Industrial Mathematics", degree: "BSc", grade: "Second Class Upper", year: "2019" },
    { id: "akw_cu_2019_0377", name: "EZIKE IFEDUBEM C.", institution: "Covenant University", faculty: "Science and Technology", department: "Computer and Information Sciences", course: "Computer Science", degree: "BSc", grade: "First Class", year: "2019" },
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
