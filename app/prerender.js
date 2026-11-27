import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.resolve(__dirname, 'dist');

// Fully-qualified SEO and JSON-LD Schema blueprints for pre-rendering
const ROUTE_SEO = {
  '/': {
    title: "Advanced Medical Simulators for Clinical Training | One Simulation",
    description: "One Simulation develops cutting-edge medical and healthcare simulators for hospitals and medical universities, designed to train doctors and medical students through advanced hardware and software simulation technologies.",
    keywords: ["medical simulators", "healthcare simulation", "clinical training devices", "surgical simulator India", "medical university training", "hospital skills lab equipment", "One Simulation", "Ankur Srivastava", "Ankur Srivastava One Simulation", "Ankur Srivastava One Learning", "One Simulation CEO", "One Learning COO", "Ankur Srivastava AI healthcare", "Khushboo Srivastava", "Khushboo Srivastava One Simulation", "Khushboo Srivastava One Learning", "One Simulation Co-Founder", "One Learning CMD", "Khushboo Srivastava ultrasound", "Dr. Asma Khalil", "Dr. Asma Khalil Fetal Medicine", "Professor Asma Khalil", "Asma Khalil One Simulation consultant", "Liverpool Women's University Hospital", "St George's Hospital twins pregnancy specialist", "IRIA", "Indian Radiological And Imaging Association", "One Simulation IRIA conference", "IRIA radiology training India", "SFM", "Society of Fetal Medicine", "One Simulation SFM conference", "SFM fetal medicine India", "AICOG", "All India Congress of Obstetrics & Gynaecology", "One Simulation AICOG conference", "AICOG OBGYN simulator India", "RCOG London", "Royal College of Obstetricians and Gynaecologists", "One Simulation RCOG conference", "RCOG Dr. Asma Khalil vice president", "Medical simulation jobs", "simulation healthcare jobs", "simulation healthcare careers", "simulation healthcare courses", "simulation healthcare education", "simulation healthcare conferences", "Medical simulation centre", "Medical simulation companies", "Medical simulation lab", "Medical simulation lab in India", "Medical simulation centres in India", "Medical simulation manufacturers in India", "Indian Medical simulation", "Medical simulation companies in India"],
    schema: {
      "@context": "https://schema.org",
      "@type": "Corporation",
      "name": "One Simulation",
      "url": "https://onesimulation.co.in",
      "logo": "https://onesimulation.co.in/favicon.jpg",
      "description": "One Simulation develops cutting-edge medical and healthcare simulators for hospitals and medical universities, designed to train doctors and medical students through advanced hardware and software simulation technologies.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "NX One, Plot No. 17, Tech Zone IV",
        "addressLocality": "Greater Noida West",
        "postalCode": "201306",
        "addressCountry": "IN"
      },
      "areaServed": [
        "India",
        "United Kingdom",
        "United States",
        "Germany",
        "Japan",
        "European Union",
        "China",
        "Russia",
        "France",
        "Canada",
        "Australia",
        "Brazil",
        "South Korea"
      ],
      "sameAs": [
        "https://www.facebook.com/profile.php?id=61563234561437",
        "https://www.instagram.com/one_simulation/",
        "https://x.com/O_Simulation",
        "https://www.linkedin.com/company/one-simulation/"
      ],
      "member": [
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Principal Clinical Consultant & Fetal Medicine Advisor",
          "description": "Professor of Fetal Medicine, Consultant Obstetrician, internationally renowned specialist in Maternal-Fetal Medicine, and Vice President of the Royal College of Obstetricians and Gynaecologists (RCOG).",
          "url": "https://asmakhalil.co.in/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        }
      ],
      "founder": [
        {
          "@type": "Person",
          "name": "Ankur Srivastava",
          "jobTitle": "Chief Executive Officer & Chief Employee Officer",
          "description": "Founder Entrepreneur on a mission to improve Patient Care by Revolutionizing Healthcare Education through Immersive Simulation and AI technology.",
          "url": "https://onesimulation.co.in/about-us",
          "sameAs": [
            "https://www.linkedin.com/in/ankursrivastavaai/",
            "https://onelearninghealthcare.com/"
          ],
          "worksFor": [
            {
              "@type": "MedicalOrganization",
              "name": "One Simulation",
              "url": "https://onesimulation.co.in"
            },
            {
              "@type": "MedicalOrganization",
              "name": "One Learning Healthcare",
              "url": "https://onelearninghealthcare.com/"
            }
          ]
        },
        {
          "@type": "Person",
          "name": "Khushboo Srivastava",
          "jobTitle": "Co-Founder & Chief Managing Director",
          "description": "Co-Founder of One Simulation and Founder of One Learning. Passionate entrepreneur and ultrasound technology specialist dedicated to continuous healthcare education.",
          "url": "https://onesimulation.co.in/about-us",
          "sameAs": [
            "https://www.linkedin.com/in/khushboo-srivastava-59753314/",
            "https://onelearninghealthcare.com/"
          ],
          "worksFor": [
            {
              "@type": "MedicalOrganization",
              "name": "One Simulation",
              "url": "https://onesimulation.co.in"
            },
            {
              "@type": "MedicalOrganization",
              "name": "One Learning Healthcare",
              "url": "https://onelearninghealthcare.com/"
            }
          ]
        }
      ],
      "knowsAbout": [
        "Medical Simulation",
        "Clinical Education",
        "Medical Student Training",
        "Doctor Surgical Residency",
        "Emergency Medicine Simulators",
        "Hardware and Software Simulation"
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" }
    ],
    faqs: [
      {
        question: "What sectors does One Simulation specialize in?",
        answer: "One Simulation develops cutting-edge simulators for clinical hospitals and medical universities to train doctors and medical students."
      },
      {
        question: "Does One Simulation develop both simulator hardware and software?",
        answer: "Yes, we provide end-to-end in-house engineering, designing advanced software interfaces and integrated physical simulation hardware together for high-fidelity training."
      },
      {
        question: "Can simulators be customized for specific university curricula?",
        answer: "Absolutely. We build flexible software simulation modules that can be tailored to match the specific training guidelines of hospitals and medical universities."
      }
    ]
  },
  '/insights/publication': {
    title: "Medical Research & Publications | One Simulation",
    description: "Explore the latest research, publications, and insights on medical simulation, ultrasound training, and clinical technology by One Simulation.",
    keywords: ["medical publications", "simulation research", "clinical training insights", "ultrasound simulation", "One Simulation research"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Publication", item: "https://onesimulation.co.in/insights/publication" }
    ]
  },
  '/insights/press-release': {
    title: "Press Releases & Official Newsroom | ONE Simulation",
    description: "Official press releases, clinical deployment news, strategic global partnerships, and corporate announcements from ONE Simulation — advancing hands-on medical simulation technology.",
    keywords: [
      "ONE Simulation press release",
      "medical simulation news",
      "healthcare simulation technology newsroom",
      "Liverpool fetal therapy skill lab",
      "interventional radiology simulation news",
      "clinical simulation global expansion",
      "ONE Simulation Cardiff headquarters",
      "SonoSummit 2026 medical simulation",
      "ultrasound training announcements",
      "medical simulator deployment",
      "Ankur Srivastava ONE Simulation",
      "Khushboo Srivastava ONE Simulation",
      "Dr Asma Khalil Fetal Medicine",
      "healthcare education press",
      "medical university simulation training"
    ],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Insights", item: "https://onesimulation.co.in/insights/press-release" },
      { name: "Press Releases", item: "https://onesimulation.co.in/insights/press-release" }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "ONE Simulation Press Releases & Official Newsroom",
      "url": "https://onesimulation.co.in/insights/press-release",
      "description": "Official press releases, clinical deployment announcements, and global partnership news from ONE Simulation.",
      "publisher": {
        "@type": "Organization",
        "name": "ONE Simulation",
        "url": "https://onesimulation.co.in",
        "logo": "https://onesimulation.co.in/favicon.jpg"
      },
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "url": "https://onesimulation.co.in/insights/press-release/liverpool",
            "name": "ONE Simulation Deploys First UK Fetal Therapy Skills Lab at Liverpool Women’s Hospital"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "url": "https://onesimulation.co.in/insights/press-release/global-expansion",
            "name": "ONE Simulation Establishes New UK Regional Headquarters in Cardiff, Wales"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "url": "https://onesimulation.co.in/insights/press-release/sonosummit-2026",
            "name": "ONE Simulation Showcases Advanced Interventional Radiology & Ultrasound Solutions at SonoSummit 2026"
          }
        ]
      }
    }
  },
  '/insights/press-release/liverpool': {
    title: "ONE Simulation Deployment at Liverpool Women's Hospital | Press Release",
    description: "ONE Simulation successfully installed and deployed the first UK Fetal Therapy Skills Lab at Liverpool Women's Hospital.",
    keywords: ["Liverpool Women's Hospital", "Fetal Therapy Skill Lab", "ONE Simulation UK", "Medical Simulator", "Clinical Training", "Prof Asma Khalil", "Fetal Medicine Deployment"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Press Releases", item: "https://onesimulation.co.in/insights/press-release" },
      { name: "Liverpool Deployment", item: "https://onesimulation.co.in/insights/press-release/liverpool" }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": "ONE Simulation Deploys First UK Fetal Therapy Skills Lab at Liverpool Women’s Hospital",
      "image": "https://onesimulation.co.in/Images/Press.png",
      "datePublished": "2026-08-01",
      "publisher": {
        "@type": "Organization",
        "name": "ONE Simulation",
        "url": "https://onesimulation.co.in"
      }
    }
  },
  '/insights/press-release/global-expansion': {
    title: "ONE Simulation UK Regional Headquarters in Cardiff | Press Release",
    description: "ONE Simulation establishes new UK regional headquarters in Cardiff, Wales to support NHS partnerships, clinical training, and technical operations.",
    keywords: ["ONE Simulation Cardiff Headquarters", "UK Regional Hub", "NHS Clinical Training", "Medical Simulation UK", "Fetal Therapy Expansion"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Press Releases", item: "https://onesimulation.co.in/insights/press-release" },
      { name: "Cardiff HQ Expansion", item: "https://onesimulation.co.in/insights/press-release/global-expansion" }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": "ONE Simulation Establishes New UK Regional Headquarters in Cardiff, Wales",
      "image": "https://onesimulation.co.in/Images/Press.png",
      "datePublished": "2026-07-15",
      "publisher": {
        "@type": "Organization",
        "name": "ONE Simulation",
        "url": "https://onesimulation.co.in"
      }
    }
  },
  '/insights/press-release/sonosummit-2026': {
    title: "ONE Simulation Showcases Interventional Radiology Solutions at SonoSummit 2026 | Press Release",
    description: "ONE Simulation presented its Fusion Sim platform alongside state-of-the-art fetal therapy and ultrasound-guided interventional radiology simulation modules at SonoSummit 2026.",
    keywords: ["SonoSummit 2026", "Interventional Radiology Simulation", "Fusion Sim", "Ultrasound Guided Biopsy", "ONE Simulation Chennai"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Press Releases", item: "https://onesimulation.co.in/insights/press-release" },
      { name: "SonoSummit 2026", item: "https://onesimulation.co.in/insights/press-release/sonosummit-2026" }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": "ONE Simulation Showcases Advanced Interventional Radiology & Ultrasound Solutions at SonoSummit 2026",
      "image": "https://onesimulation.co.in/Images/Press.png",
      "datePublished": "2026-08-05",
      "publisher": {
        "@type": "Organization",
        "name": "ONE Simulation",
        "url": "https://onesimulation.co.in"
      }
    }
  },
  '/about-us': {
    title: "About Us | Advanced Medical Simulators | One Simulation",
    description: "Pioneering high-fidelity simulators for hospitals and medical universities to train doctors and medical students using inhouse engineering and advanced hardware-software integration.",
    keywords: ["about One Simulation", "medical simulator engineers", "healthcare hardware integration", "clinical skills development", "India simulator manufacturing", "Ankur Srivastava", "Ankur Srivastava One Simulation", "Ankur Srivastava One Learning", "One Simulation CEO", "One Learning COO", "Ankur Srivastava AI healthcare", "Khushboo Srivastava", "Khushboo Srivastava One Simulation", "Khushboo Srivastava One Learning", "One Simulation Co-Founder", "One Learning CMD", "Khushboo Srivastava ultrasound", "Dr. Asma Khalil", "Dr. Asma Khalil Fetal Medicine", "Professor Asma Khalil", "Asma Khalil One Simulation consultant", "Liverpool Women's University Hospital", "St George's Hospital twins pregnancy specialist", "IRIA", "Indian Radiological And Imaging Association", "One Simulation IRIA exhibition", "SFM", "Society of Fetal Medicine", "One Simulation SFM conference", "SFM fetal medicine India", "AICOG", "All India Congress of Obstetrics & Gynaecology", "One Simulation AICOG exhibition", "AICOG OBGYN simulator India", "RCOG London", "Royal College of Obstetricians and Gynaecologists", "One Simulation RCOG exhibition", "RCOG Dr. Asma Khalil vice president", "Medical simulation jobs", "simulation healthcare jobs", "simulation healthcare careers", "simulation healthcare courses", "simulation healthcare education", "simulation healthcare conferences", "Medical simulation centre", "Medical simulation companies", "Medical simulation lab", "Medical simulation lab in India", "Medical simulation centres in India", "Medical simulation manufacturers in India", "Indian Medical simulation", "Medical simulation companies in India"],
    schema: {
      "@context": "https://schema.org",
      "@type": "Corporation",
      "name": "One Simulation",
      "url": "https://onesimulation.co.in/about-us",
      "logo": "https://onesimulation.co.in/favicon.jpg",
      "description": "One Simulation develops cutting-edge medical and healthcare simulators for hospitals and medical universities, designed to train doctors and medical students through advanced hardware and software simulation technologies.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "NX One, Plot No. 17, Tech Zone IV",
        "addressLocality": "Greater Noida West",
        "postalCode": "201306",
        "addressCountry": "IN"
      },
      "areaServed": [
        "India",
        "United Kingdom",
        "United States",
        "Germany",
        "Japan",
        "European Union",
        "China",
        "Russia",
        "France",
        "Canada",
        "Australia",
        "Brazil",
        "South Korea"
      ],
      "sameAs": [
        "https://www.facebook.com/profile.php?id=61563234561437",
        "https://www.instagram.com/one_simulation/",
        "https://x.com/O_Simulation",
        "https://www.linkedin.com/company/one-simulation/"
      ],
      "founder": [
        {
          "@type": "Person",
          "name": "Ankur Srivastava",
          "jobTitle": "Chief Executive Officer & Chief Employee Officer",
          "description": "Founder Entrepreneur on a mission to improve Patient Care by Revolutionizing Healthcare Education through Immersive Simulation and AI technology.",
          "url": "https://onesimulation.co.in/about-us",
          "sameAs": [
            "https://www.linkedin.com/in/ankursrivastavaai/",
            "https://onelearninghealthcare.com/"
          ],
          "worksFor": [
            {
              "@type": "MedicalOrganization",
              "name": "One Simulation",
              "url": "https://onesimulation.co.in"
            },
            {
              "@type": "MedicalOrganization",
              "name": "One Learning Healthcare",
              "url": "https://onelearninghealthcare.com/"
            }
          ]
        },
        {
          "@type": "Person",
          "name": "Khushboo Srivastava",
          "jobTitle": "Co-Founder & Chief Managing Director",
          "description": "Co-Founder of One Simulation and Founder of One Learning. Passionate entrepreneur and ultrasound technology specialist dedicated to continuous healthcare education.",
          "url": "https://onesimulation.co.in/about-us",
          "sameAs": [
            "https://www.linkedin.com/in/khushboo-srivastava-59753314/",
            "https://onelearninghealthcare.com/"
          ],
          "worksFor": [
            {
              "@type": "MedicalOrganization",
              "name": "One Simulation",
              "url": "https://onesimulation.co.in"
            },
            {
              "@type": "MedicalOrganization",
              "name": "One Learning Healthcare",
              "url": "https://onelearninghealthcare.com/"
            }
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "About Us", item: "https://onesimulation.co.in/about-us" }
    ],
    faqs: [
      {
        question: "Where is One Simulation based?",
        answer: "One Simulation is based in India, designing and engineering state-of-the-art simulator technologies locally for global medical training centers."
      },
      {
        question: "What is the core mission of One Simulation?",
        answer: "Our mission is to transform clinical and emergency learning into highly realistic, safe, and repeatable lifesaving practices through advanced simulation technology."
      }
    ]
  },
  '/portfolio/mri-simulator': {
    title: "MYRAsim™ MRI Simulator | One Simulation",
    description: "Experience MYRAsim™ — advanced MRI simulation for radiology residents, technicians, and training institutes, without requiring a live MRI scanner.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "MYRAsim™ MRI Simulator",
      "description": "Clinical-grade MRI simulation environment for training slice planning, sequence optimization, and protocol setup.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "MRI Simulation",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/mri-simulator",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MRI Simulator", item: "https://onesimulation.co.in/portfolio/mri-simulator" }
    ],
    faqs: [
      {
        question: "What is MYRAsim™?",
        answer: "MYRAsim™ is an advanced MRI simulator that provides a vendor-neutral console experience with full slice planning and protocol setup for trainees."
      },
      {
        question: "Does MYRAsim require an actual MRI magnet?",
        answer: "No, MYRAsim operates completely without a live MRI magnet, making it safe and highly cost-effective for large cohorts of trainees to practice simultaneously."
      }
    ]
  },
  '/portfolio/ct-simulation': {
    title: "SIMTOM Radiation-Free CT Simulator | One Simulation",
    description: "AI-powered interventional CT simulator for medical colleges and hospitals. Replicates true human tissue response for safe, complex training.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "SIMTOM Radiation-Free CT Simulator",
      "description": "AI-powered, radiation-free CT simulation platform for hospitals and medical colleges.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Interventional CT Simulation",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/ct-simulation",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": {
        "@type": "Person",
        "name": "Dr. Ashok Khurana",
        "jobTitle": "Radiologist & Medical Imaging Specialist",
        "sameAs": [
          "https://www.facebook.com/profile.php?id=61578906555228",
          "https://www.instagram.com/ashokkhurana1957?igsh=MW1mc3llajl4cXZmcQ%3D%3D"
        ]
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "CT Simulator", item: "https://onesimulation.co.in/portfolio/ct-simulation" }
    ],
    faqs: [
      {
        question: "What makes SIMTOM CT Simulator unique?",
        answer: "SIMTOM is an AI-powered, completely radiation-free interventional CT simulator. It allows medical students to practice slice planning, acquisition, and interventional punctures safely without any harmful radiation exposure."
      },
      {
        question: "Is the tissue response realistic?",
        answer: "Yes, the system uses physical mannequins with high-fidelity, ultra-realistic tissue-response materials to simulate authentic physical needle insertions and tactile resistance."
      },
      {
        question: "Can it be used for radiology university training?",
        answer: "Absolutely. It simulates full scan console operations, making it an ideal core tool for radiology departments, clinical universities, and medical residency programs."
      },
      {
        question: "Which institutions have adopted the SIMTOM CT Simulator for clinical training?",
        answer: "The SIMTOM CT Simulator is trusted by prestigious academic institutions, including Centurion University of Technology and Management (CUTM), to train the next generation of technologists and radiologists in a 100% radiation-free environment."
      }
    ]
  },
  '/portfolio/bulls-eye': {
    title: "BullsEye USG Needle Guidance Simulator | One Simulation",
    description: "Advanced needle guidance simulator for gynae and USG navigation training. Empowers medical learners to master needle access with precision.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "BullsEye USG Needle Guidance Simulator",
      "description": "Advanced needle guidance simulator for gynae and USG navigation training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Ultrasound Guided needle access navigation",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/bulls-eye",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": {
        "@type": "Person",
        "name": "Dr. Ashok Khurana",
        "jobTitle": "Radiologist & Medical Imaging Specialist",
        "sameAs": [
          "https://www.facebook.com/profile.php?id=61578906555228",
          "https://www.instagram.com/ashokkhurana1957?igsh=MW1mc3llajl4cXZmcQ%3D%3D"
        ]
      },
      "subjectOf": {
        "@type": "VideoObject",
        "name": "BullsEye USG Needle Guidance Simulator Demonstration by Dr. Ashok Khurana",
        "description": "Expert diagnostic radiologist Dr. Ashok Khurana reviews and demonstrates scanning needle access navigation using the BullsEye ultrasound simulator.",
        "thumbnailUrl": "https://img.youtube.com/vi/OVEhlvP7Z_E/0.jpg",
        "uploadDate": "2026-05-01",
        "contentUrl": "https://youtu.be/OVEhlvP7Z_E?si=pmcUoGHPfogQO9nf",
        "embedUrl": "https://www.youtube.com/embed/OVEhlvP7Z_E"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "BullsEye", item: "https://onesimulation.co.in/portfolio/bulls-eye" }
    ],
    faqs: [
      {
        question: "How does the BullsEye USG needle guidance system work?",
        answer: "BullsEye combines standard clinical ultrasound compatibility with real-time target feedback, helping learners guide needles to precise vascular or gynecological targets."
      },
      {
        question: "What clinical specialties benefit from BullsEye?",
        answer: "It is widely utilized in obstetrics/gynecology, interventional radiology, emergency medicine, and anesthesiology labs to master precise needle access."
      },
      {
        question: "Does it require special needles?",
        answer: "No, BullsEye is compatible with standard clinical needles and ultrasound probes, keeping consumable costs low for universities."
      }
    ]
  },
  '/portfolio/msk-intervention': {
    title: "MSK Inject Upper Limb Ultrasound Trainer | One Simulation",
    description: "Next-gen musculoskeletal ultrasound injection simulator. Elevates shoulder, elbow, and wrist landmark needle training competency for clinicians.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "MSK Inject Upper Limb Ultrasound Trainer",
      "description": "Musculoskeletal ultrasound injection trainer for shoulder, elbow, and wrist landmark needle insertions.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Injection Trainer",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-intervention",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Upper Limb", item: "https://onesimulation.co.in/portfolio/msk-intervention" }
    ],
    faqs: [
      {
        question: "Which upper limb anatomical joints are simulated?",
        answer: "The MSK Inject Upper Limb simulator replicates realistic clinical landmarks for shoulder, elbow, and wrist needle injections."
      },
      {
        question: "Does the simulator support actual fluid injections?",
        answer: "Yes, it allows clinicians to practice precise fluid needle delivery at designated joint spaces under active ultrasound scanning feedback."
      }
    ]
  },
  '/portfolio/msk-glenohumeral-ac-joint': {
    title: "Glenohumeral & AC Joint Ultrasound Simulator | One Simulation",
    description: "Master shoulder joint interventions with precision. Develop confidence in ultrasound-guided Glenohumeral and AC Joint procedures through realistic simulation.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Glenohumeral & AC Joint Ultrasound Simulator",
      "description": "High-fidelity ultrasound-guided simulator for Glenohumeral and AC Joint interventions.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-glenohumeral-ac-joint",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Glenohumeral & AC Joint", item: "https://onesimulation.co.in/portfolio/msk-glenohumeral-ac-joint" }
    ],
    faqs: [
      {
        question: "What procedures does the simulator train?",
        answer: "It trains clinicians in ultrasound-guided Glenohumeral and AC Joint procedures, allowing for accurate needle placement and joint targeting."
      },
      {
        question: "Does it simulate realistic tactile feedback?",
        answer: "Yes, it provides realistic simulation closing the gap and allowing clinicians to build tactile memory and procedural confidence."
      }
    ]
  },
  '/portfolio/msk-wrist-ganglion-cyst': {
    title: "Wrist Ganglion Cyst Simulator | One Simulation",
    description: "A realistic ultrasound-guided MSK simulator for accurate wrist ganglion cyst aspiration and injection training. Develop confidence with hands-on practice.",
    ogDesc: "A realistic ultrasound-guided MSK simulator for accurate wrist ganglion cyst aspiration and injection training.",
    keywords: ["Wrist ganglion cyst simulator", "ultrasound guided aspiration", "MSK intervention simulator", "wrist ultrasound training", "ganglion cyst injection trainer", "musculoskeletal ultrasound simulation"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Wrist Ganglion Cyst Simulator",
      "description": "High-fidelity ultrasound-guided simulator for wrist ganglion cyst interventions.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-wrist-ganglion-cyst",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Wrist Ganglion Cyst", item: "https://onesimulation.co.in/portfolio/msk-wrist-ganglion-cyst" }
    ],
    faqs: [
      {
        question: "What procedures does the simulator train?",
        answer: "It trains clinicians in ultrasound-guided ganglion cyst aspiration and injection procedures, allowing for accurate needle placement."
      },
      {
        question: "Does it simulate realistic tactile feedback?",
        answer: "Yes, it provides realistic simulation enabling clinicians to build tactile memory and procedural confidence."
      }
    ]
  },
  '/portfolio/msk-nerve-route-facet': {
    title: "Nerve Root & Facet Joint Ultrasound Simulator | One Simulation",
    description: "Master ultrasound-guided nerve root blocks & facet joint injections with high-fidelity spinal intervention simulation. Learn precise target localization and needle guidance.",
    keywords: [
      "Nerve root block simulator",
      "Facet joint injection simulator",
      "Spinal injection ultrasound trainer",
      "Spine intervention simulation",
      "Ultrasound guided nerve block phantom",
      "Facet joint intervention training",
      "Spinal anesthesia simulator",
      "Musculoskeletal spine ultrasound",
      "MSK intervention simulator",
      "Pain management injection trainer",
      "One Simulation"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Nerve Root & Facet Joint Ultrasound Simulator",
      "description": "High-fidelity ultrasound-guided simulator for cervical and lumbar nerve root blocks and facet joint injections.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal & Spine Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-nerve-route-facet",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Nerve Root & Facet Joint", item: "https://onesimulation.co.in/portfolio/msk-nerve-route-facet" }
    ],
    faqs: [
      {
        question: "What spinal interventions can be practiced on the simulator?",
        answer: "The Nerve Root & Facet Joint Simulator enables practitioners to practice ultrasound-guided nerve root blocks and intra-articular facet joint injections for both cervical and lumbar spine levels."
      },
      {
        question: "How does ultrasound guidance improve spine intervention training?",
        answer: "Real-time ultrasound guidance allows trainees to identify vertebral landmarks, visualize needle trajectories in real-time, and avoid critical neurovascular structures without exposure to ionizing radiation."
      },
      {
        question: "Is the simulator suitable for pain management fellowships and residency programs?",
        answer: "Yes, it is designed for pain management specialists, anesthesiologists, radiologists, and MSK practitioners to build muscle memory and procedural confidence through repeatable, risk-free training."
      }
    ]
  },
  '/portfolio/fetal-intervention': {
    title: "Fetal Intervention Clinical Training Series | One Simulation",
    description: "Experience the pinnacle of prenatal procedure simulation. Explore 12 specialized procedure models built for high-fidelity fetal intervention clinical training.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Fetal Intervention Clinical Training Series",
      "description": "Comprehensive range of 12 specialized prenatal procedure models built for high-fidelity clinical training under ultrasound guidance.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Fetal Intervention Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-intervention",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Fetal Intervention Series", item: "https://onesimulation.co.in/portfolio/fetal-intervention" }
    ]
  },
  '/portfolio/fetal-amnio': {
    title: "Amniocentesis Procedure Simulator | One Simulation",
    description: "Ultrasound-guided amniocentesis simulator for MFM and OB-GYN training. Build confidence in needle insertion with realistic tissue models.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Amniocentesis Simulator",
      "description": "Ultrasound-guided amniocentesis simulator for Maternal-Fetal Medicine (MFM) and OB-GYN clinical residency training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-amnio",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Amniocentesis", item: "https://onesimulation.co.in/portfolio/fetal-amnio" }
    ],
    faqs: [
      {
        question: "What does the Amniocentesis Simulator train?",
        answer: "It allows Maternal-Fetal Medicine (MFM) fellows and OB-GYN residents to practice ultrasound-guided needle insertion, pocket mapping, and fluid extraction under realistic clinical scanning constraints."
      },
      {
        question: "Does it feature realistic ultrasound imaging?",
        answer: "Yes, the acoustic properties of the simulator phantom are calibrated to render realistic fetal outlines and amniotic fluid pockets under standard ultrasound probes."
      }
    ]
  },
  '/portfolio/fetal-cvs': {
    title: "Chorionic Villus Sampling Simulator | One Simulation",
    description: "High-fidelity Fetocraft CVS simulator for fetal medicine training. Master ultrasound-guided needle extraction in realistic clinical scenarios.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft CVS Simulator",
      "description": "High-fidelity Fetocraft Chorionic Villus Sampling (CVS) simulator for fetal medicine training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-cvs",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "CVS Simulator", item: "https://onesimulation.co.in/portfolio/fetal-cvs" }
    ],
    faqs: [
      {
        question: "What procedures can be practiced on the Fetocraft CVS simulator?",
        answer: "Trainees can master both transabdominal and transcervical Chorionic Villus Sampling (CVS) needle maneuvers under active ultrasound visualization."
      },
      {
        question: "Is the chorionic tissue realistic?",
        answer: "Yes, the phantom contains high-fidelity simulated placental target tissue that replicates realistic tactile resistance when needle extraction is performed."
      }
    ]
  },
  '/product-list': {
    title: "Clinical, Defense & Veterinary Simulator Catalog | One Simulation",
    description: "Explore our catalog of advanced simulators for clinical ultrasound, interventional radiology, defense/military primary healthcare, emergency medicine, and veterinary schools.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" }
    ],
    faqs: [
      {
        question: "What types of simulators are available in the catalog?",
        answer: "Our catalog features interventional ultrasound guidance simulators, radiation-free CT scan console simulators, multi-layered suture practice pads, and specialized prenatal maternal-fetal care modules."
      },
      {
        question: "Are brochures available for download?",
        answer: "Yes, detailed brochures and specifications for all listed medical, defense, and veterinary models can be accessed from our download section."
      }
    ]
  },
  '/portfolio/suture-pad': {
    title: "SuturePad Wound Closure Skills Trainer | One Simulation",
    description: "Clinical suture pad skills trainer for medical students and nursing residents. Master surgical wound closure with high-durability biomaterial.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Suture Pad", item: "https://onesimulation.co.in/portfolio/suture-pad" }
    ],
    faqs: [
      {
        question: "What materials are used in the SuturePad?",
        answer: "The SuturePad is engineered from highly durable, multi-layered clinical-grade surgical biomaterial that closely mimics human skin, fat, and muscle layers."
      },
      {
        question: "Can it be reused multiple times?",
        answer: "Yes, the advanced biomaterial formula is designed to withstand dozens of clinical incisions and suturing practice loops without tearing."
      },
      {
        question: "What clinical skills can be trained on it?",
        answer: "It is perfect for nursing, residency, and emergency medicine trainees to master simple interrupted, continuous, subcuticular, and deep surgical knot closure techniques."
      }
    ]
  },
  '/career': {
    title: "Careers in Hardware & Software Simulation | One Simulation",
    description: "Join our expert team building next-gen simulators for clinical, emergency, military defense, and veterinary education. Explore open roles in engineering, AI, and robotics.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Careers", item: "https://onesimulation.co.in/career" }
    ]
  },
  '/download-brochure': {
    title: "Download Simulator Specifications | One Simulation",
    description: "Access and download detailed brochures, technical specifications, and modules for clinical, defense casualty, emergency, and veterinary simulators.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Download Brochure", item: "https://onesimulation.co.in/download-brochure" }
    ]
  },
  '/book-a-demo': {
    title: "Book a Simulator Demo | One Simulation",
    description: "Schedule a live demo of our cutting-edge clinical, emergency, defense, or veterinary simulators. Custom solutions for universities, militaries, and training centers.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Book a Demo", item: "https://onesimulation.co.in/book-a-demo" }
    ]
  },
  '/contact': {
    title: "Contact Simulator Experts | One Simulation",
    description: "Get in touch with our engineering team for custom clinical, military primary healthcare, emergency medicine, and veterinary simulators.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Contact", item: "https://onesimulation.co.in/contact" }
    ]
  },
  '/life': {
    title: "Life at One Simulation & Robotics Culture | One Simulation",
    description: "Step inside our simulator innovation center. Discover how our engineering, AI, and robotics teams build premium hardware and software training tools.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Life", item: "https://onesimulation.co.in/life" }
    ]
  },
  '/privacy': {
    title: "Privacy Policy | One Simulation",
    description: "Read our privacy policy regarding how we protect user information, cookie usage, data security, and training analytics data on our platform.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Privacy Policy", item: "https://onesimulation.co.in/privacy" }
    ]
  },
  '/portfolio/fetal-iut': {
    title: "Intrauterine Transfusion Simulator | One Simulation",
    description: "Fetocraft intrauterine transfusion (IUT) trainer for MFM doctors. Blends clinical realism with ultrasound compatibility for superior learning.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Intrauterine Transfusion Simulator",
      "description": "High-fidelity ultrasound-guided intrauterine transfusion (IUT) simulator for Maternal-Fetal Medicine (MFM) fellows.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-iut",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Fetal IUT", item: "https://onesimulation.co.in/portfolio/fetal-iut" }
    ]
  },
  '/portfolio/fetal-ttts': {
    title: "TTTS Laser Ablation Simulator | One Simulation",
    description: "High-fidelity Twin-to-Twin Transfusion Syndrome simulator. Master fetoscopic laser occlusion of placental anastomoses with clinical realism.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Twin-to-Twin Transfusion Syndrome (TTTS) Simulator",
      "description": "High-fidelity prenatal simulator for fetoscopic laser ablation of placental anastomoses.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-ttts",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "TTTS Laser Ablation", item: "https://onesimulation.co.in/portfolio/fetal-ttts" }
    ]
  },
  '/portfolio/meera-simulator': {
    title: "Meera Multi-Specialty Ultrasound Simulation Platform | One Simulation",
    description: "Comprehensive multi-specialty ultrasound simulation trainer with real-time target feedback. Ideal for clinical skills labs and colleges.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "MEERA Robotic Surgical Simulation Trainer",
      "description": "Advanced robotic laparoscopy and minimally invasive surgical console simulator.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Robotic Surgical Simulator",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/meera-simulator",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": {
        "@type": "Person",
        "name": "Dr. Ashok Khurana",
        "jobTitle": "Radiologist & Medical Imaging Specialist",
        "sameAs": [
          "https://www.facebook.com/profile.php?id=61578906555228",
          "https://www.instagram.com/ashokkhurana1957?igsh=MW1mc3llajl4cXZmcQ%3D%3D"
        ]
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Meera Simulator", item: "https://onesimulation.co.in/portfolio/meera-simulator" }
    ]
  },
  '/portfolio/fetal-reduction': {
    title: "Ultrasound Guided Fetal Reduction Simulator | One Simulation",
    description: "High-fidelity ultrasound fetal reduction needle guidance trainer for Maternal-Fetal Medicine (MFM) and OB-GYN skills development.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Fetal Reduction Simulator",
      "description": "Advanced ultrasound-guided multi-fetal pregnancy reduction procedure simulator.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-reduction",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Fetal Reduction", item: "https://onesimulation.co.in/portfolio/fetal-reduction" }
    ]
  },
  '/portfolio/fetal-rfa': {
    title: "Radiofrequency Ablation (RFA) Fetal Therapy Simulator | One Simulation",
    description: "Advanced radiofrequency ablation (RFA) needle navigation simulator for complex fetal medicine procedure training.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Fetal Radiofrequency Ablation Simulator",
      "description": "High-fidelity clinical Radiofrequency Ablation (RFA) simulator designed for prenatal interventional training.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-rfa",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Fetal RFA", item: "https://onesimulation.co.in/portfolio/fetal-rfa" }
    ]
  },
  '/portfolio/fetal-seldinger': {
    title: "Fetal Seldinger Technique Needle Training Phantom | One Simulation",
    description: "Master fetal catheterization and Seldinger guidewire insertion techniques using our ultra-realistic tissue trainer.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Seldinger Technique Access Simulator",
      "description": "Clinical vascular access and guidewire insertion simulator utilizing the Seldinger technique.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Clinical Procedure Trainer",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-seldinger",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Fetal Seldinger", item: "https://onesimulation.co.in/portfolio/fetal-seldinger" }
    ]
  },
  '/portfolio/fetal-shunt': {
    title: "Fetal Vesicoamniotic & Pleuroamniotic Shunting Simulator | One Simulation",
    description: "Advanced shunter needle insertion trainer for Maternal-Fetal Medicine (MFM). Practice precise shunt deployment under ultrasound.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Fetal Shunt Placement Simulator",
      "description": "Clinical needle placement simulator for guided vesicoamniotic and thoracoamniotic shunt procedures.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-shunt",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Fetal Shunt", item: "https://onesimulation.co.in/portfolio/fetal-shunt" }
    ]
  },
  '/portfolio/fetal-bipolar-cord': {
    title: "Bipolar Cord Coagulation Procedure Simulator | One Simulation",
    description: "High-fidelity bipolar cord coagulation simulation phantom for maternal fetal medicine surgery training.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Bipolar Cord Coagulation Simulator",
      "description": "Laparoscopic and ultrasound-guided bipolar cord coagulation procedure trainer.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-bipolar-cord",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bipolar Cord Coagulation", item: "https://onesimulation.co.in/portfolio/fetal-bipolar-cord" }
    ]
  },
  '/portfolio/xray-simulator': {
    title: "XAVA AI-Powered X-Ray Simulator | One Simulation",
    description: "Learn X-Ray Positioning like never before with XAVA, an AI-powered X-ray simulation platform developed to transform radiology education through immersive, hands-on learning.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "XAVA X-Ray Simulator",
      "description": "AI-powered X-ray simulation platform for radiography training.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Radiography Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/xray-simulator",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "X-Ray Simulator", item: "https://onesimulation.co.in/portfolio/xray-simulator" }
    ]
  },
  '/portfolio/fetal-meningomylocele': {
    title: "Meningomyelocele (Spina Bifida) Simulator | One Simulation",
    description: "Highly realistic meningomyelocele simulator for prenatal diagnosis and fetal intervention training. Practice ultrasound-based assessment and decision-making.",
    keywords: ["meningomyelocele simulator", "spina bifida fetal training", "neural tube defect simulator", "fetal ultrasound training", "fetal anatomy simulator", "Fetocraft simulator", "fetal intervention training"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Fetocraft Meningomyelocele Simulator",
      "description": "High-fidelity Meningomyelocele and Spina Bifida simulator for fetal medicine and ultrasound training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Fetal Therapy Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/fetal-meningomylocele",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Meningomyelocele Simulator", item: "https://onesimulation.co.in/portfolio/fetal-meningomylocele" }
    ],
    faqs: [
      {
        question: "What conditions can be simulated with this model?",
        answer: "The simulator accurately represents meningomyelocele lesions, spinal cord exposure, and associated fetal abnormalities."
      },
      {
        question: "Does it support varying levels of difficulty?",
        answer: "Yes, it provides customizable clinical scenarios including mild, moderate, and severe meningomyelocele cases."
      }
    ]
  },
  '/insights/press-release': {
    title: "Corporate Press Releases & Innovations | One Simulation",
    description: "Read official press releases, product launch updates, and medical simulation training technology breakthroughs from One Simulation.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Insights", item: "https://onesimulation.co.in/" },
      { name: "Press Releases", item: "https://onesimulation.co.in/insights/press-release" }
    ]
  },
  '/insights/partner-with-us': {
    title: "Partner with Us | Medical Simulation Collaboration | One Simulation",
    description: "Collaborate with One Simulation. We partner with medical colleges, university skills labs, and healthcare distributors globally to enhance clinical education.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Insights", item: "https://onesimulation.co.in/" },
      { name: "Partner With Us", item: "https://onesimulation.co.in/insights/partner-with-us" }
    ]
  },
  '/portfolio/derma-sim': {
    title: "Derma SIM Dermatology Simulator | One Simulation",
    description: "Advanced dermatology and skin injection simulation training module coming soon from One Simulation.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Derma SIM", item: "https://onesimulation.co.in/portfolio/derma-sim" }
    ]
  },
  '/portfolio/tricho-sim': {
    title: "Tricho SIM Trichology Simulator | One Simulation",
    description: "Advanced trichology and hair follicle simulation training module coming soon from One Simulation.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Tricho SIM", item: "https://onesimulation.co.in/portfolio/tricho-sim" }
    ]
  },
  '/portfolio/obstetrics-series': {
    title: "Gynae Intervention Lab | One Simulation",
    description: "Advanced gynecological simulation and clinical procedure training setups designed for core gynecological diagnostic and therapeutic procedures.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "One Simulation Gynae Intervention Lab",
      "description": "Advanced gynecological simulation and clinical procedure training simulator.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Gynae Skills Lab",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/obstetrics-series",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Intervention Lab", item: "https://onesimulation.co.in/portfolio/obstetrics-series" }
    ]
  },
  '/portfolio/turnkey-radiology': {
    title: "Radiology Skill Lab Setup | One Simulation",
    description: "Complete design, custom simulator supply, and curriculum integration for Radiology simulation centers.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Radiology Skill Lab Setup", item: "https://onesimulation.co.in/portfolio/turnkey-radiology" }
    ]
  },
  '/portfolio/turnkey-womens-health': {
    title: "Women's Health Lab Setup | One Simulation",
    description: "Comprehensive simulation room setup for maternal, obstetric, gynecological, and fetal medicine skills.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Women's Health Lab Setup", item: "https://onesimulation.co.in/portfolio/turnkey-womens-health" }
    ]
  },
  '/portfolio/turnkey-allied-health': {
    title: "Allied Health Imaging Lab | One Simulation",
    description: "All-in-one console lab setup featuring SIMTOM, MYRAsim, X-ray trainers, and scanning stations.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Allied Health Imaging Lab", item: "https://onesimulation.co.in/portfolio/turnkey-allied-health" }
    ]
  },
  '/portfolio/breva': {
    title: "B.R.E.V.A Breast Radiology Education, Visualization & Assessment | One Simulation",
    description: "Master real-time needling, axillary lymph node targeting, and ultrasound-guided breast biopsy procedures repeatedly with the B.R.E.V.A high-fidelity simulator.",
    ogDesc: "Master real-time needling, axillary lymph node targeting, and ultrasound-guided breast biopsy procedures repeatedly with the B.R.E.V.A high-fidelity simulator.",
    keywords: [
      "breast biopsy simulator", "ultrasound breast biopsy training", "B.R.E.V.A simulator", "ultrasound breast biopsy phantom",
      "breast needle targeting trainer", "axillary lymph node biopsy simulator", "breast ultrasound phantom",
      "ultrasound needle guidance training phantom", "breast surgeons biopsy training", "radiology breast biopsy trainer",
      "point of care ultrasound phantom", "ultrasound guided biopsy simulator", "residency ultrasound needle placement",
      "breast intervention training phantom", "Dr. Ashok Khurana", "Dr. Ashok Khurana radiologist", "Dr. Ashok Khurana breast simulator",
      "Dr. Ashok Khurana ultrasound", "Dr. Reema Bhat", "Dr. Reema Bhat breast simulator", "Dr. Reema Bhat ultrasound",
      "Dr. Reema Bhatt", "Dr. Asma Khalil", "Dr. Asma Khalil breast simulator", "Dr. Asma Khalil ultrasound",
      "Dr. Vivek Krishnan", "Dr. Vivek Krishnan ultrasound", "Dr. Vivek Krishnan breast simulator", "Dr. Girish Patel",
      "Dr. Girish Patel ultrasound", "Dr. Girish Patel breast simulator", "IRIA ultrasound simulator", "IRIA breast biopsy training",
      "Indian Radiological And Imaging Association breast", "AICOG breast intervention simulator", "All India Congress of Obstetrics & Gynaecology breast",
      "RCOG breast biopsy simulator", "Royal College of Obstetricians and Gynaecologists breast", "SFM breast simulator",
      "Society of Fetal Medicine breast biopsy"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "B.R.E.V.A Breast Radiology Education, Visualization & Assessment",
      "description": "High-fidelity, ultrasound-compatible training simulator designed for ultrasound-guided breast needle biopsy and axillary lymph node procedures.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Breast Intervention Simulation",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/breva",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      },
      "contributor": [
        {
          "@type": "Person",
          "name": "Dr. Ashok Khurana",
          "jobTitle": "Radiologist & Medical Imaging Specialist",
          "sameAs": [
            "https://www.facebook.com/profile.php?id=61578906555228",
            "https://www.instagram.com/ashokkhurana1957?igsh=MW1mc3llajl4cXZmcQ%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Reema Bhat",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": [
            "https://www.facebook.com/share/1Gr2i3onYZ/",
            "https://www.linkedin.com/in/reema-bhatt-a13600101/",
            "https://www.instagram.com/reema_fetalmed"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Asma Khalil",
          "jobTitle": "Professor of Fetal Medicine & Consultant Obstetrician",
          "url": "https://asmakhalil.co.uk/",
          "sameAs": [
            "https://asmakhalil.co.uk/",
            "https://www.facebook.com/profile.php?id=61565203267136",
            "https://www.instagram.com/profasmakhalil?igsh=MTR6c21zcjRpMWlocA%3D%3D"
          ]
        },
        {
          "@type": "Person",
          "name": "Dr. Vivek Krishnan",
          "jobTitle": "Fetal Therapy & Maternal-Fetal Medicine Specialist",
          "sameAs": "https://www.facebook.com/drvivekkrishnan"
        },
        {
          "@type": "Person",
          "name": "Dr. Girish Patel",
          "jobTitle": "Fetal Therapy & Prenatal Intervention Specialist",
          "sameAs": "https://www.facebook.com/share/1DJHTMkYHb/"
        }
      ]
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "B.R.E.V.A", item: "https://onesimulation.co.in/portfolio/breva" }
    ],
    faqs: [
      {
        question: "What procedures can be trained on the B.R.E.V.A simulator?",
        answer: "B.R.E.V.A allows healthcare professionals to master real-time needling, axillary lymph node targeting, ultrasound-guided breast biopsy, and tumor lesion identification repeatedly in a 100% safe environment."
      },
      {
        question: "Is it compatible with real clinical ultrasound scanners?",
        answer: "Yes, the simulator material is compatible with real diagnostic ultrasound probes, allowing authentic live tissue needling, real-time lesion scanning, and tactile haptic feedback."
      },
      {
        question: "Who is the B.R.E.V.A simulator designed for?",
        answer: "It is specifically engineered for radiologists, sonologists, breast surgeons, OB-GYN specialists, medical colleges, simulation skill labs, and post-graduate medical residents."
      }
    ]
  },
  '/portfolio/breve': {
    canonical: "https://onesimulation.co.in/portfolio/breva",
    title: "B.R.E.V.A Breast Radiology Education, Visualization & Assessment | One Simulation",
    description: "Master real-time needling, axillary lymph node targeting, and ultrasound-guided breast biopsy procedures repeatedly with the B.R.E.V.A high-fidelity simulator.",
    ogDesc: "Master real-time needling, axillary lymph node targeting, and ultrasound-guided breast biopsy procedures repeatedly with the B.R.E.V.A high-fidelity simulator."
  },
  '/brava-order': {
    title: "Order B.R.E.V.A Breast Biopsy Simulator | One Simulation",
    description: "Procure the B.R.E.V.A Breast Radiology Education, Visualization & Assessment. High-fidelity ultrasound-guided training for hospital skill labs.",
    ogDesc: "Procure the B.R.E.V.A Breast Radiology Education, Visualization & Assessment. High-fidelity ultrasound-guided training.",
    keywords: ["B.R.E.V.A order", "breast biopsy simulator purchase", "ultrasound breast phantom buy", "medical needle guidance trainer procurement", "clinical residency skills lab"]
  },
  '/brava-checkout': {
    title: "Secure Checkout | B.R.E.V.A Simulator Order | One Simulation",
    description: "Complete your secure institutional checkout for the B.R.E.V.A Breast Biopsy Assistance Simulator. Direct procurement for medical clinics and radiology departments.",
    ogDesc: "Complete your secure institutional checkout for the B.R.E.V.A Breast Biopsy Assistance Simulator.",
    keywords: ["B.R.E.V.A checkout", "breast simulator purchase", "ultrasound biopsy phantom order", "medical device institutional procurement"]
  },
  '/portfolio/usg-simulator': {
    title: "AsKus - Ultrasound Simulator | One Simulation",
    description: "AsKus is an ultrasound simulation system designed for hands-on medical training in ultrasound anatomy, scanning workflow, and guided clinical procedures.",
    keywords: ["AsKus ultrasound simulator", "ultrasound simulation system", "medical ultrasound training", "clinical ultrasound skills", "probe positioning practice", "needle guidance training", "procedure simulation", "ultrasound anatomy learning"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "AsKus Ultrasound Simulator",
      "description": "Next-generation ultrasound-guided simulation platform designed to help learners practice scanning, probe handling, and procedure-based training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Ultrasound Simulation",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/usg-simulator",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "USG Simulator", item: "https://onesimulation.co.in/portfolio/usg-simulator" }
    ],
    faqs: [
      {
        question: "What is AsKus ultrasound simulation system?",
        answer: "AsKus is a realistic ultrasound-guided simulation platform designed to help learners practice scanning, probe handling, anatomy recognition, and procedure-based training in a safe environment."
      },
      {
        question: "What modules are included in AsKus?",
        answer: "Modules cover ultrasound anatomy learning, probe positioning practice, needle guidance training, procedure simulation, and clinical workflow training."
      }
    ]
  },
  '/portfolio/bulls-eye-gyn': {
    title: "Bulls Eye GYANE Simulator | One Simulation",
    description: "Advanced gynecological ultrasound simulator for clinical training. Master transvaginal and transabdominal scanning precision in a patient-free environment.",
    keywords: ["Gynecological ultrasound simulator", "transvaginal scan trainer", "transabdominal ultrasound training", "pelvic imaging simulator", "Bulls Eye GYANE", "OBGYN residency training", "ultrasound simulator India"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Bulls Eye GYANE Simulator",
      "description": "Advanced gynecological ultrasound simulator for clinical training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/bulls-eye-gyn",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bulls Eye GYANE", item: "https://onesimulation.co.in/portfolio/bulls-eye-gyn" }
    ]
  },
  '/portfolio/bulls-eye-msk': {
    title: "Bulls Eye - MSK Simulator | One Simulation",
    description: "Master musculoskeletal ultrasound interventions with Bulls Eye MSK. Realistic, repeatable simulation for accurate anatomical targeting and diagnostic confidence.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bulls Eye - MSK", item: "https://onesimulation.co.in/portfolio/bulls-eye-msk" }
    ]
  },
  '/portfolio/bulls-eye-breast': {
    title: "Bulls Eye - Breast Simulator | One Simulation",
    description: "Develop confidence in ultrasound-guided breast interventions through realistic simulation. Practice lesion localization, needle guidance, and biopsy techniques.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bulls Eye - Breast", item: "https://onesimulation.co.in/portfolio/bulls-eye-breast" }
    ]
  },
  '/portfolio/biopsy-renal': {
    title: "Ultrasound-Guided Renal Biopsy Simulator | BIOPSIM Task Trainer | One Simulation",
    description: "Develop essential skills in ultrasound-guided renal biopsy with the BIOPSIM Renal Biopsy Simulator. High-fidelity phantom tissue for procedural accuracy, needle placement, and tissue sampling training.",
    ogDesc: "Develop essential skills in ultrasound-guided renal biopsy with the BIOPSIM Renal Biopsy Simulator. High-fidelity phantom tissue for procedural accuracy and needle control training.",
    keywords: [
      "renal biopsy simulator",
      "kidney biopsy trainer",
      "ultrasound guided renal biopsy",
      "renal cortical biopsy phantom",
      "nephrology biopsy training",
      "interventional radiology renal simulator",
      "echogenic kidney phantom",
      "BIOPSIM renal biopsy",
      "One Simulation",
      "ultrasound kidney phantom",
      "medical simulation training India"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "BIOPSIM Renal Biopsy Simulator",
      "description": "High-fidelity, ultrasound-guided renal biopsy task trainer engineered with self-healing echogenic tissue for procedural accuracy, needle placement, and tissue sampling training.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Biopsy Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/biopsy-renal",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Renal Biopsy Simulator", item: "https://onesimulation.co.in/portfolio/biopsy-renal" }
    ],
    faqs: [
      {
        question: "What procedures can be practiced on the BIOPSIM Renal Biopsy Simulator?",
        answer: "Learners can practice ultrasound-guided core needle biopsy (CNB), fine needle aspiration (FNA), lesion localization, ultrasound guided needle placement, targeting deep lesions, and multiple needle approaches."
      },
      {
        question: "Is the renal phantom compatible with clinical ultrasound machines?",
        answer: "Yes, the tissue is engineered with ultrasound-compatible echogenic material that provides clear, authentic imaging feedback on all standard clinical ultrasound probes."
      },
      {
        question: "How durable is the self-healing tissue for repeated punctures?",
        answer: "The self-healing phantom material features repeatable training session design that withstands multiple biopsy procedures without compromising simulator performance."
      },
      {
        question: "Who is this simulator designed for?",
        answer: "It is tailored for residents, fellows, practicing clinicians, nephrologists, radiologists, medical schools, hospitals, and simulation centers."
      }
    ]
  },
  '/portfolio/biopsy-liver': {
    title: "Ultrasound-Guided Liver Biopsy Simulator | BIOPSIM Task Trainer | One Simulation",
    description: "Master ultrasound-guided liver biopsy with the BIOPSIM Liver Biopsy Simulator. High-fidelity training system designed for lesion identification, real-time needle guidance, and safe path planning.",
    ogDesc: "Master ultrasound-guided liver biopsy with the BIOPSIM Liver Biopsy Simulator. High-fidelity training system for lesion identification and needle guidance.",
    keywords: [
      "liver biopsy simulator",
      "hepatic biopsy trainer",
      "ultrasound guided liver biopsy",
      "liver lesion identification trainer",
      "interventional radiology simulator",
      "BIOPSIM liver biopsy",
      "ultrasound liver phantom",
      "One Simulation",
      "medical simulation training India"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "BIOPSIM Liver Biopsy Simulator",
      "description": "High-fidelity ultrasound-guided liver biopsy training system engineered to improve targeting accuracy, needle control, and procedural confidence before clinical practice.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Biopsy Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/biopsy-liver",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Liver Biopsy Simulator", item: "https://onesimulation.co.in/portfolio/biopsy-liver" }
    ],
    faqs: [
      {
        question: "What training objectives can be achieved on the Liver Biopsy Simulator?",
        answer: "Learners practice ultrasound-based lesion identification, real-time needle guidance, hand-eye coordination, safe needle path planning, targeted tissue sampling, and clinical decision making."
      },
      {
        question: "Who is this simulator designed for?",
        answer: "It is designed for medical schools, hospitals, simulation centers, hepatologists, radiologists, residents, and healthcare professionals."
      },
      {
        question: "Is the simulator compatible with standard ultrasound equipment?",
        answer: "Yes, it provides clear visualization for authentic ultrasound-guided practice on standard diagnostic ultrasound machines."
      }
    ]
  },
  '/portfolio/biopsy-thyroid': {
    title: "Ultrasound-Guided Thyroid Biopsy Simulator | BIOPSIM Task Trainer | One Simulation",
    description: "Master ultrasound-guided thyroid nodule biopsy and fine needle aspiration (FNA) with the BIOPSIM Thyroid Biopsy Simulator. High-fidelity medical training model for nodule identification, continuous needle guidance, and procedural accuracy.",
    keywords: [
      "thyroid biopsy simulator",
      "thyroid FNA trainer",
      "ultrasound guided thyroid biopsy",
      "thyroid nodule biopsy phantom",
      "fine needle aspiration simulator",
      "BIOPSIM thyroid biopsy",
      "interventional endocrinology simulator",
      "One Simulation",
      "medical simulation training India"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "BIOPSIM Thyroid Biopsy Simulator",
      "description": "High-fidelity ultrasound-guided thyroid biopsy training system engineered for nodule identification, fine needle aspiration (FNA), continuous needle visualization, and interventional endocrinology skills development.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Biopsy Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/biopsy-thyroid",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Thyroid Biopsy Simulator", item: "https://onesimulation.co.in/portfolio/biopsy-thyroid" }
    ],
    faqs: [
      {
        question: "What procedural milestones can be learned on the Thyroid Biopsy Simulator?",
        answer: "Learners practice identifying thyroid nodules, differentiating lesion locations, performing ultrasound-guided fine needle aspiration (FNA), maintaining continuous needle visualization, improving procedural accuracy, and building clinical confidence."
      },
      {
        question: "What steps are included in the complete training workflow?",
        answer: "The workflow covers Patient Positioning (neck extension and probe ergonomics), Ultrasound Assessment, Nodule Identification, Needle Guidance (in-plane and out-of-plane), and Sample Collection."
      },
      {
        question: "Who can benefit from the Thyroid Biopsy Simulator?",
        answer: "It is designed for endocrinologists, interventional radiologists, surgeons, diagnostic physicians, residents, medical schools, hospitals, and simulation centers."
      }
    ]
  },
  '/portfolio/biopsy-breast': {
    title: "Ultrasound-Guided Breast Biopsy Simulator | BIOPSIM Task Trainer | One Simulation",
    description: "Master ultrasound-guided breast biopsy techniques with the BIOPSIM Breast Biopsy Simulator. High-fidelity phantom tissue for core needle biopsy (CNB), fine needle aspiration (FNA), and lesion localization training.",
    keywords: [
      "breast biopsy simulator",
      "ultrasound guided breast biopsy",
      "breast biopsy task trainer",
      "ultrasound phantom breast model",
      "core needle biopsy simulator",
      "fine needle aspiration FNA training",
      "echogenic tissue breast phantom",
      "radiology residency biopsy simulator",
      "breast lesion localization trainer",
      "BIOPSIM breast biopsy",
      "One Simulation",
      "medical simulation training India",
      "interventional radiology simulation",
      "breast ultrasound phantom"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "BIOPSIM Breast Biopsy Simulator",
      "description": "High-fidelity, ultrasound-guided breast biopsy task trainer engineered with self-healing echogenic phantom tissue for core needle biopsy, FNA, and lesion localization training.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Biopsy Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/biopsy-breast",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Breast Biopsy Simulator", item: "https://onesimulation.co.in/portfolio/biopsy-breast" }
    ],
    faqs: [
      {
        question: "What procedures can be practiced on the BIOPSIM Breast Biopsy Simulator?",
        answer: "Learners can practice ultrasound-guided core needle biopsy (CNB), fine needle aspiration (FNA), lesion localization, deep lesion targeting, and in-plane needle tracking."
      },
      {
        question: "Is the phantom tissue compatible with any standard ultrasound machine?",
        answer: "Yes, the tissue is engineered with echogenic material that provides clear, artefact-free imaging feedback on all standard clinical ultrasound probes."
      },
      {
        question: "How durable is the self-healing tissue?",
        answer: "The self-healing phantom material is designed to withstand hundreds of needle passes without tearing or losing imaging clarity."
      },
      {
        question: "Who is this simulator designed for?",
        answer: "It is tailored for radiologists, breast imaging specialists, radiology residents, fellows, medical colleges, and training institutes."
      }
    ]
  },
  '/portfolio/biopsy-bone': {
    title: "Bone Biopsy Simulator | One Simulation",
    description: "Advanced clinical bone marrow and core biopsy training simulation system coming soon.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bone Biopsy Simulator", item: "https://onesimulation.co.in/portfolio/biopsy-bone" }
    ]
  },
  '/portfolio/biopsy-prostate': {
    title: "Ultrasound-Guided Prostate Biopsy Simulator | BIOPSIM Task Trainer | One Simulation",
    description: "Master TRUS-guided prostate biopsy and 12-core systematic sampling with the BIOPSIM Prostate Biopsy Simulator. High-fidelity medical phantom for probe handling, needle guidance, and procedural accuracy.",
    keywords: [
      "prostate biopsy simulator",
      "TRUS prostate biopsy trainer",
      "ultrasound guided prostate biopsy",
      "12-core prostate biopsy phantom",
      "transrectal ultrasound simulator",
      "BIOPSIM prostate biopsy",
      "urology simulation trainer",
      "One Simulation",
      "medical simulation training India"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "BIOPSIM Prostate Biopsy Simulator",
      "description": "High-fidelity ultrasound-guided prostate biopsy training system engineered for transrectal ultrasound (TRUS) probe placement, needle alignment, 12-core systematic sampling, and urological skills development.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Biopsy Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/biopsy-prostate",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Prostate Biopsy Simulator", item: "https://onesimulation.co.in/portfolio/biopsy-prostate" }
    ],
    faqs: [
      {
        question: "What training objectives can be achieved on the Prostate Biopsy Simulator?",
        answer: "Learners practice patient positioning, TRUS probe placement, prostate visualization, needle alignment, systematic 12-core biopsy sampling, and procedure review."
      },
      {
        question: "Is the simulator compatible with standard ultrasound equipment?",
        answer: "Yes, the tissue-mimicking phantom provides clear, authentic echogenicity matching standard clinical ultrasound machines."
      },
      {
        question: "Who is this simulator designed for?",
        answer: "It is designed for urologists, interventional radiologists, residents, medical schools, hospitals, and simulation centers."
      }
    ]
  },

  '/portfolio/msk-shoulder-bursal-bicep': {
    title: "Shoulder Bursal Injection & Biceps Tendon Simulator | One Simulation",
    description: "Master realistic MSK ultrasound-guided injection training for accurate shoulder interventions. Build procedural confidence in a risk-free environment.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Shoulder Bursal Injection & Biceps Tendon Simulator",
      "description": "High-fidelity ultrasound-guided simulator for Shoulder Bursal and Biceps Tendon interventions.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-shoulder-bursal-bicep",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Shoulder Bursal & Biceps Tendon", item: "https://onesimulation.co.in/portfolio/msk-shoulder-bursal-bicep" }
    ],
    faqs: [
      {
        question: "What procedures does the simulator train?",
        answer: "It enables ultrasound-guided procedural practice for Subacromial Bursa and Long Head of Biceps Tendon injections."
      },
      {
        question: "Who is this simulator designed for?",
        answer: "It is designed for healthcare professionals, including orthopedic surgeons, sports medicine specialists, and pain physicians, to practice ultrasound-guided shoulder interventions."
      }
    ]
  },
  '/portfolio/msk-radio-humeral-tennis-elbow': {
    title: "Radio Humeral Joint & Tennis Elbow Simulator | One Simulation",
    description: "Master ultrasound-guided injections for the Radio Humeral Joint and Lateral Epicondyle (Tennis Elbow) in a realistic simulation environment.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Radio Humeral Joint & Tennis Elbow Simulator",
      "description": "High-fidelity ultrasound-guided simulator for Radio Humeral Joint and Tennis Elbow (Lateral Epicondyle) interventions.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-radio-humeral-tennis-elbow",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Radio Humeral & Tennis Elbow", item: "https://onesimulation.co.in/portfolio/msk-radio-humeral-tennis-elbow" }
    ],
    faqs: [
      {
        question: "What procedures does the simulator train?",
        answer: "It provides a realistic environment for ultrasound-guided Radio Humeral Joint and Tennis Elbow (Lateral Epicondyle) injections."
      },
      {
        question: "Who can use this simulator?",
        answer: "It is designed for orthopedic surgeons, sports medicine physicians, pain specialists, PM&R specialists, and radiologists."
      }
    ]
  },
  '/portfolio/msk-intra-articular-cmc': {
    title: "Intra-Articular Injection & CMC Joint Simulator | One Simulation",
    description: "Master ultrasound-guided injections for the Intra-Articular and First Carpometacarpal (CMC) Joint in a realistic simulation environment.",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Intra-Articular Injection & CMC Joint Simulator",
      "description": "High-fidelity ultrasound-guided simulator for precise Intra-Articular and First Carpometacarpal (CMC) joint injection training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-intra-articular-cmc",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Intra-Articular & CMC Joint", item: "https://onesimulation.co.in/portfolio/msk-intra-articular-cmc" }
    ],
    faqs: [
      {
        question: "What procedures does the simulator train?",
        answer: "It provides a realistic environment for ultrasound-guided First CMC Joint Injection, Intra-Articular Joint Injection, and Needle Guidance."
      },
      {
        question: "Who can use this simulator?",
        answer: "It is designed for orthopedic surgeons, sports medicine physicians, pain specialists, rheumatologists, and radiologists."
      }
    ]
  },

  '/portfolio/msk-medial-nerve-hydro': {
    title: "Medial Nerve Hydro Dissection Simulator | One Simulation",
    description: "A realistic ultrasound-guided MSK simulator for accurate median nerve hydrodissection and carpal tunnel injection training. Develop confidence with hands-on practice.",
    ogDesc: "A realistic ultrasound-guided MSK simulator for accurate median nerve hydrodissection and carpal tunnel injection training.",
    keywords: ["medial nerve hydrodissection simulator", "nerve hydrodissection trainer", "carpal tunnel hydrodissection", "ultrasound guided fluid delivery", "MSK ultrasound training simulator"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Medial Nerve Hydro Dissection Simulator",
      "description": "High-fidelity ultrasound-guided simulator for median nerve releases and carpal tunnel procedures.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-medial-nerve-hydro",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Medial Nerve Hydro Dissection", item: "https://onesimulation.co.in/portfolio/msk-medial-nerve-hydro" }
    ],
    faqs: [
      {
        question: "What procedures does the simulator train?",
        answer: "It trains clinicians in ultrasound-guided median nerve hydrodissection and carpal tunnel injection procedures, allowing for accurate fluid delivery."
      },
      {
        question: "Who can use this simulator?",
        answer: "It is designed for orthopedic surgeons, hand surgeons, sports medicine physicians, pain specialists, and radiologists."
      }
    ]
  },
  '/portfolio/msk-knee': {
    title: "Ultrasound-Guided Knee Procedures Simulator | One Simulation",
    description: "Master ultrasound-guided knee procedures with our realistic simulator. Features high-fidelity anatomy, real-time ultrasound imaging, and needle tracking.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Knee Simulator", item: "https://onesimulation.co.in/portfolio/msk-knee" }
    ],
    faqs: [
      {
        question: "Why do I need the Knee Procedure Simulator?",
        answer: "Ultrasound guidance improves precision and minimizes complications during interventional procedures like pain management and targeted injections, leading to faster recovery."
      },
      {
        question: "What features are included in the knee simulator?",
        answer: "It includes high-fidelity knee anatomy, real-time ultrasound imaging with artifacts, needle tracking, multiple clinical cases, and unlimited practice sessions."
      }
    ]
  },
  '/portfolio/msk-ankle': {
    title: "Ultrasound-Guided Ankle Procedures Simulator | One Simulation",
    description: "Master ultrasound-guided ankle procedures with our realistic simulator. Features high-fidelity anatomy, real-time ultrasound imaging, and clinical applications for every specialist.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Ankle Simulator", item: "https://onesimulation.co.in/portfolio/msk-ankle" }
    ],
    faqs: [
      {
        question: "Why do I need the Ankle Procedure Simulator?",
        answer: "Ultrasound guidance improves precision and minimizes complications during interventional procedures like pain management and targeted injections, leading to faster recovery."
      },
      {
        question: "Who can use the Ankle simulator?",
        answer: "It is designed for every specialist who performs ankle interventions, including Sports Medicine, Orthopedics, Pain Medicine, Rheumatology, and PM&R."
      }
    ]
  },
  '/portfolio/msk-shoulder-calcium-barbotage': {
    title: "Ultrasound-Guided Shoulder Calcium Barbotage Simulator | One Simulation",
    description: "Master ultrasound-guided shoulder calcium barbotage & calcific tendinitis needle lavage. Practice precise hydroxyapatite deposit aspiration and rotator cuff injections.",
    keywords: [
      "Shoulder calcium barbotage simulator",
      "Calcific tendinitis ultrasound trainer",
      "Rotator cuff needle lavage phantom",
      "Ultrasound guided barbotage training",
      "Supraspinatus calcium aspiration model",
      "MSK ultrasound injection simulator",
      "Calcific tendonitis needle aspiration",
      "Subacromial bursa injection trainer",
      "Interventional orthopedics simulator",
      "One Simulation"
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Ultrasound-Guided Shoulder Calcium Barbotage Simulator",
      "description": "High-fidelity ultrasound-guided simulation model for shoulder calcium barbotage, calcific tendinitis needle lavage, and supraspinatus deposit aspiration.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Musculoskeletal Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/msk-shoulder-calcium-barbotage",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" },
      { name: "Shoulder Calcium Barbotage", item: "https://onesimulation.co.in/portfolio/msk-shoulder-calcium-barbotage" }
    ],
    faqs: [
      {
        question: "What is shoulder calcium barbotage and how does the simulator help?",
        answer: "Ultrasound-guided shoulder calcium barbotage (needle lavage) is a procedure used to break up and aspirate calcific deposits in rotator cuff tendons. The simulator provides realistic sonographic contrast and tactile needle resistance to master lavage and aspiration techniques safely."
      },
      {
        question: "Which anatomical structures are simulated in the Shoulder Calcium Barbotage model?",
        answer: "The model features anatomical landmarks of the shoulder including the rotator cuff tendons (supraspinatus), calcific hydroxyapatite deposits, subacromial bursa, and humeral head acoustic landmarks."
      },
      {
        question: "Can trainees practice fluid injection and aspiration on this simulator?",
        answer: "Yes, clinicians can practice single or dual needle insertion, saline fluid lavage under real-time ultrasound guidance, calcium deposit aspiration, and subsequent subacromial bursa corticosteroid injection."
      }
    ]
  },
  '/portfolio/gynae-ssg': {
    title: "Sonosalpingography (SSG) Simulator | One Simulation",
    description: "Advanced Sonosalpingography (SSG) simulator for ultrasound-guided fallopian tube patency training. Master saline infusion sonography (SIS) and catheter placement in a risk-free environment.",
    keywords: ["Sonosalpingography simulator", "Saline infusion sonography simulator", "SSG ultrasound training model", "Sonohysterography SIS training simulator", "Gynecology ultrasound task trainer", "Transvaginal ultrasound simulator", "Fallopian tube patency training", "Uterine cavity imaging simulator", "OBGYN ultrasound education", "Infertility procedure training model", "Transvaginal scanning skills training", "Assessment of tubal occlusion simulator", "One Simulation SSG"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Sonosalpingography (SSG) Simulator",
      "description": "High-fidelity ultrasound-guided simulator for Sonosalpingography (SSG) and fallopian tube patency evaluation training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-ssg",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Sonosalpingography (SSG)", item: "https://onesimulation.co.in/portfolio/gynae-ssg" }
    ],
    faqs: [
      {
        question: "What procedures can be trained on the SSG Simulator?",
        answer: "The SSG Simulator enables training in ultrasound-guided Sonosalpingography (SSG), catheter placement, saline infusion, and fallopian tube patency assessment."
      },
      {
        question: "Does the simulator provide realistic ultrasound imaging?",
        answer: "Yes, it provides lifelike ultrasound images that closely replicate real clinical examinations for evaluating tubal patency and the uterine cavity."
      }
    ]
  },
  '/portfolio/gynae-scar-ectopic': {
    title: "Cesarean Scar Ectopic Pregnancy Simulator | One Simulation",
    description: "Advanced Cesarean Scar Ectopic Pregnancy (CSEP) management simulator for ultrasound-guided diagnosis, early detection, and minimally invasive intervention training.",
    keywords: ["Cesarean scar ectopic pregnancy simulator", "CSEP ultrasound training", "scar ectopic pregnancy simulator", "caesarean scar ectopic trainer", "transvaginal ultrasound CSEP simulation", "early pregnancy ectopic simulator", "ectopic pregnancy treatment planning", "gynecological ultrasound task trainer", "OBGYN ectopic simulation", "One Simulation Scar Ectopic"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Cesarean Scar Ectopic Pregnancy (CSEP) Simulator",
      "description": "High-fidelity ultrasound-guided simulator for Cesarean Scar Ectopic Pregnancy (CSEP) diagnosis and management training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-scar-ectopic",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Scar Ectopic Simulator", item: "https://onesimulation.co.in/portfolio/gynae-scar-ectopic" }
    ],
    faqs: [
      {
        question: "What does the Cesarean Scar Ectopic Pregnancy (CSEP) Simulator train?",
        answer: "It trains clinicians and fellows in early ultrasound detection, gestational sac implantation assessment, myometrial thickness evaluation, and procedural planning for CSEP management."
      },
      {
        question: "Is the CSEP simulator suitable for ultrasound-guided procedures?",
        answer: "Yes, it features high-fidelity pelvic anatomy and acoustic properties for realistic transvaginal ultrasound imaging and hands-on skill development."
      }
    ]
  },
  '/portfolio/gynae-fibroid-ablation': {
    title: "Uterine Fibroid Ablation Simulator | One Simulation",
    description: "Advanced Uterine Fibroid Ablation simulator for ultrasound-guided radiofrequency (RFA) and microwave ablation (MWA) training. Master fibroid targeting and thermal energy delivery.",
    keywords: ["Uterine fibroid ablation simulator", "Fibroid ablation training model", "Transcervical fibroid ablation TFA", "Radiofrequency fibroid ablation trainer", "Microwave fibroid ablation simulator", "Ultrasound guided fibroid ablation", "Uterus sparing fibroid surgery trainer", "Gynecological surgical simulation", "OBGYN fibroid ablation skills lab", "One Simulation Fibroid Ablation"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Uterine Fibroid Ablation Simulator",
      "description": "High-fidelity ultrasound-guided simulator for radiofrequency and thermal uterine fibroid ablation procedural training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-fibroid-ablation",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Fibroid Ablation Simulator", item: "https://onesimulation.co.in/portfolio/gynae-fibroid-ablation" }
    ],
    faqs: [
      {
        question: "What ablation techniques can be practiced on the Fibroid Ablation Simulator?",
        answer: "The simulator enables training in ultrasound-guided Radiofrequency Ablation (RFA), Microwave Ablation (MWA), applicator targeting, and thermal energy planning."
      },
      {
        question: "Does the simulator support various fibroid types and locations?",
        answer: "Yes, it features realistic 3D anatomical models with intramural, submucosal, and subserosal fibroid clinical scenarios."
      }
    ]
  },
  '/portfolio/gynae-hysteroscopy-polyp': {
    title: "Hysteroscopy Polyp Model Simulator | One Simulation",
    description: "Advanced Hysteroscopy Polyp Model simulator for diagnostic and operative hysteroscopic polypectomy training. Practice uterine cavity navigation and endometrial polyp excision.",
    keywords: ["Hysteroscopy polyp simulator", "Hysteroscopic polypectomy simulator", "Endometrial polyp training model", "Operative hysteroscopy trainer", "Gynecological endoscopy simulator", "Uterine cavity navigation trainer", "Endometrial polyp removal model", "OBGYN hysteroscopy training", "One Simulation Hysteroscopy Polyp"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Hysteroscopy – Polyp Model Simulator",
      "description": "High-fidelity simulator for diagnostic and operative hysteroscopic polypectomy procedural training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Endoscopy Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-hysteroscopy-polyp",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Hysteroscopy Polyp Model", item: "https://onesimulation.co.in/portfolio/gynae-hysteroscopy-polyp" }
    ],
    faqs: [
      {
        question: "What procedures can be trained on the Hysteroscopy Polyp Simulator?",
        answer: "The simulator enables training in hysteroscope insertion, uterine cavity inspection, endometrial polyp identification, instrument manipulation, and hysteroscopic polypectomy."
      },
      {
        question: "Does the simulator feature realistic intrauterine optics and anatomy?",
        answer: "Yes, it incorporates authentic 3D uterine anatomy with diverse endometrial polyp presentations for realistic endoscopic visualization."
      }
    ]
  },
  '/portfolio/gynae-hysteroscopy-fibroid': {
    title: "Hysteroscopy Submucosal Fibroid Simulator | One Simulation",
    description: "Advanced Hysteroscopy Submucosal Fibroid simulator for transcervical resection of myoma (TCRM) and hysteroscopic myomectomy training. Master fibroid identification and tissue resection.",
    keywords: ["Hysteroscopy submucosal fibroid simulator", "Hysteroscopic myomectomy simulator", "Transcervical resection of myoma TCRM", "Submucosal leiomyoma hysteroscopy trainer", "Gynecological endoscopic resection model", "Hysteroscopic fibroid resection skills trainer", "OBGYN hysteroscopy myomectomy lab", "One Simulation Hysteroscopy Fibroid"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Hysteroscopy – Submucosal Fibroid Simulator",
      "description": "High-fidelity simulator for hysteroscopic submucosal fibroid resection and transcervical myomectomy procedural training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Endoscopy Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-hysteroscopy-fibroid",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Hysteroscopy Submucosal Fibroid", item: "https://onesimulation.co.in/portfolio/gynae-hysteroscopy-fibroid" }
    ],
    faqs: [
      {
        question: "What procedures can be trained on the Hysteroscopy Submucosal Fibroid Simulator?",
        answer: "The simulator enables training in hysteroscopic cavity inspection, submucosal fibroid identification (Type 0 and Type I), resectoscope handling, tissue excision, and TCRM procedures."
      },
      {
        question: "Does the simulator feature realistic endoscopic feedback?",
        answer: "Yes, it provides authentic 3D uterine pathology views and realistic haptic feedback for hysteroscopic myomectomy skill acquisition."
      }
    ]
  },
  '/portfolio/gynae-cyst-aspiration': {
    title: "Ovarian Cyst Aspiration Simulator | One Simulation",
    description: "Advanced Ovarian Cyst Aspiration simulator for ultrasound-guided pelvic cyst drainage training. Master needle guidance, lesion targeting, and fluid aspiration.",
    keywords: ["Ovarian cyst aspiration simulator", "Ultrasound guided cyst aspiration trainer", "Pelvic cyst drainage simulator", "Transvaginal ultrasound cyst aspiration", "Adnexal cyst aspiration training model", "Gynecological interventional ultrasound trainer", "OBGYN cyst aspiration skills lab", "One Simulation Cyst Aspiration"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Ovarian Cyst Aspiration Simulator",
      "description": "High-fidelity ultrasound-guided simulator for ovarian and pelvic cyst aspiration procedural training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-cyst-aspiration",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Cyst Aspiration Simulator", item: "https://onesimulation.co.in/portfolio/gynae-cyst-aspiration" }
    ],
    faqs: [
      {
        question: "What procedures can be trained on the Cyst Aspiration Simulator?",
        answer: "The simulator enables training in real-time ultrasound-guided needle navigation, in-plane and out-of-plane needle tracking, cyst fluid aspiration, and post-aspiration evaluation."
      },
      {
        question: "Is the simulator suitable for both simple and complex pelvic cysts?",
        answer: "Yes, it features realistic 3D anatomical models with customizable clinical scenarios including simple, complex, and deep adnexal cyst cases."
      }
    ]
  },
  '/portfolio/gynae-adenomyosis-ablation': {
    title: "Adenomyosis Ablation Simulator | One Simulation",
    description: "Advanced Adenomyosis Ablation simulator for ultrasound-guided radiofrequency (RFA) and microwave ablation (MWA) training. Master focal and diffuse adenomyosis targeting.",
    keywords: ["Adenomyosis ablation simulator", "Radiofrequency ablation adenomyosis trainer", "Microwave ablation adenomyosis simulator", "Ultrasound guided adenomyosis treatment model", "Myometrial lesion ablation trainer", "Uterus sparing adenomyosis ablation", "OBGYN interventional ultrasound simulator", "One Simulation Adenomyosis Ablation"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Adenomyosis Ablation Simulator",
      "description": "High-fidelity ultrasound-guided simulator for radiofrequency (RFA) and microwave ablation (MWA) treatment of adenomyosis.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-adenomyosis-ablation",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Adenomyosis Ablation Simulator", item: "https://onesimulation.co.in/portfolio/gynae-adenomyosis-ablation" }
    ],
    faqs: [
      {
        question: "What ablation modalities can be practiced on the Adenomyosis Ablation Simulator?",
        answer: "The simulator allows training in ultrasound-guided Radiofrequency Ablation (RFA) and Microwave Ablation (MWA) for uterine adenomyosis management."
      },
      {
        question: "Does the simulator support both focal and diffuse adenomyosis scenarios?",
        answer: "Yes, it includes clinical cases featuring focal adenomyomas as well as diffuse anterior and posterior myometrial involvement."
      }
    ]
  },
  '/portfolio/gynae-usg-suction-evacuation': {
    title: "USG Guided Suction Evacuation Simulator | One Simulation",
    description: "Advanced USG Guided Suction Evacuation simulator for ultrasound-guided D&C and MVA procedure training. Practice cannula placement, RPOC evacuation, and cavity navigation.",
    keywords: ["USG guided suction evacuation simulator", "Suction curettage training model", "Ultrasound guided D&C simulator", "Uterine evacuation trainer", "Manual vacuum aspiration MVA simulator", "RPOC evacuation training model", "OBGYN uterine aspiration skills lab", "One Simulation Suction Evacuation"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "USG Guided Suction Evacuation Simulator",
      "description": "High-fidelity simulator for ultrasound-guided suction evacuation, D&C, and manual vacuum aspiration procedural training.",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-usg-suction-evacuation",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "USG Guided Suction Evacuation", item: "https://onesimulation.co.in/portfolio/gynae-usg-suction-evacuation" }
    ],
    faqs: [
      {
        question: "What procedures can be trained on the USG Guided Suction Evacuation Simulator?",
        answer: "The simulator enables hands-on training in ultrasound-guided uterine cavity assessment, cannula insertion, suction evacuation of RPOC, and post-procedure cavity inspection."
      },
      {
        question: "Does the simulator help minimize procedural risk like uterine perforation?",
        answer: "Yes, continuous real-time ultrasound guidance feedback helps learners practice safe instrument depth control and thorough evacuation without damaging surrounding healthy tissue."
      }
    ]
  },
  '/portfolio/gynae-tubo-ovarian-abscess-drainage': {
    title: "Tubo-Ovarian Abscess Drainage Simulator | One Simulation",
    description: "Advanced Tubo-Ovarian Abscess (TOA) Drainage simulator for transvaginal ultrasound-guided pelvic abscess drainage training. Master needle targeting and catheter placement.",
    keywords: ["Tubo ovarian abscess drainage simulator", "Transvaginal ultrasound abscess drainage trainer", "Pelvic abscess drainage simulation", "TOA aspiration training model", "GYN interventional ultrasound simulator", "Adnexal abscess catheter drainage trainer", "OBGYN interventional skill trainer", "One Simulation TOA Drainage"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Tubo-Ovarian Abscess Drainage Simulator",
      "description": "High-fidelity simulator for ultrasound-guided transvaginal aspiration and catheter drainage of tubo-ovarian abscesses (TOA).",
      "manufacturer": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      },
      "category": "Gynecological Ultrasound Training",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/gynae-tubo-ovarian-abscess-drainage",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" },
      { name: "Tubo-Ovarian Abscess Drainage Simulator", item: "https://onesimulation.co.in/portfolio/gynae-tubo-ovarian-abscess-drainage" }
    ],
    faqs: [
      {
        question: "What clinical skills can be practiced on the Tubo-Ovarian Abscess Drainage Simulator?",
        answer: "The simulator allows learners to practice transvaginal ultrasound identification of pelvic fluid collections, needle trajectory planning, catheter placement, complete fluid evacuation, and post-drainage assessment."
      },
      {
        question: "Does the simulator support complex multiloculated TOA cases?",
        answer: "Yes, it includes clinical scenarios featuring unilateral, bilateral, and multiloculated tubo-ovarian abscesses with realistic ultrasound views."
      }
    ]
  },
  '/portfolio/vascular-intervention': {
    title: "Vascular Intervention Simulator | One Simulation",
    description: "Advanced vascular intervention and endovascular procedure training simulation coming soon.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Vascular Intervention", item: "https://onesimulation.co.in/portfolio/vascular-intervention" }
    ]
  },
  '/portfolio/simtom-expert': {
    title: "SIMTOM Expert CT Simulator | One Simulation",
    description: "Advanced SIMTOM Expert radiation-free CT simulation training module coming soon from One Simulation.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "SIMTOM Expert", item: "https://onesimulation.co.in/portfolio/simtom-expert" }
    ]
  },
  '/portfolio/myra-sim-expert': {
    title: "MYRA sim Expert MRI Simulator | One Simulation",
    description: "Advanced MYRA sim Expert MRI clinical procedure simulation training module coming soon from One Simulation.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MYRA sim Expert", item: "https://onesimulation.co.in/portfolio/myra-sim-expert" }
    ]
  },
  '/portfolio/slaas': {
    title: "SLaaS - Simulation Skill Lab-As-A-Service | One Simulation",
    description: "SLaaS™ delivers a fully-managed, continuously upgraded simulation ecosystem for medical colleges, radiology departments and hospital academies.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "SLaaS", item: "https://onesimulation.co.in/portfolio/slaas" }
    ]
  },
  '/portfolio/biopsy-series': {
    title: "Biopsy Clinical Training Series | One Simulation",
    description: "Experience precision and confidence in image-guided biopsy procedures. Explore our BIOPSIM series providing hyper-realistic ultrasound-guided training models.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Biopsy Series", item: "https://onesimulation.co.in/portfolio/biopsy-series" }
    ]
  },
  '/portfolio/msk-series': {
    title: "MSK Intervention Clinical Training Series | One Simulation",
    description: "Master musculoskeletal interventions with ultra-realistic simulation models. Perfect your ultrasound-guided injection and aspiration techniques.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" }
    ]
  },
  '/portfolio/individual-task-series': {
    title: "Individual Task Clinical Training Series | One Simulation",
    description: "Master needle guidance and individual task procedures with the Bull's Eye series simulators.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Individual Task Series", item: "https://onesimulation.co.in/portfolio/individual-task-series" }
    ]
  },
  '/portfolio/gynae-series': {
    title: "Gynae Intervention Clinical Training Series | One Simulation",
    description: "Master ultrasound-guided gynecological interventions with the comprehensive GYNOCRAFT simulation series.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" }
    ]
  }
};

