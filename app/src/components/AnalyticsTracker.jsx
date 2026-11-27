import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from './SEO';

const VISITOR_KEY = 'os_analytics_vid';
const SESSION_KEY = 'os_analytics_sid';
const ENTRY_KEY = 'os_analytics_entry_meta';

const apiUrl = import.meta.env.VITE_API_URL;

function storageId(storage, key) {
  let id = storage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    storage.setItem(key, id);
  }
  return id;
}

function readEntryMeta() {
  const raw = sessionStorage.getItem(ENTRY_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      /* use fresh */
    }
  }
  const sp = new URLSearchParams(window.location.search);
  const meta = {
    utm_source: sp.get('utm_source') || '',
    utm_medium: sp.get('utm_medium') || '',
    utm_campaign: sp.get('utm_campaign') || '',
    entry_referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
  };
  sessionStorage.setItem(ENTRY_KEY, JSON.stringify(meta));
  return meta;
}

function postJson(path, body) {
  if (!apiUrl) return Promise.resolve();
  return fetch(`${apiUrl}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).catch(() => { });
}

function sendPageEndBeacon(viewUuid, durationMs) {
  if (!apiUrl || !viewUuid) return;
  const url = `${apiUrl}/api/analytics/page-end`;
  const payload = JSON.stringify({ viewUuid, durationMs });
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, new Blob([payload], { type: 'application/json' }));
  } else {
    postJson('/api/analytics/page-end', { viewUuid, durationMs });
  }
}

function generateSEOAltText(pathname, src) {
  let topic = "One Simulation Healthcare Simulator";
  if (pathname.includes('/fetal') || pathname.includes('/amnio') || pathname.includes('/cvs')) {
    topic = "Fetocraft Fetal Therapy simulator module";
  } else if (pathname.includes('/ct-simulation') || pathname.includes('/ct-')) {
    topic = "SIMTOM AI-powered radiation-free CT simulation mannequin";
  } else if (pathname.includes('/msk')) {
    topic = "MSK Inject Series upper limb ultrasound trainer";
  } else if (pathname.includes('/bulls-eye') || pathname.includes('/bull-eye')) {
    topic = "BullsEye USG needle guidance surgical navigator";
  } else if (pathname.includes('/suture')) {
    topic = "SutureMimix high-durability surgical wound closure pad";
  } else if (pathname.includes('/breve') || pathname.includes('/breva')) {
    topic = "B.R.E.V.A Breast Biopsy and Biopsy Assistance Simulator";
  }

  let filename = "";
  try {
    const parts = src.split('/');
    const lastPart = parts[parts.length - 1];
    filename = lastPart.split('.')[0].replace(/[-_]/g, ' ');
  } catch (e) {
    filename = "clinical model";
  }

  if (filename && filename.length > 3 && !/image|img|logo|asset|banner/i.test(filename)) {
    return `${topic} showing ${filename} anatomy`;
  }
  return `${topic} for advanced medical residency training`;
}

function generateVideoTitleText(pathname, src) {
  let simulator = "One Simulation Clinical Training Device";
  if (pathname.includes('/fetal') || pathname.includes('/amnio') || pathname.includes('/cvs')) {
    simulator = "Fetocraft Fetal Therapy Simulator";
  } else if (pathname.includes('/ct-simulation') || pathname.includes('/ct-')) {
    simulator = "SIMTOM Radiation-Free CT Simulator";
  } else if (pathname.includes('/msk')) {
    simulator = "MSK Inject Upper Limb Simulator";
  } else if (pathname.includes('/bulls-eye') || pathname.includes('/bull-eye')) {
    simulator = "BullsEye USG Needle Guidance Simulator";
  } else if (pathname.includes('/breve') || pathname.includes('/breva')) {
    simulator = "B.R.E.V.A Breast Biopsy Simulator";
  }
  return `Interactive clinical video demonstration of the ${simulator}`;
}

function applyDynamicMediaSEO(pathname) {
  if (typeof document === 'undefined') return;

  const images = document.querySelectorAll('img');
  images.forEach((img) => {
    const currentAlt = img.getAttribute('alt');
    if (!currentAlt || currentAlt.trim() === '' || /image|img/i.test(currentAlt)) {
      const optimizedAlt = generateSEOAltText(pathname, img.src || '');
      img.setAttribute('alt', optimizedAlt);
    }
  });

  const videos = document.querySelectorAll('video, iframe');
  videos.forEach((vid) => {
    const currentTitle = vid.getAttribute('title');
    if (!currentTitle || currentTitle.trim() === '') {
      const optimizedTitle = generateVideoTitleText(pathname, vid.src || '');
      vid.setAttribute('title', optimizedTitle);
      vid.setAttribute('aria-label', optimizedTitle);
    }
  });
}

const ROUTE_SEO = {
  '/': {
    title: "Advanced Medical Simulators for Clinical Training | One Simulation",
    description: "One Simulation develops cutting-edge medical and healthcare simulators for hospitals and medical universities, designed to train doctors and medical students through advanced hardware and software simulation technologies.",
    ogDesc: "One Simulation develops cutting-edge medical and healthcare simulators for hospitals and medical universities, designed to train doctors and medical students through advanced hardware and software simulation technologies.",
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
    ogDesc: "Explore the latest research, publications, and insights on medical simulation, ultrasound training, and clinical technology.",
    keywords: ["medical publications", "simulation research", "clinical training insights", "ultrasound simulation", "One Simulation research"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Publication", item: "https://onesimulation.co.in/insights/publication" }
    ]
  },
  '/insights/press-release': {
    title: "Press Releases & Official Newsroom | ONE Simulation",
    description: "Official press releases, clinical deployment news, strategic global partnerships, and corporate announcements from ONE Simulation — advancing hands-on medical simulation technology.",
    ogDesc: "Official press releases, clinical deployment news, strategic global partnerships, and corporate announcements from ONE Simulation — advancing hands-on medical simulation technology.",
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
    ogDesc: "ONE Simulation successfully installed and deployed the first UK Fetal Therapy Skills Lab at Liverpool Women's Hospital.",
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
    ogDesc: "ONE Simulation establishes new UK regional headquarters in Cardiff, Wales to support NHS partnerships, clinical training, and technical operations.",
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
    ogDesc: "ONE Simulation presented its Fusion Sim platform alongside state-of-the-art fetal therapy and ultrasound-guided interventional radiology simulation modules at SonoSummit 2026.",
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
    ogDesc: "Pioneering high-fidelity simulators for hospitals and medical universities to train doctors and medical students using inhouse engineering and advanced hardware-software integration.",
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
  '/product-list': {
    title: "Medical Training Simulator Catalog | One Simulation",
    description: "Explore our catalog of advanced simulators for clinical ultrasound, interventional radiology, and emergency medicine designed to train doctors and medical students.",
    ogDesc: "Explore our catalog of advanced simulators for clinical ultrasound, interventional radiology, and emergency medicine designed to train doctors and medical students.",
    keywords: ["ultrasound simulator catalog", "radiation free CT trainer", "suture pad simulator model", "fetal medicine training devices", "medical portfolio", "Ankur Srivastava", "Ankur Srivastava One Simulation", "Ankur Srivastava One Learning", "One Simulation CEO", "One Learning COO", "Ankur Srivastava AI healthcare", "Khushboo Srivastava", "Khushboo Srivastava One Simulation", "Khushboo Srivastava One Learning", "One Simulation Co-Founder", "One Learning CMD", "Khushboo Srivastava ultrasound"],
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
        answer: "Yes, detailed brochures and specifications for all listed medical training models can be accessed from our download section."
      }
    ]
  },
  '/download-brochure': {
    title: "Download Simulator Specifications | One Simulation",
    description: "Access and download detailed brochures and technical specifications for clinical and emergency medical training simulators.",
    ogDesc: "Access and download detailed brochures and technical specifications for clinical and emergency medical training simulators.",
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Download Brochure", item: "https://onesimulation.co.in/download-brochure" }
    ]
  },
  '/career': {
    title: "Careers | Build the Future of Medical Training | One Simulation",
    description: "Join our team of biomedical engineers, software developers, and product design specialists. View open roles at One Simulation. Explore next-gen simulator careers.",
    ogDesc: "Join our team of biomedical engineers, software developers, and product design specialists.",
    keywords: ["biomedical engineer jobs", "healthcare tech careers India", "medical simulation vacancies", "hardware software simulation", "AI robotics careers"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Careers", item: "https://onesimulation.co.in/career" }
    ]
  },
  '/book-a-demo': {
    title: "Book a Live Virtual Demo | One Simulation",
    description: "Schedule a personal virtual or institutional demonstration of our clinical and fetal medicine simulators with our product experts.",
    ogDesc: "Schedule a personal virtual or institutional demonstration of our clinical and fetal medicine simulators.",
    keywords: ["book medical simulator demo", "live ultrasound simulator demonstration", "institutional product showcase"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Book a Demo", item: "https://onesimulation.co.in/book-a-demo" }
    ]
  },
  '/contact': {
    title: "Contact Us | Global Sales & Support | One Simulation",
    description: "Get in touch with our commercial sales team, technical support staff, or corporate headquarters for medical university proposals.",
    ogDesc: "Get in touch with our commercial sales team, technical support staff, or corporate headquarters.",
    keywords: ["contact One Simulation", "medical simulator sales team", "university procurement inquiry"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Contact", item: "https://onesimulation.co.in/contact" }
    ]
  },
  '/privacy': {
    title: "Privacy Policy & Data Security | One Simulation",
    description: "Read the privacy policy, data practices, and terms of service guidelines for visitors and institutional customers on One Simulation.",
    ogDesc: "Read the privacy policy, data practices, and terms of service guidelines.",
    keywords: ["privacy policy", "data protection agreement", "ONE simulation security policy"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Privacy Policy", item: "https://onesimulation.co.in/privacy" }
    ]
  },
  '/life': {
    title: "Life at One Simulation | Our Culture & Team",
    description: "Discover the life, innovation culture, and brilliant team behind One Simulation. We design, engineer, and build clinical simulators in India for the world.",
    ogDesc: "Discover the life, innovation culture, and brilliant team behind One Simulation.",
    keywords: ["life at one simulation", "medical simulator careers", "biomedical engineering jobs", "healthcare tech startup culture"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Life", item: "https://onesimulation.co.in/life" }
    ]
  },
  '/bull-eye-order': {
    title: "Order BullsEye USG Needle Guidance Simulator | One Simulation",
    description: "Procure the BullsEye ultrasound needle guidance trainer. Highly compatible with gynae navigation and real-time landmark procedures.",
    ogDesc: "Procure the BullsEye ultrasound needle guidance trainer. Replicate real-time landmark procedures.",
    keywords: ["BullsEye order", "ultrasound needle guide", "USG simulator purchase", "medical needle navigation trainer", "clinical skills lab"]
  },
  '/radiation-free-ct-order': {
    title: "Order SIMTOM AI-Powered CT Simulator | One Simulation",
    description: "Order SIMTOM, the revolutionary radiation-free CT simulation platform. Equips medical colleges with ultra-realistic tissue-response training.",
    ogDesc: "Order SIMTOM, the revolutionary radiation-free CT simulation platform for medical college training.",
    keywords: ["SIMTOM order", "radiation-free CT simulator", "CT scan console training", "AI radiology simulator", "medical college scan trainer"]
  },
  '/suture-mimix-order': {
    title: "Order SutureMimix Wound Closure Trainer | One Simulation",
    description: "Secure purchase of SutureMimix clinical wound closure trainer. Highly durable surgical biomaterial designed for residency skills development.",
    ogDesc: "Secure purchase of SutureMimix clinical wound closure trainer. Highly durable surgical biomaterial.",
    keywords: ["SutureMimix purchase", "suturing practice pad", "wound closure trainer", "surgical suturing model", "nursing residency pad"]
  },
  '/fetal-therapy-order': {
    title: "Order Fetocraft Fetal Therapy Skill Lab | One Simulation",
    description: "Acquire the complete Fetocraft fetal therapy skill lab. Includes procedure-specific modules for OB-GYNs, MFM specialists, and residents.",
    ogDesc: "Acquire the complete Fetocraft fetal therapy skill lab for OB-GYNs, MFM specialists, and residents.",
    keywords: ["Fetocraft purchase", "fetal therapy simulator", "amniocentesis trainer lab", "maternal fetal medicine skills", "OBGYN residency simulator"]
  },
  '/msk-intervention-order': {
    title: "Order MSK Inject Series Upper Limb Trainer | One Simulation",
    description: "Procure the next-generation musculoskeletal ultrasound injection trainer. Master shoulder, elbow, and wrist landmark needle insertions.",
    ogDesc: "Procure the next-generation musculoskeletal ultrasound injection trainer for upper limb procedures.",
    keywords: ["MSK Inject order", "musculoskeletal ultrasound simulator", "shoulder injection trainer", "joint injection mannequin", "ultrasound guided joint access"]
  },
  '/bull-eye-checkout': {
    title: "Secure Checkout | BullsEye Simulator Order | One Simulation",
    description: "Complete your secure institutional checkout for the BullsEye simulator. Direct procurement for medical clinics and ultrasound labs.",
    ogDesc: "Complete your secure institutional checkout for the BullsEye needle guidance simulator.",
    keywords: ["BullsEye checkout", "BullsEye payment", "ultrasound navigator procurement", "medical device online purchase"]
  },
  '/radiation-free-ct-checkout': {
    title: "Secure Checkout | SIMTOM CT Simulator | One Simulation",
    description: "Finalize hospital procurement of the SIMTOM radiation-free CT simulator. AI-powered clinical training with secure payment processing.",
    ogDesc: "Finalize hospital procurement of the SIMTOM radiation-free CT simulator.",
    keywords: ["SIMTOM checkout", "SIMTOM procurement", "CT simulator order form", "hospital medical simulator purchase"]
  },
  '/suture-mimix-checkout': {
    title: "Secure Checkout | SutureMimix Procurement | One Simulation",
    description: "Institutional checkout for the SutureMimix surgical wound closure trainer. Accelerate procedural training for clinical residents safely.",
    ogDesc: "Institutional checkout for the SutureMimix surgical wound closure trainer.",
    keywords: ["SutureMimix checkout", "suture pad order", "surgical wound trainer checkout", "medical university procurement"]
  },
  '/fetal-therapy-checkout': {
    title: "Secure Checkout | Fetocraft Skill Lab | One Simulation",
    description: "Complete secure purchase of the Fetocraft fetal therapy simulator skill lab. Empowers OB-GYN and MFM training centers worldwide.",
    ogDesc: "Complete secure purchase of the Fetocraft fetal therapy simulator skill lab.",
    keywords: ["Fetocraft checkout", "fetal therapy lab order", "MFM simulator procurement", "medical device checkout"]
  },
  '/msk-intervention-checkout': {
    title: "Secure Checkout | MSK Upper Limb Trainer | One Simulation",
    description: "Complete your secure institutional checkout for the MSK Upper Limb ultrasound joint injection trainer. Secure payment and procurement.",
    ogDesc: "Complete your secure institutional checkout for the MSK Upper Limb ultrasound joint injection trainer.",
    keywords: ["MSK Inject checkout", "joint injection simulator purchase", "musculoskeletal trainer order form", "medical device procurement"]
  },
  '/order-success': {
    title: "Order Success | Medical Simulation Training | One Simulation",
    description: "Thank you for procuring our clinical training solutions. Our logistics and clinical engineers will contact your department shortly.",
    ogDesc: "Thank you for procuring our clinical training solutions. Our team will contact your department shortly.",
    keywords: ["order success", "ONE simulation order confirmation", "medical simulation procurement", "clinical training devices shipping"]
  },
  '/portfolio/mri-simulator': {
    title: "MYRAsim™ MRI Simulator | One Simulation",
    description: "Experience MYRAsim™ — advanced MRI simulation for radiology residents, technicians, and training institutes, without requiring a live MRI scanner.",
    ogDesc: "Experience MYRAsim™ — advanced MRI simulation for radiology residents, technicians, and training institutes, without requiring a live MRI scanner.",
    keywords: ["MRI simulator", "MYRAsim", "MRI training platform", "radiology resident simulator", "virtual MRI console", "MRI slice planning simulator", "medical simulation India"],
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
    ogDesc: "AI-powered interventional CT simulator for medical colleges and hospitals. Replicates true human tissue response.",
    keywords: ["radiation-free CT simulator", "CT scanning training phantom", "AI CT scan simulation", "interventional radiology simulator", "tissue-response CT mannequin", "virtual CT scanner software", "radiology residency skills lab", "Dr. Ashok Khurana", "Dr. Ashok Khurana radiologist", "Dr. Ashok Khurana CT", "Dr. Ashok Khurana CT simulator", "CT simulator clinical advisor", "Centurion University of Technology and Management", "CUTM", "Centurion University CT simulator", "Centurion University CT simulation", "Centurion University medical technology skills lab", "IRIA CT simulator", "Indian Radiological And Imaging Association radiology", "IRIA conference One Simulation", "Fetal medicine simulators", "Fetal medicine simulation", "Fetal medicine simulator company in India", "Fetal medicine procedures simulators", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
  '/portfolio/suture-pad': {
    title: "SuturePad Wound Closure Skills Trainer | One Simulation",
    description: "Clinical suture pad skills trainer for medical students and nursing residents. Master surgical wound closure with high-durability biomaterial.",
    ogDesc: "Clinical suture pad skills trainer for medical students and nursing residents. Master wound closure.",
    keywords: ["suture practice pad", "surgical suturing pad", "durable suture pad silicone", "multi-layer skin simulator", "nursing skills suture kit", "medical student surgical training", "wound closure practice board"],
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
  '/portfolio/bulls-eye': {
    title: "BullsEye USG Needle Guidance Simulator | One Simulation",
    description: "Advanced needle guidance simulator for gynae and USG navigation training. Empowers medical learners to master needle access with precision.",
    ogDesc: "Advanced needle guidance simulator for gynae and USG navigation training. Master needle access.",
    keywords: ["ultrasound needle guidance simulator", "USG navigation simulator", "gynae needle guide trainer", "USG vascular access phantom", "point of care ultrasound phantom", "ultrasound guided biopsy simulator", "residency USG needle placement", "Dr. Ashok Khurana", "Dr. Ashok Khurana radiologist", "Dr. Ashok Khurana BullsEye", "Dr. Ashok Khurana ultrasound", "BullsEye USG needle guidance video", "Gynecology intervention Simulators", "Usg guided biopsy", "IRIA ultrasound simulator", "IRIA BullsEye needle guidance", "Indian Radiological And Imaging Association USG", "AICOG Gynecology simulator", "AICOG BullsEye needle guidance", "All India Congress of Obstetrics & Gynaecology USG", "RCOG USG guidance simulator", "RCOG Gynecology needle guide", "Royal College of Obstetricians and Gynaecologists USG", "Fetal medicine simulators", "Fetal medicine simulation", "Fetal medicine simulator company in India", "Fetal medicine procedures simulators", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
  '/portfolio/bulls-eye-gyn': {
    title: "Bulls Eye GYANE Simulator | One Simulation",
    description: "Advanced gynecological ultrasound simulator for clinical training. Master transvaginal and transabdominal scanning precision in a patient-free environment.",
    ogDesc: "Advanced gynecological ultrasound simulator for clinical training. Master transvaginal scanning precision.",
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
    ],
    faqs: [
      {
        question: "What is the Bulls Eye GYANE simulator?",
        answer: "Bulls Eye GYANE is an advanced gynecological ultrasound simulator designed to help medical professionals master transvaginal and transabdominal pelvic scanning."
      },
      {
        question: "Can I practice transvaginal ultrasound on it?",
        answer: "Yes, it supports both transvaginal and transabdominal ultrasound scanning with highly realistic anatomical visualization."
      }
    ]
  },
  '/portfolio/msk-glenohumeral-ac-joint': {
    title: "Glenohumeral & AC Joint Ultrasound Simulator | One Simulation",
    description: "Master shoulder joint interventions with precision. Develop confidence in ultrasound-guided Glenohumeral and AC Joint procedures through realistic simulation.",
    ogDesc: "Master shoulder joint interventions with precision. Develop confidence in ultrasound-guided Glenohumeral and AC Joint procedures.",
    keywords: ["Glenohumeral joint simulator", "AC joint simulator", "shoulder ultrasound training", "MSK intervention simulator", "ultrasound guided injection trainer", "musculoskeletal ultrasound simulation", "medical residency joint injection"],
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
    ogDesc: "Master ultrasound-guided nerve root blocks & facet joint injections with high-fidelity spinal intervention simulation. Learn precise target localization and needle guidance.",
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
    ogDesc: "Experience the pinnacle of prenatal procedure simulation. Explore 12 specialized procedure models built for high-fidelity fetal intervention clinical training.",
    keywords: ["fetal intervention", "fetal therapy", "clinical training series", "ultrasound guidance", "Fetocraft", "prenatal simulation", "Maternal Fetal Medicine training"],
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
    ogDesc: "Ultrasound-guided amniocentesis simulator for MFM and OB-GYN training. Build confidence in needle insertion.",
    keywords: ["amniocentesis simulator", "amniocentesis training model", "fetal medicine needle trainer", "ultrasound guided amniocentesis", "Maternal Fetal Medicine phantom", "OBGYN amniocentesis practice", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Need of Fetal therapy Simulators", "Fetal diagnostic intervention", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
    ogDesc: "High-fidelity Fetocraft CVS simulator for fetal medicine training. Master ultrasound-guided needle extraction.",
    keywords: ["chorionic villus sampling simulator", "CVS sampling simulator model", "transabdominal CVS trainer", "transcervical CVS simulator", "prenatal biopsy trainer", "fetal medicine sampling phantom", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Usg guided biopsy", "Fetal diagnostic intervention", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
  '/brochure/cvsmimix': {
    title: "Fetocraft CVS Mimix Brochure & Guides | One Simulation",
    description: "Download Fetocraft CVS Mimix procedure simulator brochures and clinical training manuals. Targeted guides for maternal-fetal medicine clinics.",
    ogDesc: "Download Fetocraft CVS Mimix procedure simulator brochures and clinical training manuals.",
    keywords: ["CVS Mimix brochure", "CVS simulator manual download", "maternal fetal medicine brochure", "Fetocraft catalogue"]
  },
  '/portfolio/fetal-iut': {
    title: "Intrauterine Transfusion Simulator | One Simulation",
    description: "Fetocraft intrauterine transfusion (IUT) trainer for MFM doctors. Blends clinical realism with ultrasound compatibility for superior learning.",
    ogDesc: "Fetocraft intrauterine transfusion (IUT) trainer for MFM doctors. Blends clinical realism.",
    keywords: ["intrauterine transfusion simulator", "fetal transfusion trainer", "IUT ultrasound guided phantom", "cordocentesis simulator", "MFM clinical procedure simulator", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Fetal therapeutic intervention", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
    ],
    faqs: [
      {
        question: "What is intrauterine transfusion (IUT) simulation training?",
        answer: "IUT simulation training allows clinicians to practice ultrasound-guided fetal blood sampling and direct vascular transfusion using sonographically calibrated models."
      },
      {
        question: "Does the model support realistic cord access?",
        answer: "Yes, the phantom features realistic umbilical cord targets for training in fetal vessel puncture under active scan feedback."
      }
    ]
  },
  '/portfolio/fetal-reduction': {
    title: "Fetal Reduction Procedure Simulator | One Simulation",
    description: "Fetocraft fetal reduction training simulator for maternal-fetal medicine fellows. Ultra-realistic procedural feedback under ultrasound scan guidance.",
    ogDesc: "Fetocraft fetal reduction training simulator for maternal-fetal medicine fellows.",
    keywords: ["fetal reduction simulator", "multifetal pregnancy reduction model", "cardiac puncture fetal simulator", "MFM residency skills lab", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
    ],
    faqs: [
      {
        question: "What clinical skills are practiced on the fetal reduction simulator?",
        answer: "It allows clinicians to practice precise ultrasound guided needle alignment and cardiac puncture procedures on a realistic fetal target."
      }
    ]
  },
  '/portfolio/fetal-rfa': {
    title: "Fetal Radiofrequency Ablation Simulator | One Simulation",
    description: "Fetocraft RFA procedure simulator for fetal therapy skills. Accurately replicate thermal tissue response and precise ultrasound guidance.",
    ogDesc: "Fetocraft RFA procedure simulator for fetal therapy skills. Replicate thermal tissue response.",
    keywords: ["fetal radiofrequency ablation simulator", "fetal RFA simulation", "monochorionic twin pregnancy reduction model", "laser ablation fetal phantom", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Usg guided ablation", "Fetal therapeutic intervention", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
    ],
    faqs: [
      {
        question: "What is the role of RFA in monochorionic twin pregnancies?",
        answer: "Radiofrequency ablation (RFA) is used in selective fetal reduction procedures to secure vascular occlusion of the umbilical cord while protecting the surviving twin."
      }
    ]
  },
  '/portfolio/fetal-seldinger': {
    title: "Seldinger Technique Access Simulator | One Simulation",
    description: "Fetocraft Seldinger technique simulator for vascular access training. Replicates clinical tissue feedback for emergency and ICU residents.",
    ogDesc: "Fetocraft Seldinger technique simulator for vascular access training. Replicates clinical tissue feedback.",
    keywords: ["Seldinger technique simulator", "vascular access trainer Seldinger", "guidewire insertion simulator", "arterial line access phantom", "ICU residency access board", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
      { name: "Seldinger Access", item: "https://onesimulation.co.in/portfolio/fetal-seldinger" }
    ],
    faqs: [
      {
        question: "What procedures can be trained using the Seldinger simulator?",
        answer: "Emergency medicine and ICU residents can practice central line, arterial line, and guidewire vascular insertions using realistic haptic feedback."
      }
    ]
  },
  '/portfolio/fetal-ttts': {
    title: "TTTS Laser Ablation Simulator | One Simulation",
    description: "High-fidelity Twin-to-Twin Transfusion Syndrome simulator. Master fetoscopic laser occlusion of placental anastomoses with clinical realism.",
    ogDesc: "High-fidelity Twin-to-Twin Transfusion Syndrome simulator for fetoscopic laser occlusion.",
    keywords: ["TTTS laser ablation simulator", "Twin-to-Twin Transfusion Syndrome", "fetoscopic laser ablation model", "placental anastomosis simulator", "fetal surgery training device", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
    ],
    faqs: [
      {
        question: "How does the TTTS Laser Ablation simulator operate?",
        answer: "It replicates the uterine cavity under fetoscope vision, enabling clinicians to practice identifying communicating placental vessels and sealing them with laser fibers."
      },
      {
        question: "Why is simulation crucial for TTTS training?",
        answer: "TTTS is a high-risk procedure with a steep learning curve. Simulation allows safe, repeatable practice of trochar placement and mapping without patient risk."
      }
    ]
  },
  '/portfolio/fetal-shunt': {
    title: "Fetal Shunt Placement Simulator | One Simulation",
    description: "Empower MFM specialists with the Fetocraft fetal shunt simulator. Master guided vesicoamniotic and thoracoamniotic shunt needle procedures.",
    ogDesc: "Empower MFM specialists with the Fetocraft fetal shunt simulator. Master shunt needle procedures.",
    keywords: ["fetal shunt simulator", "vesicoamniotic shunt placement trainer", "thoracoamniotic shunt model", "prenatal shunt needle guidance", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
    ],
    faqs: [
      {
        question: "What shunt procedures are covered on this simulator?",
        answer: "The trainer supports ultrasound-guided vesicoamniotic shunt and thoracoamniotic shunt placement under lifelike scanning constraints."
      }
    ]
  },
  '/portfolio/fetal-bipolar-cord': {
    title: "Bipolar Cord Coagulation Simulator | One Simulation",
    description: "Advanced Fetocraft bipolar cord coagulation trainer. Replicates ultrasound feedback for complex laparoscopic fetal therapy skills development.",
    ogDesc: "Advanced Fetocraft bipolar cord coagulation trainer. Replicates ultrasound feedback.",
    keywords: ["bipolar cord coagulation simulator", "laparoscopic cord coagulation", "fetal therapy bipolar forceps model", "monochorionic ablation simulator", "Dr. Vivek Krishnan", "Dr. Vivek Krishnan fetal therapy", "Dr. Vivek Krishnan fetal medicine", "Dr. Girish Patel", "Dr. Girish Patel fetal therapy", "Dr. Girish Patel fetal medicine", "Dr. Asma Khalil", "Dr. Asma Khalil fetal medicine", "Professor Asma Khalil fetal therapy", "Fetocraft clinical advisor", "SFM fetal therapy simulator", "Society of Fetal Medicine simulation", "SFM conference Fetocraft", "AICOG fetal therapy simulator", "All India Congress of Obstetrics & Gynaecology simulation", "AICOG conference Fetocraft", "RCOG fetal therapy simulator", "Royal College of Obstetricians and Gynaecologists simulation", "RCOG London Fetocraft", "Dr. Reema Bhat", "Dr. Reema Bhat fetal therapy", "Dr. Reema Bhat fetal medicine", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
      { name: "Bipolar Cord", item: "https://onesimulation.co.in/portfolio/fetal-bipolar-cord" }
    ],
    faqs: [
      {
        question: "How does the Bipolar Cord Coagulation trainer help residents?",
        answer: "It allows clinicians to practice inserting laparoscopic bipolar forceps, locking onto target cord vessels, and applying thermal occlusion under simulated active guidance."
      }
    ]
  },
  '/portfolio/xray-simulator': {
    title: "XAVA AI-Powered X-Ray Simulator | One Simulation",
    description: "Learn X-Ray Positioning like never before with XAVA, an AI-powered X-ray simulation platform developed to transform radiology education through immersive, hands-on learning.",
    ogDesc: "Learn X-Ray Positioning like never before with XAVA, an AI-powered X-ray simulation platform.",
    keywords: ["x-ray simulator", "radiography training", "AI x-ray simulator", "XAVA x-ray simulator", "radiology simulation platform"],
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
    ogDesc: "Highly realistic meningomyelocele simulator for prenatal diagnosis and fetal intervention training.",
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
  '/portfolio/derma-sim': {
    title: "DermaSim Clinical Dermatology Simulator | One Simulation",
    description: "High-fidelity clinical dermatology suture and excision skills training simulator. Master surgical aesthetics and biopsy skills safely.",
    ogDesc: "High-fidelity clinical dermatology suture and excision skills training simulator.",
    keywords: ["dermatology suture pad", "skin biopsy trainer", "DermaSim clinical simulator", "sebaceous cyst excision model", "surgical aesthetics training"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "DermaSim Dermatology and Excision Trainer",
      "description": "High-fidelity clinical dermatology simulator for suture, biopsy, and cyst excision training.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Dermatology Skills Trainer",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/derma-sim",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "DermaSim", item: "https://onesimulation.co.in/portfolio/derma-sim" }
    ],
    faqs: [
      {
        question: "What dermatological procedures can be trained?",
        answer: "The model supports punch biopsy, elliptical excision, sebaceous cyst extraction, and dynamic cosmetic intradermal suturing patterns."
      }
    ]
  },
  '/portfolio/tricho-sim': {
    title: "TrichoSim Hair Restoration Simulator | One Simulation",
    description: "Advanced trichology and hair restoration surgical training simulator. Refine follicle graft harvesting and graft placement landmark precision.",
    ogDesc: "Advanced trichology and hair restoration surgical training simulator.",
    keywords: ["hair transplant simulator", "FUE graft harvesting model", "TrichoSim training mannequin", "trichology residency simulation", "follicle placement skills"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "TrichoSim Hair Restoration Simulator",
      "description": "High-fidelity trichology and hair transplant surgical procedure trainer.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Trichology Skills Trainer",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/tricho-sim",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "TrichoSim", item: "https://onesimulation.co.in/portfolio/tricho-sim" }
    ],
    faqs: [
      {
        question: "What techniques does the TrichoSim hair transplant simulator train?",
        answer: "It allows trainees to practice Follicular Unit Extraction (FUE) follicle graft harvesting and graft placement angle mapping on a realistic synthetic scalp."
      }
    ]
  },
  '/portfolio/obstetrics-series': {
    title: "Gynae Intervention Lab | One Simulation",
    description: "Advanced gynecological simulation and clinical procedure training setups designed for core gynecological diagnostic and therapeutic procedures.",
    ogDesc: "Advanced gynecological simulation and clinical procedure training setups.",
    keywords: ["obstetrics birthing simulator", "postpartum hemorrhage trainer", "midwifery training mannequin", "childbirth delivery model", "PPH clinical simulation", "Dr. Asma Khalil", "Dr. Asma Khalil obstetrics", "Professor Asma Khalil clinical advisor", "SFM obstetrics simulator", "Society of Fetal Medicine birthing trainer", "AICOG obstetrics simulator", "All India Congress of Obstetrics & Gynaecology birthing mannequin", "RCOG obstetrics trainer", "RCOG London birthing simulator", "Royal College of Obstetricians and Gynaecologists obstetrics series", "Dr. Reema Bhat", "Dr. Reema Bhat obstetrics"],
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
    ],
    faqs: [
      {
        question: "What clinical emergencies are simulated on the Obstetrics trainer?",
        answer: "It replicates post-partum hemorrhage (PPH) fluid loss management, shoulder dystocia interventions, and standard clinical birthing maneuvers."
      }
    ]
  },
  '/portfolio/turnkey-radiology': {
    title: "Radiology Skill Lab Setup | One Simulation",
    description: "Complete design, custom simulator supply, and curriculum integration for Radiology simulation centers.",
    ogDesc: "Complete design, custom simulator supply, and curriculum integration for Radiology simulation centers.",
    keywords: ["radiology skill lab", "radiology simulation setup", "turnkey radiology simulation", "radiology department setup"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Radiology Skill Lab Setup",
      "description": "Complete design, custom simulator supply, and curriculum integration for Radiology simulation centers.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Turnkey Solutions",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/turnkey-radiology",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Radiology Skill Lab Setup", item: "https://onesimulation.co.in/portfolio/turnkey-radiology" }
    ]
  },
  '/portfolio/turnkey-womens-health': {
    title: "Women's Health Lab Setup | One Simulation",
    description: "Comprehensive simulation room setup for maternal, obstetric, gynecological, and fetal medicine skills.",
    ogDesc: "Comprehensive simulation room setup for maternal, obstetric, gynecological, and fetal medicine skills.",
    keywords: ["womens health lab", "maternal simulation setup", "gynae simulation setup", "obstetrics simulation setup"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Women's Health Lab Setup",
      "description": "Comprehensive simulation room setup for maternal, obstetric, gynecological, and fetal medicine skills.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Turnkey Solutions",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/turnkey-womens-health",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Women's Health Lab Setup", item: "https://onesimulation.co.in/portfolio/turnkey-womens-health" }
    ]
  },
  '/portfolio/turnkey-allied-health': {
    title: "Allied Health Imaging Lab | One Simulation",
    description: "All-in-one console lab setup featuring SIMTOM, MYRAsim, X-ray trainers, and scanning stations.",
    ogDesc: "All-in-one console lab setup featuring SIMTOM, MYRAsim, X-ray trainers, and scanning stations.",
    keywords: ["allied health lab", "imaging simulation setup", "mri simulator setup", "ct simulator setup"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "Allied Health Imaging Lab",
      "description": "All-in-one console lab setup featuring SIMTOM, MYRAsim, X-ray trainers, and scanning stations.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Turnkey Solutions",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/turnkey-allied-health",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Allied Health Imaging Lab", item: "https://onesimulation.co.in/portfolio/turnkey-allied-health" }
    ]
  },
  '/portfolio/usg-simulator': {
    title: "AsKus - Ultrasound Simulator | One Simulation",
    description: "AsKus is an ultrasound simulation system designed for hands-on medical training in ultrasound anatomy, scanning workflow, and guided clinical procedures.",
    ogDesc: "AsKus is an ultrasound simulation system designed for hands-on medical training in ultrasound anatomy, scanning workflow, and guided clinical procedures.",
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

  '/portfolio/bulls-eye-msk': {
    title: "Bulls Eye - MSK Simulator | One Simulation",
    description: "Master musculoskeletal ultrasound interventions with Bulls Eye MSK. Realistic, repeatable simulation for accurate anatomical targeting and diagnostic confidence.",
    ogDesc: "Master musculoskeletal ultrasound interventions with Bulls Eye MSK. Realistic, repeatable simulation for accurate anatomical targeting and diagnostic confidence.",
    keywords: ["Bulls Eye MSK", "musculoskeletal ultrasound simulator", "MSK ultrasound trainer", "ultrasound guided injection training", "MSK phantom"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "One Simulation Bulls Eye - MSK Simulator",
      "description": "High-fidelity ultrasound-compatible simulator for training musculoskeletal interventions.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Individual Task Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/bulls-eye-msk",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bulls Eye - MSK", item: "https://onesimulation.co.in/portfolio/bulls-eye-msk" }
    ],
    faqs: [
      {
        question: "What is the Bulls Eye MSK simulator used for?",
        answer: "It is designed for training ultrasound-guided musculoskeletal interventions, including joint injections, nerve blocks, and soft tissue targeting."
      },
      {
        question: "Is it compatible with standard ultrasound machines?",
        answer: "Yes, Bulls Eye MSK is fully compatible with standard clinical ultrasound probes and provides realistic imaging feedback."
      }
    ]
  },
  '/portfolio/bulls-eye-breast': {
    title: "Bulls Eye - Breast Simulator | One Simulation",
    description: "Develop confidence in ultrasound-guided breast interventions through realistic simulation. Practice lesion localization, needle guidance, and biopsy techniques.",
    ogDesc: "Develop confidence in ultrasound-guided breast interventions through realistic simulation. Practice lesion localization, needle guidance, and biopsy techniques.",
    keywords: ["Bulls eye Breast", "breast intervention simulator", "breast biopsy trainer", "ultrasound breast phantom", "lesion localization training"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "One Simulation Bulls Eye - Breast Simulator",
      "description": "High-fidelity ultrasound-compatible breast intervention simulator designed for replicating realistic breast anatomy and lesion characteristics.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Individual Task Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/bulls-eye-breast",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bulls Eye - Breast", item: "https://onesimulation.co.in/portfolio/bulls-eye-breast" }
    ],
    faqs: [
      {
        question: "What procedures can be practiced on Bulls Eye Breast?",
        answer: "It supports training for ultrasound scanning, lesion identification, needle targeting, core biopsies, and fluid aspirations under ultrasound guidance."
      },
      {
        question: "Is the simulator compatible with standard ultrasound equipment?",
        answer: "Yes, it is fully compatible with standard clinical ultrasound probes, providing realistic tissue echogenicity and imaging feedback."
      }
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
    ogDesc: "Master ultrasound-guided thyroid biopsy and fine needle aspiration (FNA) with the BIOPSIM Thyroid Biopsy Simulator. High-fidelity training system for nodule identification and needle guidance.",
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
    ogDesc: "Master ultrasound-guided breast biopsy techniques with the BIOPSIM Breast Biopsy Simulator. High-fidelity phantom tissue for core needle biopsy, FNA, and lesion localization training.",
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
    ogDesc: "Advanced clinical bone marrow and core biopsy training simulation system coming soon.",
    keywords: ["bone biopsy simulator", "bone marrow biopsy trainer", "core biopsy training system"],
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalDevice",
      "name": "One Simulation Bone Biopsy Simulator",
      "description": "Advanced clinical bone marrow and core biopsy training simulation system.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Biopsy Series",
      "offers": {
        "@type": "Offer",
        "url": "https://onesimulation.co.in/portfolio/biopsy-bone",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Bone Biopsy Simulator", item: "https://onesimulation.co.in/portfolio/biopsy-bone" }
    ],
    faqs: [
      {
        question: "When will the Bone Biopsy simulator be available?",
        answer: "It is currently in final stages of development and will launch soon."
      }
    ]
  },
  '/portfolio/biopsy-prostate': {
    title: "Ultrasound-Guided Prostate Biopsy Simulator | BIOPSIM Task Trainer | One Simulation",
    description: "Master TRUS-guided prostate biopsy and 12-core systematic sampling with the BIOPSIM Prostate Biopsy Simulator. High-fidelity medical phantom for probe handling, needle guidance, and procedural accuracy.",
    ogDesc: "Master TRUS-guided prostate biopsy and 12-core systematic sampling with the BIOPSIM Prostate Biopsy Simulator. High-fidelity training system for urological procedures.",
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
    ogDesc: "Master realistic MSK ultrasound-guided injection training for accurate shoulder interventions.",
    keywords: ["Shoulder Bursal Injection Simulator", "Biceps Tendon Simulator", "Shoulder Injection Training", "MSK Ultrasound Trainer", "Subacromial Bursa Injection", "Ultrasound Guided Procedures"],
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
    ogDesc: "Master ultrasound-guided injections for the Radio Humeral Joint and Lateral Epicondyle (Tennis Elbow).",
    keywords: ["Radio Humeral Joint Simulator", "Tennis Elbow Simulator", "Lateral Epicondyle Injection Training", "MSK Ultrasound Trainer", "Elbow Injection Simulator"],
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
    ogDesc: "Master ultrasound-guided injections for the Intra-Articular and First Carpometacarpal (CMC) Joint.",
    keywords: ["CMC Joint Simulator", "Intra-Articular Injection Simulator", "Wrist Injection Training", "MSK Ultrasound Trainer", "Carpometacarpal Injection Simulator"],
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
    ogDesc: "Master ultrasound-guided knee procedures with our realistic simulator. Features high-fidelity anatomy, real-time ultrasound imaging, and needle tracking.",
    keywords: ["knee injection simulator", "knee aspiration trainer", "knee ultrasound guided", "ultrasound knee procedures", "medical simulator knee"],
    schema: {
      "@context": "https://schema.org", "@type": "MedicalDevice",
      "name": "Knee Ultrasound-Guided Procedures Simulator",
      "description": "Master ultrasound-guided knee procedures through realistic simulation, interactive learning, and precise needle guidance.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "MSK Intervention Series",
      "offers": { "@type": "Offer", "url": "https://onesimulation.co.in/portfolio/msk-knee", "priceCurrency": "INR", "availability": "https://schema.org/InStock" }
    },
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
    ogDesc: "Master ultrasound-guided ankle procedures with our realistic simulator. Features high-fidelity anatomy, real-time ultrasound imaging, and clinical applications for every specialist.",
    keywords: ["ankle injection simulator", "ankle ultrasound trainer", "ankle aspiration training", "ultrasound ankle procedures", "medical simulator ankle"],
    schema: {
      "@context": "https://schema.org", "@type": "MedicalDevice",
      "name": "Ankle Ultrasound-Guided Procedures Simulator",
      "description": "Master ultrasound-guided ankle procedures through realistic simulation, interactive learning, and precise needle guidance.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "MSK Intervention Series",
      "offers": { "@type": "Offer", "url": "https://onesimulation.co.in/portfolio/msk-ankle", "priceCurrency": "INR", "availability": "https://schema.org/InStock" }
    },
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
    ogDesc: "Master ultrasound-guided shoulder calcium barbotage & calcific tendinitis needle lavage. Practice precise hydroxyapatite deposit aspiration and rotator cuff injections.",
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
  '/portfolio/gynae-series': {
    title: "Gynae Intervention Simulation Series | GYNOCRAFT | One Simulation",
    description: "Explore the GYNOCRAFT series, premium ultrasound-compatible modules built for modern gynecology curriculum including fibroid ablation, SSG, and more.",
    ogDesc: "Master ultrasound-guided gynecological interventions with the comprehensive GYNOCRAFT simulation series.",
    keywords: ["gynae simulator", "gynecology training", "ultrasound guided gynae", "fibroid ablation simulator", "SSG simulator"],
    schema: {
      "@context": "https://schema.org", "@type": "CollectionPage",
      "name": "GYNOCRAFT: Gynecology Intervention Series",
      "description": "Premium ultrasound-compatible modules built for modern gynecology curriculum.",
      "publisher": { "@type": "Organization", "name": "One Simulation" }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/portfolio" },
      { name: "Gynae Series", item: "https://onesimulation.co.in/portfolio/gynae-series" }
    ],
    faqs: [
      { question: "What procedures can be trained?", answer: "The series covers 9 procedures including SSG, Fibroid Ablation, Cyst Aspiration, and more." },
      { question: "Are the modules ultrasound compatible?", answer: "Yes, all modules feature authentic sonographic windows." }
    ]
  },
  '/portfolio/gynae-ssg': {
    title: "Sonosalpingography (SSG) Simulator | One Simulation",
    description: "Advanced Sonosalpingography (SSG) simulator for ultrasound-guided fallopian tube patency training. Master saline infusion sonography (SIS) and catheter placement in a risk-free environment.",
    ogDesc: "Advanced Sonosalpingography (SSG) simulator for ultrasound-guided fallopian tube patency training. Master saline infusion sonography (SIS) and catheter placement.",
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
    ogDesc: "Advanced Cesarean Scar Ectopic Pregnancy (CSEP) management simulator for ultrasound-guided diagnosis and intervention training.",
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
    ogDesc: "Advanced Uterine Fibroid Ablation simulator for ultrasound-guided thermal ablation training and treatment planning.",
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
    ogDesc: "Advanced Hysteroscopy Polyp Model simulator for diagnostic hysteroscopy and endoscopic polypectomy training.",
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
    ogDesc: "Advanced Hysteroscopy Submucosal Fibroid simulator for operative hysteroscopic myomectomy and fibroid resection training.",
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
    ogDesc: "Advanced Ovarian Cyst Aspiration simulator for ultrasound-guided pelvic cyst drainage and procedural training.",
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
    ogDesc: "Advanced Adenomyosis Ablation simulator for ultrasound-guided thermal ablation and myometrial lesion targeting.",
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
    ogDesc: "Advanced USG Guided Suction Evacuation simulator for ultrasound-guided uterine aspiration and D&C procedural training.",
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
    ogDesc: "Advanced Tubo-Ovarian Abscess Drainage simulator for ultrasound-guided pelvic abscess evacuation and catheter insertion training.",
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
    ogDesc: "Advanced vascular intervention and endovascular procedure training simulation coming soon.",
    keywords: ["vascular intervention simulator", "endovascular trainer", "vascular access training"],
    schema: {
      "@context": "https://schema.org", "@type": "MedicalDevice",
      "name": "Vascular Intervention Simulator",
      "description": "Advanced vascular intervention and endovascular procedure training simulation.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "Vascular Intervention",
      "offers": { "@type": "Offer", "url": "https://onesimulation.co.in/portfolio/vascular-intervention", "priceCurrency": "INR", "availability": "https://schema.org/InStock" }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Vascular Intervention", item: "https://onesimulation.co.in/portfolio/vascular-intervention" }
    ],
    faqs: [{ question: "When will this simulator be available?", answer: "It is currently in final stages of development and will launch soon." }]
  },
  '/portfolio/simtom-expert': {
    title: "SIMTOM Expert CT Simulator | One Simulation",
    description: "Advanced SIMTOM Expert radiation-free CT simulation training module coming soon from One Simulation.",
    ogDesc: "Advanced SIMTOM Expert radiation-free CT simulation training module coming soon from One Simulation.",
    keywords: ["SIMTOM Expert", "CT simulator expert", "radiation-free CT training", "CT simulation module"],
    schema: {
      "@context": "https://schema.org", "@type": "MedicalDevice",
      "name": "SIMTOM Expert CT Simulator",
      "description": "Advanced SIMTOM Expert radiation-free CT simulation training module.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "CT Simulation Series",
      "offers": { "@type": "Offer", "url": "https://onesimulation.co.in/portfolio/simtom-expert", "priceCurrency": "INR", "availability": "https://schema.org/InStock" }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "SIMTOM Expert", item: "https://onesimulation.co.in/portfolio/simtom-expert" }
    ],
    faqs: [{ question: "When will the SIMTOM Expert be available?", answer: "It is currently in final stages of development and will launch soon." }]
  },
  '/portfolio/myra-sim-expert': {
    title: "MYRA sim Expert MRI Simulator | One Simulation",
    description: "Advanced MYRA sim Expert MRI clinical procedure simulation training module coming soon from One Simulation.",
    ogDesc: "Advanced MYRA sim Expert MRI clinical procedure simulation training module coming soon from One Simulation.",
    keywords: ["MYRA sim Expert", "MRI simulator expert", "MRI training module", "MRI simulation"],
    schema: {
      "@context": "https://schema.org", "@type": "MedicalDevice",
      "name": "MYRA sim Expert MRI Simulator",
      "description": "Advanced MYRA sim Expert MRI clinical procedure simulation training module.",
      "manufacturer": { "@type": "MedicalOrganization", "name": "One Simulation" },
      "category": "MRI Simulation Series",
      "offers": { "@type": "Offer", "url": "https://onesimulation.co.in/portfolio/myra-sim-expert", "priceCurrency": "INR", "availability": "https://schema.org/InStock" }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MYRA sim Expert", item: "https://onesimulation.co.in/portfolio/myra-sim-expert" }
    ],
    faqs: [{ question: "When will the MYRA sim Expert be available?", answer: "It is currently in final stages of development and will launch soon." }]
  },
  '/portfolio/slaas': {
    title: "SLaaS - Simulation Skill Lab-As-A-Service | One Simulation",
    description: "SLaaS™ delivers a fully-managed, continuously upgraded simulation ecosystem for medical colleges, radiology departments and hospital academies.",
    ogDesc: "SLaaS™ delivers a fully-managed, continuously upgraded simulation ecosystem for medical colleges, radiology departments and hospital academies.",
    keywords: ["SLaaS", "Simulation Skill Lab-As-A-Service", "simulation lab as a service", "medical simulation service", "managed simulation suite"],
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "SLaaS (Simulation Skill Lab-As-A-Service)",
      "description": "Fully-managed, continuously upgraded simulation ecosystem subscription for medical education.",
      "provider": {
        "@type": "MedicalOrganization",
        "name": "One Simulation"
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "SLaaS", item: "https://onesimulation.co.in/portfolio/slaas" }
    ],
    faqs: [
      {
        question: "What is SLaaS?",
        answer: "SLaaS stands for Simulation Skill Lab-As-A-Service. It delivers a fully-managed, subscription-based simulation ecosystem for medical colleges and academies."
      },
      {
        question: "What simulators are supported in SLaaS?",
        answer: "SLaaS covers major high-fidelity simulation lines including SIMTOM, MYRASIM, XAVA, and ASKUS under a managed system."
      }
    ]
  },
  '/portfolio/msk-intervention': {
    title: "MSK Inject Upper Limb Ultrasound Trainer | One Simulation",
    description: "Next-gen musculoskeletal ultrasound injection simulator. Elevates shoulder, elbow, and wrist landmark needle training competency for clinicians.",
    ogDesc: "Next-gen musculoskeletal ultrasound injection simulator for upper limb landmark needle training.",
    keywords: ["MSK injection simulator", "musculoskeletal ultrasound trainer", "shoulder joint injection phantom", "elbow joint injection trainer", "wrist needle insertion model", "rheumatology injection training", "sports medicine injection mannequin", "Msk intervention", "Interventional radiology simulation", "Interventional radiology simulator", "Interventional radiology simulation training", "Interventional radiology workshop", "Interventional radiology simulators India"],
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
  '/portfolio/meera-simulator': {
    title: "MEERA Robotic Surgical Simulation Trainer | One Simulation",
    description: "Surgical training robotics simulation system. Master advanced laparoscopy and automated medical procedures under high-fidelity feedback.",
    ogDesc: "Surgical training robotics simulation system. Master advanced laparoscopy.",
    keywords: ["robotic surgery simulator", "MEERA robotic trainer", "laparoscopy surgical simulator", "robotic surgical console training", "minimally invasive surgery model", "IRIA MEERA robot simulator", "IRIA robotic imaging conference"],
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
      }
    },
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MEERA Simulator", item: "https://onesimulation.co.in/portfolio/meera-simulator" }
    ],
    faqs: [
      {
        question: "How does the MEERA robotic surgical simulator help surgeons?",
        answer: "It provides high-fidelity tactile feedback and console control mappings to master advanced laparoscopy, suturing, and instrument manipulation."
      }
    ]
  },
  '/site-analytics': {
    title: "Site Analytics Dashboard | One Simulation",
    description: "Secure, internal site analytics logging dashboard displaying real-time visitor metrics, popular paths, and tracking duration logs.",
    ogDesc: "Secure, internal site analytics logging dashboard displaying real-time visitor metrics.",
    keywords: ["site analytics dashboard", "internal visitor metrics", "ONE simulation telemetry"]
  },
  '/admin': {
    title: "Admin Portal | One Simulation",
    description: "Secure administrator portal for configuring platform variables, synching default coupon codes, and checking server logistics logs.",
    ogDesc: "Secure administrator portal for configuring platform variables and logs.",
    keywords: ["admin portal", "ONE simulation backend control", "coupon configuration manager"]
  },
  '/portfolio': {
    title: "Product Portfolio Catalogue | Medical Simulators | One Simulation",
    description: "Browse our full portfolio of advanced clinical simulators. Designed for maternal-fetal medicine, CT scanning, ultrasound guidance, dermatology, and nursing skills labs.",
    ogDesc: "Browse our full portfolio of advanced clinical simulators.",
    keywords: ["medical simulator catalogue", "fetal therapy skills lab", "clinical simulators list", "radiology phantoms"]
  },
  '/insights': {
    title: "Insights & Industry Blogs | One Simulation",
    description: "Stay updated with the latest in healthcare education, clinical simulation studies, and simulator technology advancements.",
    ogDesc: "Stay updated with the latest in healthcare education and clinical simulation studies.",
    keywords: ["medical simulation insights", "clinical training blogs", "ultrasound education articles"]
  },
  '/insights/partner-with-us': {
    title: "Partner & Collaborate with Us | One Simulation",
    description: "Collab with our engineering and clinical teams to build, customize, or distribute next-generation medical simulators globally.",
    ogDesc: "Collab with our engineering and clinical teams to build, customize, or distribute medical simulators.",
    keywords: ["partner with one simulation", "medical distributor opportunities", "custom simulator manufacturing"]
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
  '/portfolio/biopsy-series': {
    title: "Biopsy Clinical Training Series | One Simulation",
    description: "Experience precision and confidence in image-guided biopsy procedures. Explore our BIOPSIM series providing hyper-realistic ultrasound-guided training models.",
    ogDesc: "Experience precision and confidence in image-guided biopsy procedures. Explore our BIOPSIM series providing hyper-realistic ultrasound-guided training models.",
    keywords: ["biopsy series", "biopsy simulator", "clinical biopsy training", "ultrasound guided biopsy", "BIOPSIM", "medical biopsy model"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Biopsy Series", item: "https://onesimulation.co.in/portfolio/biopsy-series" }
    ]
  },
  '/portfolio/msk-series': {
    title: "MSK Intervention Clinical Training Series | One Simulation",
    description: "Master musculoskeletal interventions with ultra-realistic simulation models. Perfect your ultrasound-guided injection and aspiration techniques.",
    ogDesc: "Master musculoskeletal interventions with ultra-realistic simulation models. Perfect your ultrasound-guided injection and aspiration techniques.",
    keywords: ["MSK series", "MSK simulator", "musculoskeletal clinical training", "ultrasound guided MSK", "medical MSK model", "joint injection simulator"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "MSK Series", item: "https://onesimulation.co.in/portfolio/msk-series" }
    ]
  },
  '/portfolio/individual-task-series': {
    title: "Individual Task Clinical Training Series | One Simulation",
    description: "Master needle guidance and individual task procedures with the Bull's Eye series simulators designed to build precision and confidence.",
    ogDesc: "Master needle guidance and individual task procedures with the Bull's Eye series simulators designed to build precision and confidence.",
    keywords: ["individual task series", "bull's eye simulator", "needle guidance training", "clinical skills training", "ultrasound guided procedures"],
    breadcrumbs: [
      { name: "Home", item: "https://onesimulation.co.in/" },
      { name: "Portfolio", item: "https://onesimulation.co.in/product-list" },
      { name: "Individual Task Series", item: "https://onesimulation.co.in/portfolio/individual-task-series" }
    ]
  }
};

export default function AnalyticsTracker() {
  const location = useLocation();
  const currentRef = useRef(null);

  const normalizedPathname = location.pathname.length > 1 && location.pathname.endsWith('/')
    ? location.pathname.slice(0, -1)
    : location.pathname;

  useEffect(() => {
    // Dynamic media and image sweeps
    applyDynamicMediaSEO(normalizedPathname);
    setTimeout(() => applyDynamicMediaSEO(normalizedPathname), 300);
    setTimeout(() => applyDynamicMediaSEO(normalizedPathname), 1000);

    if (!apiUrl) return;

    const visitorId = storageId(localStorage, VISITOR_KEY);
    const sessionId = storageId(sessionStorage, SESSION_KEY);
    const entry = readEntryMeta();

    const flush = (prev) => {
      if (!prev) return;
      const duration = Math.min(Math.max(0, Date.now() - prev.startedAt), 172800000);
      postJson('/api/analytics/page-end', { viewUuid: prev.viewUuid, durationMs: duration });
    };

    const path = `${location.pathname}${location.search || ''}`;
    const seoInfo = ROUTE_SEO[normalizedPathname] || {
      title: "Medical Simulation & Clinical Training | One Simulation",
    };
    const pageTitle = seoInfo.title;

    const prev = currentRef.current;
    flush(prev);

    if (normalizedPathname === '/admin' || normalizedPathname === '/site-analytics') {
      currentRef.current = null;
      return;
    }

    const viewUuid = crypto.randomUUID();
    currentRef.current = { viewUuid, startedAt: Date.now(), path };

    postJson('/api/analytics/page-start', {
      viewUuid,
      sessionId,
      visitorId,
      path,
      pageTitle,
      referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
      entryReferrer: entry.entry_referrer || '',
      utm_source: entry.utm_source || null,
      utm_medium: entry.utm_medium || null,
      utm_campaign: entry.utm_campaign || null,
    });

    const onPageHide = () => {
      const cur = currentRef.current;
      if (!cur || cur.path !== path) return;
      const duration = Math.min(Math.max(0, Date.now() - cur.startedAt), 172800000);
      sendPageEndBeacon(cur.viewUuid, duration);
    };
    window.addEventListener('pagehide', onPageHide);

    return () => {
      window.removeEventListener('pagehide', onPageHide);
      const cur = currentRef.current;
      if (cur && cur.path === path) {
        flush(cur);
        currentRef.current = null;
      }
    };
  }, [location.pathname, location.search]);

  // Read current SEO settings to pass to our reusable component
  const seo = ROUTE_SEO[normalizedPathname] || {
    title: "Medical Simulation & Clinical Training | One Simulation",
    description: "Advanced healthcare simulators designed for medical universities and hospitals. Replicate clinical realism to elevate trainee outcomes.",
    ogDesc: "Advanced medical simulators for healthcare universities. Replicate clinical realism to elevate trainee outcomes.",
    keywords: ["medical simulator", "healthcare simulation", "clinical training", "ultrasound simulator", "medical residency training", "skills lab"]
  };

  return (
    <SEO
      title={seo.title}
      description={seo.description}
      ogDesc={seo.ogDesc}
      schema={seo.schema}
      breadcrumbs={seo.breadcrumbs}
      faqs={seo.faqs}
      keywords={seo.keywords}
    />
  );
}
