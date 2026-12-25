/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 700 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Ankit Shakya",
  title: "Hi, I'm Ankit",
  subTitle: emoji(
    "Python Backend Engineer | AI/LLM Systems. 3+ years building backend and AI/LLM systems with FastAPI, Django, PostgreSQL, and AWS."
  ),
  resumeLink:
    "https://rx.cv/shakyaankitt001/ankit-shakya", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/ShakyaAnkit",
  linkedin: "https://au.linkedin.com/in/ankit-shakya-9b30a919b/",
  gmail: "shakyaankitt001@gmail.com",
  // gitlab: "https://gitlab.com/saadpasta",
  // facebook: "https://www.facebook.com/saad.pasta7",
  // medium: "https://medium.com/@saadpasta",
  // stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "I build Python backend services, production APIs, and AI/LLM systems with FastAPI, Django, PostgreSQL, Redis, and AWS.",
  skills: [
    emoji(
      "Build Python backend services and REST APIs with FastAPI, Django, Flask, Celery, and microservices"
    ),
    emoji(
      "Build LLM and RAG workflows with LangChain, OpenAI/Anthropic APIs, pgvector, and knowledge graphs"
    ),
    emoji(
      "Deliver third-party API integrations, ETL pipelines, and reliable deployments on AWS with Docker and Terraform"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "FastAPI",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "Django",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Flask",
      fontAwesomeClassname: "fas fa-project-diagram"
    },
    {
      skillName: "REST APIs",
      fontAwesomeClassname: "fas fa-plug"
    },
    {
      skillName: "LangChain",
      fontAwesomeClassname: "fas fa-link"
    },
    {
      skillName: "RAG / LLMs",
      fontAwesomeClassname: "fas fa-brain"
    },
    {
      skillName: "PostgreSQL / pgvector",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Redis",
      fontAwesomeClassname: "fas fa-memory"
    },
    {
      skillName: "Celery",
      fontAwesomeClassname: "fas fa-tasks"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Terraform",
      fontAwesomeClassname: "fas fa-cogs"
    },
    {
      skillName: "JavaScript (working exposure)",
      fontAwesomeClassname: "fab fa-js"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "University of the Sunshine Coast",
      logo: require("./assets/images/usc_logo.svg").default,
      subHeader: "Master of Information and Communications Technology",
      duration: "Feb 2024 - Nov 2025",
      desc: "Completed Nov 2025; conferred 16 Apr 2026. GPA 6.38.",
      descBullets: []
    },
    {
      schoolName: "Kurukshetra University (Maharishi Ved Vyas Engineering College)",
      logo: require("./assets/images/Kurukshetra_University_logo.png"),
      subHeader: "Bachelor of Technology in Computer Science and Engineering",
      duration: "2015 - Dec 2019",
      desc: "First Division.",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Python Backend & APIs", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "AI/LLM Systems",
      progressPercentage: "85%"
    },
    {
      Stack: "Cloud Delivery",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Junior Software Engineer",
      company: "Jaimee.ai (Digital J Pty Ltd)",
      companylogo: require("./assets/images/logo-jaimee.png"),
      companylink: "https://www.jaimee.ai",
      date: "Nov 2025 – Present",
      location: "Remote (Brisbane, QLD)",
      desc: "",
      descBullets: [
        "Built and maintained Python backend services and APIs for a production AI chatbot and mobile app, integrating LLM, RAG, and knowledge-graph workflows.",
        "Reduced p95 memory retrieval latency from 2.56s to 1.2s and reduced isolated graph nodes from 100+ to 1-2 by improving memory context and graph association logic.",
        "Built ETL pipelines processing 5,000+ daily images and supported AI features serving 5,000+ daily queries with AWS-backed processing and vector embeddings.",
        "Improved production reliability through RAGAS/LangSmith evaluation, K6 load testing, Logfire observability, and Docker/Terraform deployment workflows."
      ],
      techTags: ["Python", "LLM/RAG", "Knowledge Graphs", "AWS", "Docker/Terraform"]
    },
    {
      role: "Open Source Contributor (Volunteer)",
      company: "AUTech Jobs",
      companylogo: require("./assets/images/logo-autech.png"),
      companylink: "https://autechjobs.com/",
      date: "Mar 2024 – Present",
      location: "Sydney, NSW",
      desc: "Volunteer open-source contribution alongside full-time employment.",
      descBullets: [
        "Built Python/Selenium scrapers across 10+ Australian job boards to collect unstructured vacancy data.",
        "Built ETL pipelines that standardize vacancy data for downstream use.",
        "Reduced ingestion processing time by 60% through reusable extraction and data-normalization workflows."
      ],
      techTags: ["Python", "Selenium", "ETL"]
    },
    {
      role: "Associate Software Engineer",
      company: "Guardsix (formerly Logpoint)",
      companylogo: require("./assets/images/logo-guardsix.png"),
      companylink: "https://www.guardsix.com/",
      date: "Sep 2022 – Feb 2024",
      location: "Lalitpur, Nepal",
      desc: "",
      descBullets: [
        "Built modular log-fetching services and integrations across 11 third-party platforms, including STIX/TAXII 2.1 feeds.",
        "Developed UniversalRestAPIFetcher, a reusable Python module for REST API extraction across 10+ sources, reducing repeated integration effort.",
        "Implemented pub/sub and API polling with retry logic to reduce log loss; supported AWS cloud migration of microservices and data pipelines."
      ],
      techTags: ["Python", "STIX/TAXII 2.1", "AWS", "Pub/Sub"]
    },
    {
      role: "Django Developer",
      company: "Prixa Technologies",
      companylogo: require("./assets/images/logo-prixa.png"),
      companylink: "https://prixa.net/",
      date: "Feb 2021 – Aug 2022",
      location: "Lalitpur, Nepal",
      desc: "",
      descBullets: [
        "Developed Django/Flask APIs and backend systems for web products using PostgreSQL and SQLite.",
        "Handled debugging, testing, deployment, and data migration for production releases.",
        "Maintained platforms serving 50,000+ daily active users and delivered monitoring, scheduling, and client workflow features."
      ],
      techTags: ["Django", "Flask", "PostgreSQL", "SQLite"]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "Selected work with verifiable links and honest scope.",
  projects: [
    {
      image: require("./assets/images/autechjobs_logo.png"),
      projectName: "AUTech Jobs — Open Source Contributor (Volunteer)",
      projectDesc:
        "Volunteer open-source work alongside full-time employment. Problem: Australian tech job listings were scattered across many boards. What I built: Python/Selenium scrapers and ETL pipelines across 10+ boards to standardize vacancy data. Stack: Python, Selenium, ETL.",
      footerLink: [
        {
          name: "Live Site",
          url: "https://autechjobs.com/"
        }
      ]
    },
    {
      image: require("./assets/images/project-localstack.svg").default,
      projectName: "LocalStack + Terraform AWS Infrastructure",
      projectDesc:
        "Problem: AWS infrastructure testing can be slow and costly. What I built: Terraform configuration that provisions 100 LocalStack AWS resources locally for development and testing. Stack: Terraform, LocalStack, Docker, AWS CLI.",
      footerLink: [
        {
          name: "GitHub Repo",
          url: "https://github.com/ShakyaAnkit/terraform-localstack-aws-dev"
        }
      ]
    },
    {
      image: require("./assets/images/project-portfolio.svg").default,
      projectName: "Portfolio Website (this site)",
      projectDesc:
        "Problem: Present my backend and AI/LLM work clearly to hiring managers. What I built: a React portfolio with content-driven sections, deployment to GitHub Pages, and CV-aligned content updates. Stack: React, SCSS, GitHub Pages.",
      footerLink: [
        {
          name: "GitHub Repo",
          url: "https://github.com/ShakyaAnkit/test-portfolio"
        },
        {
          name: "Live Site",
          url: "https://shakyaankit.com.np/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      subtitle:
        "Completed Certification from Microsoft for Azure AI Fundamentals",
      image: require("./assets/images/azure-ai-fundamentals.png"),
      imageAlt: "Microsoft Certified: Azure AI Fundamentals Badge",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.credly.com/badges/08f654e9-70fb-4bec-b92e-4bb25639e138/linked_in_profile"
        }
      ]
    },
    {
      title: "Microsoft Certified: Azure Data Fundamentals",
      subtitle:
        "Completed Certification from Microsoft for Azure Data Fundamentals",
      image: require("./assets/images/azure-data-fundamentals-600x600.png"),
      imageAlt: "Microsoft Certified: Azure Data Fundamentals Badge",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.credly.com/badges/be4f7aef-34a4-4b47-801b-6be7e7b3f843"
        }
      ]
    },
    {
      title: "IT Specialist - Python",
      subtitle:
        "Completed Certification for IT Specialist - Python",
      image: require("./assets/images/ITS-Badges_Python_1200px.png"),
      imageAlt: "ITS-Badge-Python",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.credly.com/badges/0978f8d0-ad2a-4d6f-8b53-24a2daa91898/public_url"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+61 449 094 743",
  email_address: "shakyaankitt001@gmail.com",
  location: "Brisbane, QLD, Australia"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