function prerender() {
  const templatePath = path.resolve(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('Build directory not found! Make sure to run the Vite build first.');
    return;
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf8');

  console.log('--- Starting static HTML pre-rendering workflow ---');

  Object.entries(ROUTE_SEO).forEach(([route, seo]) => {
    // Compile JSON-LD schema with breadcrumbs and FAQs if present
    const combinedSchemas = [];
    if (seo.schema) {
      combinedSchemas.push(seo.schema);
    }

    if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
      combinedSchemas.push({
        "@type": "BreadcrumbList",
        "itemListElement": seo.breadcrumbs.map((crumb, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": crumb.name,
          "item": crumb.item
        }))
      });
    }

    if (seo.faqs && seo.faqs.length > 0) {
      combinedSchemas.push({
        "@type": "FAQPage",
        "mainEntity": seo.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      });
    }

    const compiledSchema = combinedSchemas.length === 0 ? null : (
      combinedSchemas.length === 1 ? combinedSchemas[0] : {
        "@context": "https://schema.org",
        "@graph": combinedSchemas
      }
    );

    // Map route to specific social images for static compiles
    const imageMapping = {
      '/': 'Home.png',
      '/about-us': 'About.png',
      '/career': 'Career.png',
      '/life': 'LifeATOneSimulation.png',
      '/insights/publication': 'publication.webp',
      '/insights/press-release': 'Logo.png',
      '/insights/partner-with-us': 'Partnerwithus.png',
      '/portfolio/bulls-eye': 'BullsEye.png',
      '/bull-eye-order': 'BullsEye.png',
      '/portfolio/ct-simulation': 'CT.png',
      '/portfolio/mri-simulator': 'mri.png',
      '/portfolio/simtom-expert': 'CT.png',
      '/portfolio/myra-sim-expert': 'mri.png',
      '/portfolio/msk-intervention': 'msk.png',
      '/portfolio/suture-pad': 'SUTURE.png',
      '/portfolio/derma-sim': 'Logo.png',
      '/portfolio/tricho-sim': 'Logo.png',
      '/portfolio/obstetrics-series': 'Logo.png',
      '/portfolio/xray-simulator': 'Xava.jpeg',
      '/portfolio/usg-simulator': 'AsKus.png',
      '/portfolio/slaas': 'SLaaS2.png',
      '/portfolio/turnkey-radiology': 'CT.png',
      '/portfolio/turnkey-womens-health': 'Logo.png',
      '/portfolio/turnkey-allied-health': 'mri.png',
      '/portfolio/individual-task-series': 'BullsEye.png',
      '/portfolio/bulls-eye-gyn': 'BullsEyeGyane.png',
      '/portfolio/bulls-eye-msk': 'BullsEyeMSKPage.png',
      '/portfolio/bulls-eye-breast': 'BreatPage2.png',
      '/portfolio/biopsy-series': 'Biopsy.png',
      '/portfolio/biopsy-renal': 'BiopsyRenal.png',
      '/portfolio/biopsy-liver': 'LiverBiopsy.png',
      '/portfolio/biopsy-thyroid': 'ThyroidBiopsy.png',
      '/portfolio/biopsy-breast': 'BreastBiopsy.png',
      '/portfolio/biopsy-bone': 'Logo.png',
      '/portfolio/biopsy-prostate': 'ProstetBiopsy.jpg',
      '/portfolio/msk-series': 'msk.png',
      '/portfolio/msk-glenohumeral-ac-joint': 'ACJoint.png',
      '/portfolio/msk-shoulder-bursal-bicep': 'ShoulderBursaInjection.png',
      '/portfolio/msk-radio-humeral-tennis-elbow': 'RadioHumeralJoint.png',
      '/portfolio/msk-intra-articular-cmc': 'CMCJointSimulator.jpg',
      '/portfolio/msk-wrist-ganglion-cyst': 'Ganglion.png',
      '/portfolio/msk-medial-nerve-hydro': 'HydroDissection.png',
      '/portfolio/msk-nerve-route-facet': 'NerveRoot.png',
      '/portfolio/msk-knee': 'Knee.png',
      '/portfolio/msk-ankle': 'Ankle.png',
      '/portfolio/msk-shoulder-calcium-barbotage': 'MSKShoulder.png',
      '/portfolio/gynae-series': 'Gynae.png',
      '/portfolio/gynae-ssg': 'SSG.png',
      '/portfolio/gynae-scar-ectopic': 'ScarEctopicManagement.png',
      '/portfolio/gynae-fibroid-ablation': 'SSG.png',
      '/portfolio/gynae-hysteroscopy-polyp': 'SSG.png',
      '/portfolio/gynae-hysteroscopy-fibroid': 'SSG.png',
      '/portfolio/gynae-cyst-aspiration': 'SSG.png',
      '/portfolio/gynae-adenomyosis-ablation': 'SSG.png',
      '/portfolio/gynae-usg-suction-evacuation': 'SSG.png',
      '/portfolio/gynae-tubo-ovarian-abscess-drainage': 'SSG.png',
      '/portfolio/vascular-intervention': 'Logo.png',
      '/portfolio/fetal-intervention': 'FetalMedicine.jpeg',
      '/portfolio/fetal-amnio': 'FetalMedicine.jpeg',
      '/portfolio/fetal-cvs': 'FetalMedicine.jpeg',
      '/portfolio/fetal-iut': 'FetalMedicine.jpeg',
      '/portfolio/fetal-reduction': 'FetalMedicine.jpeg',
      '/portfolio/fetal-rfa': 'FetalMedicine.jpeg',
      '/portfolio/fetal-seldinger': 'FetalMedicine.jpeg',
      '/portfolio/fetal-ttts': 'FetalMedicine.jpeg',
      '/portfolio/fetal-shunt': 'FetalMedicine.jpeg',
      '/portfolio/fetal-bipolar-cord': 'FetalMedicine.jpeg',
      '/portfolio/fetal-meningomylocele': 'FetalMedicine.jpeg',
      '/portfolio/breva': 'Breva2.png',
      '/portfolio/breve': 'Breva2.png',
      '/brava-order': 'Breva2.png',
      '/brava-checkout': 'Breva2.png',
    };
    const imageFilename = imageMapping[route] || 'Logo.png';
    const activeRouteImage = `https://onesimulation.co.in/Images/${imageFilename}`;

    // Construct metadata markup for injection
    const canonicalUrl = seo.canonical || `https://onesimulation.co.in${route === '/' ? '' : route}`;
    const seoTags = `
  <title>${seo.title}</title>
  <meta name="description" content="${seo.description}" />
  <meta property="og:title" content="${seo.title}" />
  <meta property="og:description" content="${seo.description}" />
  <meta property="og:image" content="${activeRouteImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${seo.title}" />
  <meta name="twitter:description" content="${seo.description}" />
  <meta name="twitter:image" content="${activeRouteImage}" />
  <link rel="canonical" href="${canonicalUrl}" />
  ${compiledSchema ? `<script id="json-ld-schema" type="application/ld+json">${JSON.stringify(compiledSchema)}</script>` : ''}
`;

    let customHtml = baseHtml;
    // Replace standard title tag with full optimized package
    if (customHtml.includes('<title>')) {
      customHtml = customHtml.replace(/<title>.*?<\/title>/, seoTags);
    } else {
      customHtml = customHtml.replace('</head>', `${seoTags}\n</head>`);
    }

    if (route === '/') {
      // Overwrite primary index document
      fs.writeFileSync(templatePath, customHtml, 'utf8');
      console.log('Pre-rendered: Home Route [/] -> dist/index.html');
    } else {
      // Create folder hierarchy
      const routeDir = path.join(DIST_DIR, route);
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      // Write dedicated static index document
      fs.writeFileSync(path.join(routeDir, 'index.html'), customHtml, 'utf8');
      console.log(`Pre-rendered: Sub-Route [${route}] -> dist${route}/index.html`);
    }
  });

  // Automatically update sitemap dates in dist/sitemap.xml to the current build date
  const sitemapPath = path.resolve(DIST_DIR, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
    const today = new Date().toISOString().split('T')[0];
    sitemapContent = sitemapContent.replace(/<lastmod>.*?<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
    fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
    console.log(`Automatically updated sitemap lastmod dates in dist/sitemap.xml to today: ${today}`);
  }

  console.log('--- Pre-rendering and static HTML generation completed successfully! ---');
}

prerender();
