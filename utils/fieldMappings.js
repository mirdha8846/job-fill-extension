// ============ FIELD MAPPINGS (Global) ============

const FIELD_MAPPINGS = {
  // Personal Info
  firstName: {
    keywords: ["first name", "first_name", "firstname", "given name", "fname"],
    priority: 1, storageKey: "personal.firstName", type: "text"
  },
  lastName: {
    keywords: ["last name", "last_name", "lastname", "surname", "family name", "lname"],
    priority: 1, storageKey: "personal.lastName", type: "text"
  },
  fullName: {
    keywords: ["full name", "fullname", "your name", "name", "applicant name", "candidate name"],
    priority: 2, storageKey: "personal.fullName", type: "text"
  },
  email: {
    keywords: ["email", "e-mail", "email address", "mail", "email id", "work email"],
    priority: 1, storageKey: "personal.email", type: "email"
  },
  phone: {
    keywords: ["phone", "mobile", "contact number", "telephone", "tel", "cell", "phone number", "mobile number"],
    priority: 1, storageKey: "personal.phone", type: "tel"
  },
  dob: {
    keywords: ["date of birth", "dob", "birth date", "birthday"],
    priority: 1, storageKey: "personal.dob", type: "date"
  },
  gender: {
    keywords: ["gender", "sex", "male/female"],
    priority: 1, storageKey: "personal.gender", type: "radio"
  },
  nationality: {
    keywords: ["nationality", "citizenship"],
    priority: 1, storageKey: "personal.nationality", type: "text"
  },
  address: {
    keywords: ["address", "current address", "street address"],
    priority: 1, storageKey: "personal.address", type: "text"
  },
  city: {
    keywords: ["city", "current city", "town"],
    priority: 1, storageKey: "personal.city", type: "text"
  },
  state: {
    keywords: ["state", "province", "region"],
    priority: 1, storageKey: "personal.state", type: "text"
  },
  country: {
    keywords: ["country", "nation", "country/region"],
    priority: 1, storageKey: "personal.country", type: "select"
  },
  zip: {
    keywords: ["zip", "postal code", "pincode", "zipcode", "zip code", "postal"],
    priority: 1, storageKey: "personal.zip", type: "text"
  },
  linkedin: {
    keywords: ["linkedin", "linkedin url", "linkedin profile"],
    priority: 1, storageKey: "personal.linkedin", type: "url"
  },
  github: {
    keywords: ["github", "github profile", "github url"],
    priority: 1, storageKey: "personal.github", type: "url"
  },
  portfolio: {
    keywords: ["portfolio", "website", "personal website", "portfolio url"],
    priority: 1, storageKey: "personal.portfolio", type: "url"
  },
  resumeUrl: {
    keywords: ["resume link", "resume url", "link to resume", "link to cv", "cv link", "cv url", "resume"],
    priority: 1, storageKey: "personal.resumeUrl", type: "url"
  },

  // Education
  collegeName: {
    keywords: ["college", "university", "institution", "college name", "university name", "school", "institute"],
    priority: 1, storageKey: "education.collegeName", type: "text"
  },
  degree: {
    keywords: ["degree", "qualification", "course", "program", "b.tech", "btech", "m.tech", "mba", "bca", "mca"],
    priority: 1, storageKey: "education.degree", type: "text"
  },
  stream: {
    keywords: ["stream", "branch", "specialization", "field of study", "major", "discipline", "department", "cse", "computer science"],
    priority: 1, storageKey: "education.stream", type: "text"
  },
  graduationYear: {
    keywords: ["graduation year", "year of passing", "passing year", "batch", "year of graduation"],
    priority: 1, storageKey: "education.graduationYear", type: "text"
  },
  cgpa: {
    keywords: ["cgpa", "gpa", "percentage", "marks", "score", "grade"],
    priority: 1, storageKey: "education.cgpa", type: "text"
  },

  // Professional
  currentTitle: {
    keywords: ["current job title", "designation", "current role", "job title", "title", "recent role", "intern title", "role"],
    priority: 1, storageKey: "professional.currentTitle", type: "text"
  },
  experience: {
    keywords: ["total years of experience", "years of experience", "experience", "total experience"],
    priority: 1, storageKey: "professional.experience", type: "text"
  },
  currentCompany: {
    keywords: ["current company", "company", "employer", "current employer", "recent company", "internship company"],
    priority: 1, storageKey: "professional.currentCompany", type: "text"
  },
  currentCTC: {
    keywords: ["current ctc", "current salary", "salary", "pay"],
    priority: 1, storageKey: "professional.currentCTC", type: "text"
  },
  expectedCTC: {
    keywords: ["expected ctc", "expected salary", "salary expectations"],
    priority: 1, storageKey: "professional.expectedCTC", type: "text"
  },
  noticePeriod: {
    keywords: ["notice period", "availability", "when can you start", "start date", "earliest start date"],
    priority: 1, storageKey: "professional.noticePeriod", type: "text"
  },
  relocate: {
    keywords: ["willing to relocate", "relocate", "relocation"],
    priority: 1, storageKey: "professional.relocate", type: "radio"
  },
  internshipDetails: {
    keywords: ["internship details", "internship experience", "describe your internship", "project details", "experience summary", "work experience", "responsibilities"],
    priority: 1, storageKey: "professional.internshipDetails", type: "textarea"
  },

  // Documents
  coverLetter: {
    keywords: ["cover letter", "message to hiring manager", "why do you want to join", "about yourself"],
    priority: 1, storageKey: "documents.coverLetter", type: "textarea"
  }
};
