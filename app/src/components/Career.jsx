import React, { useState } from "react";
// import fineArtIntern from "../assets/Career/fine-art-intern.webp";
// import aiIntern from "../assets/Career/ai-intern.webp";
// import saleBdeIntern from "../assets/Career/sale-bde.webp";
// import digitalMarketingIntern from "../assets/Career/digital-marketting-intern.webp";
// import careerPlaceholder from "../assets/Career/FrontImage-1.webp";
// import cornerstoneJsImage from "../assets/Career/cornerstone_Js_career.png";
// import videoEditorImage from "../assets/Career/VideoEditor_career.jpg";
// import salesTelecallerImage from "../assets/Career/sales_telecaller_career.jpeg";
import graphicDesignerVideoEditorImage from "../assets/Career/graphic_designer_video_editor.jpg";
import digitalMarketingInternPPOImage from "../assets/Career/digital_marketing_intern_ppo.jpg";
import roboticsEngineerImage from "../assets/Career/Robotics Engineer.jpg";
import electricalEngineerImage from "../assets/Career/Electrical Engineer.png";
import industrialDesignerImage from "../assets/Career/Industrial Designer.jpeg";
import threeDModelerImage from "../assets/Career/3D Modeler.jpg";
import siliconArtistImage from "../assets/Career/Silicon Artist.jpg";
import salesSpecialistImage from "../assets/Career/Sales Spacialist.webp";
const apiUrl = import.meta.env.VITE_API_URL;

const Career = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showJDPage, setShowJDPage] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resume: null
  });

  // Job Descriptions and Responsibilities
  const jobDescriptions = {
    /*
        "Sales Telecaller": {
          description: "We are looking for an energetic Sales Telecaller to connect with potential clients and drive business growth through effective communication.",
          responsibilities: [
            "Make outbound calls to potential clients and follow up on leads",
            "Build and maintain relationships with customers",
            "Understand customer needs and present appropriate solutions",
            "Achieve sales targets and KPIs",
            "Maintain accurate records of all interactions in CRM system",
            "Collaborate with the sales team to improve strategies",
            "Handle customer objections and provide solutions"
          ],
          requirements: [
            "Excellent communication and interpersonal skills",
            "Previous experience in telecalling or sales preferred",
            "Ability to work in a target-driven environment",
            "Good listening skills and customer service orientation",
            "Proficiency in English and Hindi",
            "Basic computer skills and CRM knowledge"
          ]
        },
    */
/*
    "Video Editor": {
      description: "We are seeking a creative Video Editor to produce engaging visual content that showcases our medical simulation products and training materials.",
      responsibilities: [
        "Edit and produce high-quality video content for marketing and training purposes",
        "Work with raw footage to create compelling narratives",
        "Add graphics, animations, and special effects as needed",
        "Collaborate with the content team to understand project requirements",
        "Ensure videos meet brand guidelines and quality standards",
        "Manage video assets and maintain organized file structures",
        "Stay updated with latest video editing trends and techniques"
      ],
      requirements: [
        "Proficiency in video editing software (Adobe Premiere Pro, After Effects, Final Cut Pro)",
        "Strong understanding of video production workflows",
        "Creative eye for visual storytelling",
        "Experience with motion graphics and animation",
        "Ability to work under tight deadlines",
        "Portfolio demonstrating video editing skills"
      ]
    },
*/
    /*
        "3D Graphic Modelling Artist": {
          description: "We are looking for a skilled 3D Graphic Modelling Artist to create detailed anatomical models and medical simulation assets.",
          responsibilities: [
            "Create high-quality 3D models of anatomical structures",
            "Develop textures and materials for realistic rendering",
            "Collaborate with medical professionals to ensure accuracy",
            "Optimize models for real-time simulation applications",
            "Work with the development team to integrate 3D assets",
            "Maintain consistency in style and quality across projects",
            "Stay updated with latest 3D modeling techniques and tools"
          ],
          requirements: [
            "Proficiency in 3D modeling software (Blender, Maya, 3ds Max, ZBrush)",
            "Strong understanding of anatomy and medical terminology",
            "Experience with texture painting and UV mapping",
            "Knowledge of real-time rendering pipelines",
            "Portfolio demonstrating 3D modeling skills",
            "Attention to detail and accuracy"
          ]
        },
        "Cornerstone.js Developer": {
          description: "We are looking for a skilled Cornerstone.js Developer to build medical imaging solutions and DICOM viewers for our simulation platforms.",
          responsibilities: [
            "Develop and maintain DICOM image viewers using Cornerstone.js",
            "Implement medical imaging features and tools",
            "Optimize performance for large medical image datasets",
            "Collaborate with medical professionals to understand requirements",
            "Integrate imaging solutions with existing simulation platforms",
            "Write clean, maintainable, and well-documented code",
            "Participate in code reviews and team discussions"
          ],
          requirements: [
            "Strong proficiency in JavaScript and TypeScript",
            "Experience with Cornerstone.js or similar medical imaging libraries",
            "Understanding of DICOM standards and medical imaging",
            "Knowledge of web technologies (HTML5, CSS3, React)",
            "Experience with version control (Git)",
            "Problem-solving skills and attention to detail"
          ]
        },
        "Fine Arts Internship": {
          description: "We are seeking a passionate and talented Sculpture Artist Intern to join our team.",
          responsibilities: [
            "Assist in creating detailed anatomical sculptures and models",
            "Work with various materials and techniques",
            "Collaborate with the design team on projects",
            "Learn and apply medical anatomy knowledge to artwork",
            "Participate in team meetings and creative discussions",
            "Maintain organized workspace and materials"
          ],
          requirements: [
            "Pursuing or completed degree in Fine Arts or related field",
            "Portfolio demonstrating sculpture and artistic skills",
            "Interest in medical/anatomical art",
            "Willingness to learn and adapt",
            "Good communication and teamwork skills"
          ]
        },
        "AI Internship": {
          description: "We are seeking a motivated and talented Artificial Intelligence Intern to join our team.",
          responsibilities: [
            "Assist in developing AI models for medical simulation",
            "Work on data preprocessing and analysis",
            "Collaborate with the development team on ML projects",
            "Research and implement latest AI/ML techniques",
            "Participate in model training and evaluation",
            "Document research findings and methodologies"
          ],
          requirements: [
            "Pursuing or completed degree in Computer Science, AI, or related field",
            "Basic knowledge of machine learning and deep learning",
            "Programming skills in Python",
            "Familiarity with ML frameworks (TensorFlow, PyTorch)",
            "Strong analytical and problem-solving skills",
            "Eagerness to learn and contribute"
          ]
        },
        "Sales/BDE Internship": {
          description: "We are seeking an enthusiastic and results-driven Sales/BDE Intern to support our business efforts.",
          responsibilities: [
            "Assist in identifying and reaching out to potential clients",
            "Support the sales team in lead generation activities",
            "Help maintain CRM database and client records",
            "Participate in sales meetings and presentations",
            "Research market trends and competitor analysis",
            "Assist in preparing sales materials and proposals"
          ],
          requirements: [
            "Pursuing or completed degree in Business, Marketing, or related field",
            "Strong communication and interpersonal skills",
            "Enthusiasm for sales and business development",
            "Basic knowledge of CRM tools",
            "Ability to work in a team environment",
            "Self-motivated and goal-oriented"
          ]
        },
    */
/*
    "Digital Marketing Intern": {
      description: "We are seeking a passionate and talented Digital Marketing Intern to join our team.",
      responsibilities: [
        "Assist in creating and managing social media content",
        "Help with SEO optimization and content creation",
        "Support email marketing campaigns",
        "Analyze marketing metrics and prepare reports",
        "Research industry trends and competitor strategies",
        "Assist in organizing marketing events and campaigns"
      ],
      requirements: [
        "Pursuing or completed degree in Marketing, Communications, or related field",
        "Basic knowledge of digital marketing tools and platforms",
        "Strong written and verbal communication skills",
        "Familiarity with social media platforms",
        "Creative thinking and content creation skills",
        "Willingness to learn and adapt"
      ]
    },
*/
    "Graphic Designer & Video Editor Intern (with Pre-Placement Offer)": {
      description: "About ONE Simulation: ONE Simulation builds medical and healthcare simulation solutions that help doctors, nurses and medical students practise clinical skills safely before they work on real patients. Our portfolio includes skill trainers and simulators such as the Bull's Eye Simulator, Fetal Therapy Skill Lab, Radiation-Free CT Simulator and Suture MIMIX Pad, used by medical colleges, hospitals, nursing and paramedical institutes. We are a fast-growing startup in the healthcare simulation and EdTech space, which means interns get real responsibility, direct exposure to the founders, and a clear path to a full-time role. About the Role: We are looking for a creative Graphic Designer & Video Editor Intern to bring the ONE Simulation brand to life. You will design graphics and edit videos that drive direct sales on our website and build brand recognition among doctors, medical students, educators and institutions. You will work closely with the digital marketing and sales teams to turn product features, demos and customer stories into content that people stop, watch and act on. Interns who consistently meet their targets will be offered a full-time position through a Pre-Placement Offer (PPO). Role: Graphic Designer & Video Editor Intern – Brand & Marketing Creatives. Location: Noida (on-site). Duration: 6 months, leading to a Pre-Placement Offer (PPO). Stipend: ₹5,000 – ₹10,000 per month + performance incentives. Eligibility: Final-semester students or fresh graduates (BBA / MBA, BFA / B.Des, Multimedia, Animation, Mass Communication or similar). Role type: Target-based (creative output, quality and campaign performance).",
      responsibilities: [
        "Design social media posts, carousels, stories and ad creatives for Instagram, LinkedIn, Facebook and YouTube",
        "Create website banners, landing page visuals and product images that support direct online sales",
        "Design brochures, product catalogues, flyers, posters and standees for conferences, workshops and exhibitions",
        "Prepare sales presentations, proposal decks and email newsletter templates",
        "Maintain and grow the ONE Simulation brand identity: logo use, colours, typography and templates",
        "Shoot (with phone or camera) and edit product demo videos, tutorials and \"how it works\" explainers",
        "Create short-form reels and YouTube Shorts for brand awareness and online sales",
        "Edit customer testimonials, doctor and educator reviews, and event highlight videos",
        "Add motion graphics, subtitles, music, voice-overs and product callouts",
        "Produce video ad creatives for Meta, Google and YouTube campaigns",
        "Work with the digital marketing team on the monthly content calendar and campaign launches",
        "Support the sales team with product visuals, demo videos and pitch material",
        "Keep an organised library of design and video assets",
        "Track which creatives perform best and use that data to improve future work",
        "Targets & Performance: Number of graphics, reels and videos delivered per week / month, on time",
        "Targets & Performance: Engagement, views and click-through rates on published creatives",
        "Targets & Performance: Performance of ad creatives (leads and direct website sales generated)",
        "Targets & Performance: Quality and brand consistency, as reviewed by the team. Performance against these targets is reviewed regularly and is the primary basis for incentives and the PPO decision."
      ],
      requirements: [
        "Final-semester students or fresh passouts (2025 / 2026 batch) in BBA / MBA, BFA / B.Des, Multimedia, Animation, Mass Communication or a related field",
        "Hands-on skills in graphic design tools such as Adobe Photoshop, Illustrator and Canva",
        "Hands-on skills in video editing tools such as Adobe Premiere Pro, After Effects, CapCut or DaVinci Resolve",
        "A good eye for layout, typography, colour and storytelling",
        "Understanding of social media formats and trends (reels, shorts, carousels)",
        "Able to take feedback, work to deadlines and handle several projects at once",
        "Basic photography or video shooting skills are a plus",
        "Experience creating content for EdTech, healthcare or product brands is a plus",
        "A portfolio of design and video work is mandatory",
        "What You Get: Monthly stipend: ₹5,000 – ₹10,000, based on profile and performance",
        "What You Get: Incentives: performance-linked incentives on top of the stipend",
        "What You Get: Pre-Placement Offer (PPO): full-time role for interns who meet their targets",
        "What You Get: Real brand and campaign work in the healthcare simulation and EdTech industry, direct mentorship from the founding team, internship certificate and letter of recommendation (on successful completion)",
        "Selection Process: 1. CV and portfolio shortlisting, 2. Telephonic screening, 3. Design and video assignment, 4. Final interview with the founding team",
        "How to Apply: Send your CV and portfolio link to hr@onesimulation.co.in with the subject line 'Application – Graphic Designer & Video Editor Intern (PPO)', or apply through our careers page."
      ]
    },
    "Digital Marketing Intern (with Pre-Placement Offer)": {
      description: "About ONE Simulation: ONE Simulation builds medical and healthcare simulation solutions that help doctors, nurses and medical students practise clinical skills safely before they work on real patients. Our portfolio includes skill trainers and simulators such as the Bull's Eye Simulator, Fetal Therapy Skill Lab, Radiation-Free CT Simulator and Suture MIMIX Pad, used by medical colleges, hospitals, nursing and paramedical institutes. We are a fast-growing startup in the healthcare simulation and EdTech space, which means interns get real responsibility, direct exposure to the founders, and a clear path to a full-time role. About the Role: We are looking for a creative, data-driven Digital Marketing Intern to drive online sales and build the ONE Simulation brand among doctors, medical students, educators and institutions. You will plan and run campaigns across social media, search, email and marketplaces, generate qualified leads for the sales team, and grow orders from our website and online channels. Interns who consistently meet their targets will be offered a full-time position through a Pre-Placement Offer (PPO). Role: Digital Marketing Intern – Online Sales & Brand Marketing. Location: Noida (on-site). Duration: 6 months, leading to a Pre-Placement Offer (PPO). Stipend: ₹5,000 – ₹10,000 per month + performance incentives. Eligibility: BBA / MBA – final-semester students or fresh graduates. Role type: Target-based (leads, online sales and brand growth).",
      responsibilities: [
        "Online sales & lead generation: Plan and run performance campaigns on Meta (Facebook / Instagram), Google Ads and LinkedIn to generate leads and online orders",
        "Online sales & lead generation: Drive traffic, conversions and direct sales on the ONE Simulation website and product pages",
        "Online sales & lead generation: Build and manage email and WhatsApp campaigns to nurture leads and promote offers, launches and workshops",
        "Online sales & lead generation: Work closely with the sales team to hand over qualified leads and track them through to closure",
        "Online sales & lead generation: Optimise landing pages, ad creatives and budgets based on performance data",
        "Brand marketing & content: Manage ONE Simulation's social media handles (Instagram, LinkedIn, YouTube, Facebook) and grow followers and engagement",
        "Brand marketing & content: Create content such as product reels, demo videos, carousels, blogs, case studies and testimonials",
        "Brand marketing & content: Promote ONE Simulation at medical conferences, workshops and webinars, before, during and after each event",
        "Brand marketing & content: Support SEO: keyword research, on-page optimisation, blog content and Google Business profile",
        "Brand marketing & content: Collaborate with doctors, medical educators and student influencers for product reviews and brand partnerships",
        "Brand marketing & content: Keep the brand voice and visual identity consistent across all channels",
        "Analytics & reporting: Track campaign performance using Google Analytics, Meta Ads Manager and other tools",
        "Analytics & reporting: Share weekly reports on leads, cost per lead, conversions, online revenue and engagement",
        "Analytics & reporting: Research competitors and market trends in healthcare simulation and EdTech",
        "Targets & Performance: Number of qualified leads generated",
        "Targets & Performance: Direct orders and revenue from the ONE Simulation website",
        "Targets & Performance: Cost per lead and return on ad spend",
        "Targets & Performance: Growth in followers, engagement and website traffic. Performance against these targets is reviewed regularly and is the primary basis for incentives and the PPO decision."
      ],
      requirements: [
        "BBA or MBA students in their last semester, or fresh passouts (2025 / 2026 batch)",
        "Specialisation in Marketing / Digital Marketing preferred",
        "Working knowledge of social media platforms and how paid ads work (Meta, Google, LinkedIn)",
        "Good writing skills in English; Hindi is a plus",
        "Basic design and video editing skills (Canva, CapCut or similar)",
        "Comfortable with numbers: able to read campaign data and make decisions from it",
        "Creative, self-driven and comfortable working with targets",
        "Certifications in Google Ads, Google Analytics or Meta Blueprint are a plus",
        "Prior internship or freelance work in digital marketing (especially EdTech or healthcare) is a plus",
        "A portfolio of pages, campaigns or content you have managed is a strong plus",
        "What You Get: Monthly stipend: ₹5,000 – ₹10,000, based on profile and performance",
        "What You Get: Incentives: performance-linked incentives on leads and online sales, on top of the stipend",
        "What You Get: Pre-Placement Offer (PPO): full-time role for interns who meet their targets",
        "What You Get: Hands-on experience running real budgets and campaigns in the healthcare simulation and EdTech industry, direct mentorship from the founding team, internship certificate and letter of recommendation (on successful completion)",
        "Selection Process: 1. Application / CV and portfolio shortlisting, 2. Telephonic screening, 3. Short assignment, 4. Final interview with the founding team",
        "How to Apply: Send your CV (and portfolio, if any) to hr@onesimulation.co.in with the subject line 'Application – Digital Marketing Intern (PPO)', or apply through our careers page."
      ]
    },
    "Sales Intern (with Pre-Placement Offer)": {
      description: "About ONE Simulation: ONE Simulation builds medical and healthcare simulation solutions that help doctors, nurses and medical students practise clinical skills safely before they work on real patients. Our portfolio includes skill trainers and simulators such as the Bull's Eye Simulator, Fetal Therapy Skill Lab, Radiation-Free CT Simulator and Suture MIMIX Pad, used by medical colleges, hospitals, nursing and paramedical institutes. We are a fast-growing startup, which means interns get real responsibility, direct exposure to the founders, and a clear path to a full-time role. About the Role: We are looking for driven, target-oriented Sales Interns who want to start their career in B2B / institutional sales in the healthcare simulation and EdTech space. You will own a set of monthly targets, reach out to prospective institutions, demo our products and help close deals. Interns who consistently meet their targets will be offered a full-time position through a Pre-Placement Offer (PPO). Role: Sales Intern – Healthcare Simulation & EdTech. Location: Noida (on-site, with field visits). Duration: 6 months, leading to a Pre-Placement Offer (PPO). Stipend: ₹5,000 – ₹10,000 per month + performance incentives. Eligibility: BBA / MBA – final-semester students or fresh graduates. Role type: Target-based sales.",
      responsibilities: [
        "Identify and generate leads among medical colleges, hospitals, nursing schools, skill labs and training centres",
        "Reach out to prospects through calls, email, LinkedIn and WhatsApp, and fix meetings with decision-makers (Deans, HODs, Medical Education Units, procurement teams)",
        "Present and demonstrate ONE Simulation products, online and in person",
        "Understand each institution's training needs and recommend the right simulators or skill-lab setups",
        "Prepare quotations and follow up through to order closure and payment",
        "Achieve weekly and monthly targets for calls, meetings, demos and revenue",
        "Maintain accurate records of leads, follow-ups and pipeline in the CRM / tracker",
        "Support the team at medical conferences, workshops and exhibitions",
        "Share market feedback, competitor information and customer insights with the team",
        "Targets & Performance: Number of qualified leads generated",
        "Targets & Performance: Number of meetings / product demos conducted",
        "Targets & Performance: Orders closed and revenue achieved. Performance against these targets is reviewed regularly and is the primary basis for incentives and the PPO decision."
      ],
      requirements: [
        "BBA or MBA students in their last semester, or fresh passouts (2025 / 2026 batch)",
        "Specialisation in Marketing / Sales preferred, but not mandatory",
        "Excellent spoken and written communication in English and Hindi",
        "Confident on calls and comfortable meeting senior professionals",
        "Self-motivated, persistent and comfortable working with targets",
        "Willing to travel locally for client meetings and events",
        "Basic proficiency in MS Excel / Google Sheets and email",
        "Interest in healthcare, medical education or technology is a plus",
        "Prior internship in sales (especially EdTech sales), business development or marketing is a plus",
        "What You Get: Monthly stipend: ₹5,000 – ₹10,000, based on profile and performance",
        "What You Get: Incentives: attractive, uncapped performance-linked incentives on top of the stipend",
        "What You Get: Pre-Placement Offer (PPO): full-time role for interns who meet their targets",
        "What You Get: Hands-on training in B2B / institutional sales and the healthcare simulation and EdTech industry, direct mentorship from the founding team, internship certificate and letter of recommendation (on successful completion), exposure to medical conferences, events and senior healthcare stakeholders",
        "Selection Process: 1. Application / CV shortlisting, 2. Telephonic screening, 3. Sales role-play or short assignment, 4. Final interview with the founding team",
        "How to Apply: Send your CV to hr@onesimulation.co.in with the subject line 'Application – Sales Intern (PPO)', or apply through our careers page."
      ]
    },
    "Robotics Engineer Intern – Humanoid Robotics": {
      description: "At ONE Simulation, we are building next-generation healthcare simulation technologies, medical training platforms, AI-powered learning systems, and advanced robotics solutions. We are now expanding into Humanoid Robotics and are looking for passionate young engineers who want to build real robots from the ground up. This is an opportunity to work on the complete humanoid robot development lifecycle—from mechanical assembly and electronics integration to embedded systems, AI, computer vision, and autonomous behaviors. Role Overview: We are seeking a highly motivated Robotics Engineer (Fresher) who is passionate about robotics, AI, automation, and innovation. The selected candidate will work directly with our engineering team to design, assemble, program, test, and improve humanoid robotic systems. If you spend your free time building robots, experimenting with Arduino/ESP32, coding autonomous systems, or exploring AI and computer vision, we would love to meet you.",
      responsibilities: [
        "Assist in designing and building humanoid robotic systems.",
        "Integrate sensors, actuators, servo motors, and control systems.",
        "Assemble mechanical and electronic components of robots.",
        "Develop and test robotic prototypes.",
        "Work with Arduino, ESP32, Raspberry Pi, STM32, and other microcontrollers.",
        "Interface sensors such as IMU, Force sensors, Hall sensors, Encoders, Cameras, LiDAR, Ultrasonic sensors.",
        "Troubleshoot electrical and communication systems.",
        "Develop software in Python and C/C++.",
        "Implement robot motion control algorithms.",
        "Work on gait generation, balance control, and navigation.",
        "Debug and optimize robotic systems.",
        "Assist in integrating AI models into robotic systems.",
        "Develop vision-based object detection and tracking applications.",
        "Work with OpenCV and machine learning frameworks.",
        "Explore Human-Robot Interaction (HRI) applications.",
        "Perform hardware and software testing.",
        "Identify and resolve system issues.",
        "Document development processes and experimental results."
      ],
      requirements: [
        "B.Tech/B.E. in Robotics Engineering, Mechatronics, Electronics & Communication, Electrical Engineering, Mechanical Engineering, Computer Science, or AI & Robotics (Final-year students with strong projects may also apply).",
        "Basic understanding of Robotics and Automation.",
        "Knowledge of Arduino, ESP32, Raspberry Pi, or similar platforms.",
        "Programming in Python and/or C++.",
        "Understanding of electronics and circuit design.",
        "Familiarity with sensors, motors, and actuators.",
        "Basic mechanical assembly skills.",
        "Passion for building robots and a hands-on maker mentality.",
        "Strong problem-solving mindset, curiosity and willingness to learn.",
        "Ability to work in a fast-paced startup environment with a self-driven and solution-oriented attitude.",
        "[Bonus] Built your own robot or automation project.",
        "[Bonus] Participated in robotics competitions.",
        "[Bonus] Experience with drone, autonomous vehicle, or robotic arm projects.",
        "[Bonus] GitHub portfolio showcasing robotics projects.",
        "[Bonus] Experience with ROS, SLAM, Computer Vision, or Reinforcement Learning."
      ]
    },
    "Electrical Engineer / Electronics Technician Intern (Micro-Soldering & Robotics Assembly)": {
      description: "At ONE Simulation, we develop advanced healthcare simulation systems, medical training technologies, AI-enabled learning platforms, and next-generation robotics solutions. As we expand our robotics division, we are seeking skilled technicians and engineers who excel in precision electronics assembly and micro-soldering. We are looking for a highly skilled Electrical Engineer / Electronics Technician with hands-on experience in micro-soldering, PCB assembly, nano-scale electrical connections, wiring harness fabrication, and electronics integration. The ideal candidate should be comfortable working with delicate electronic components, sensors, controllers, and embedded systems used in advanced robotic and simulation products.",
      responsibilities: [
        "Assemble electronic systems for robotics and simulation products.",
        "Perform precision soldering of PCBs, connectors, wires, sensors, and electronic modules.",
        "Create and maintain wiring harnesses and cable assemblies.",
        "Integrate sensors, motors, actuators, power systems, and controllers.",
        "Perform fine-pitch soldering and rework of SMD components.",
        "Handle micro-connectors, flex cables, and miniature electronic assemblies.",
        "Repair damaged PCB traces and electrical connections.",
        "Work with microscopes and precision tools for nano and micro-scale assembly.",
        "Diagnose electrical and electronic faults.",
        "Use multimeters, oscilloscopes, power supplies, and testing equipment.",
        "Verify functionality of assembled systems.",
        "Conduct quality checks and validation testing.",
        "Support integration of Arduino, ESP32, Raspberry Pi, STM32, Sensors and actuators.",
        "Assist engineers during prototyping and product development.",
        "Participate in robot assembly and testing activities."
      ],
      requirements: [
        "Diploma / ITI / B.Tech / B.E. (Electrical, Electronics, Mechatronics, Instrumentation).",
        "Must have excellent soldering and de-soldering skills.",
        "Experience with SMD and through-hole components.",
        "Ability to work with miniature connectors and fine wiring.",
        "PCB assembly and rework experience.",
        "Understanding of electronic circuits and schematics.",
        "Experience using multimeters and electrical testing tools.",
        "[Preferred] Experience with robotics or automation systems.",
        "[Preferred] Knowledge of Arduino, ESP32, or Raspberry Pi.",
        "[Preferred] Wire crimping and harness manufacturing.",
        "[Preferred] Experience with battery management systems.",
        "[Preferred] Familiarity with 3D-printed enclosures and prototype development.",
        "Hands-on maker mindset with strong attention to detail.",
        "Ability to work with very small components and connectors.",
        "Passionate about electronics, robotics, and product development.",
        "Comfortable working in a startup environment as a problem solver with a quality-focused approach."
      ]
    },
    "Industrial Designer Intern": {
      description: "We are looking for a creative and detail-oriented Industrial Designer to develop innovative product designs from concept to production. The role involves translating user needs and technical requirements into functional, aesthetic, and manufacturable designs. Opportunity to work on cutting-edge product innovations in a collaborative and hands-on design environment with exposure to end-to-end product development.",
      responsibilities: [
        "Generate innovative product concepts based on user needs and business goals.",
        "Create sketches, mood boards, and design concepts.",
        "Conduct research on materials, trends, and usability.",
        "Develop 3D models using CAD tools (SolidWorks, Fusion 360, Rhino, etc.).",
        "Create physical prototypes using 3D printing, silicone, or other materials.",
        "Iterate designs based on testing and feedback.",
        "Understand user workflows and ergonomic requirements, applying human-centered design principles.",
        "Ensure usability, safety, and comfort in product interaction.",
        "Work closely with mechanical, electronics, and manufacturing teams.",
        "Ensure designs are feasible for production and optimize designs for cost, durability, and scalability.",
        "Conduct usability testing and validation studies.",
        "Identify design issues and implement improvements.",
        "Ensure compliance with industry standards (if applicable).",
        "Prepare detailed design specifications and technical drawings.",
        "Maintain version control of design files and support product handover to production teams."
      ],
      requirements: [
        "Bachelor’s degree in Industrial Design / Product Design / Mechanical Design.",
        "2–5 years of experience in product or industrial design.",
        "Proficiency in CAD software (SolidWorks, Fusion 360, Rhino, etc.).",
        "Strong visualization and sketching skills.",
        "Knowledge of materials (plastics, silicone, metals, composites).",
        "Understanding of manufacturing processes (injection molding, CNC, casting).",
        "[Preferred] Experience in medical simulation / healthcare products.",
        "[Preferred] Knowledge of prototyping techniques (3D printing, molding, fabrication).",
        "[Preferred] Basic understanding of electronics integration.",
        "[Preferred] Experience with UI/UX for physical products.",
        "Creative thinking and problem-solving.",
        "Attention to detail, strong communication and teamwork.",
        "Ability to work in a fast-paced, iterative environment."
      ]
    },
    "3D Modeler Intern – Human Anatomy & Immersive Technologies": {
      description: "We are seeking an exceptionally skilled 3D Modeler with a deep understanding of human anatomy to join our immersive technology team. You will be responsible for building highly accurate, medical-grade 3D anatomical models and optimizing them for real-time Augmented Reality (AR) and Virtual Reality (VR) platforms.",
      responsibilities: [
        "Anatomy Modeling & Sculpting: Create highly detailed, photorealistic 3D human models (organs, skeleton, musculature, vascular systems) from medical references, CT scans, and 2D/3D concepts.",
        "Rigging & Skinning: Build clean skeletons and rigging for anatomical parts and articulated joints so they move naturally for educational purposes.",
        "AR/VR Optimization: Optimize high-poly sculpts into low/mid-poly, game-engine-ready assets. Ensure textures, materials, and topology perform flawlessly across standalone headsets (e.g., Meta Quest) and mobile AR devices.",
        "Real-Time Integration: Import, set up, and test 3D models and materials within Unity or Unreal Engine, collaborating with developers to implement interactive features (e.g., fading, sectioning, or painting tools)."
      ],
      requirements: [
        "Education: Bachelor's Degree or Diploma in 3D Animation, Fine Arts, Visual Effects, or a relevant medical visualization field.",
        "Software Proficiency: Expert-level knowledge of 3D modeling and sculpting tools such as ZBrush, Blender, or Autodesk Maya.",
        "AR/VR Engine Experience: Demonstrated experience working with Unity (C#) or Unreal Engine (Blueprints).",
        "Anatomical Accuracy: A strong portfolio showcasing clean topology, realistic texturing (PBR), and a strict eye for human proportions and biological accuracy."
      ]
    },
    "Silicon Artist Intern – Sculpture & Medical Simulation Models": {
      description: "ONE Simulation is a leading healthcare simulation company focused on developing high-fidelity medical training models, anatomical simulators, and innovative educational solutions for healthcare professionals. We are looking for a passionate and creative Silicon Artist who enjoys transforming ideas into lifelike anatomical models and simulation products. The Silicon Artist will be responsible for designing, sculpting, moulding, and finishing highly realistic anatomical and medical simulation models.",
      responsibilities: [
        "Create high-quality sculptures based on anatomical references and design briefs.",
        "Develop master models for medical simulation products.",
        "Design and manufacture silicone moulds for production.",
        "Cast and fabricate silicone parts with high precision.",
        "Perform painting, detailing, pigmentation, and finishing to achieve realistic skin textures and anatomical appearance.",
        "Work with different materials including silicone, resin, plaster, foam, fiberglass, and clay.",
        "Repair, modify, and improve existing simulation models.",
        "Collaborate with product designers, engineers, and medical experts during product development.",
        "Maintain quality standards throughout sculpting and production processes.",
        "Research new artistic techniques and materials to improve product realism.",
        "Meet project timelines while maintaining exceptional craftsmanship."
      ],
      requirements: [
        "Diploma/Bachelor's Degree in Fine Arts, Sculpture, Industrial Design, Applied Arts, or a related field.",
        "1–5 Years Experience. Freshers with an exceptional portfolio and outstanding sculpting skills are also encouraged to apply.",
        "Strong knowledge of sculpture and model making.",
        "Experience in silicone mould making and casting techniques.",
        "Excellent hand sculpting skills using clay or equivalent materials.",
        "Painting and finishing skills with an eye for realism and detail.",
        "Knowledge of texture creation, pigmentation, and surface finishing.",
        "Ability to interpret reference images, anatomical drawings, and product concepts.",
        "Creative problem-solving abilities, strong teamwork and communication skills.",
        "[Preferred] Experience in medical models, prosthetics, special effects (SFX), collectibles, figurines, or hyper-realistic sculptures.",
        "[Preferred] Experience working with silicone, platinum cure silicone, resin casting, or prosthetic materials.",
        "Passionate about art and creating realistic human forms, loves working with hands and experimenting with materials.",
        "Exceptional attention to detail, takes ownership of projects from concept to final product.",
        "Enjoys working in a fast-paced startup environment and is eager to learn and innovate continuously."
      ]
    }
  };

  const openModal = (position) => {
    setSelectedPosition(position);
    setShowJDPage(true);
  };

  const proceedToApplication = () => {
    setShowJDPage(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setShowJDPage(false);
    setSelectedPosition("");
    setFormData({ name: "", email: "", resume: null });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      resume: e.target.files[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.resume) {
      alert("Please select a resume file");
      return;
    }

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();
      formDataToSend.append('position', selectedPosition);
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('resume', formData.resume);

      console.log("Submitting application:", {
        position: selectedPosition,
        name: formData.name,
        email: formData.email,
        resumeFile: formData.resume.name
      });

      const response = await fetch(`${apiUrl}/api/career/apply`, {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        alert("Application submitted successfully! We will review your application and get back to you soon.");
        console.log("Application submitted successfully:", result);
        closeModal();
      } else {
        alert(`Error: ${result.message}`);
        console.error("Application submission failed:", result);
      }
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Failed to submit application. Please try again.");
    }
  };
  return (
    <div className="min-h-screen pt-20 pb-12 bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#01c2cc] to-[#7a2de7] text-white py-12 md:py-20 lg:py-24 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 md:top-20 left-4 md:left-10 w-16 h-16 md:w-32 md:h-32 border-4 border-white/20 rounded-full"></div>
          <div className="absolute top-20 md:top-40 right-4 md:right-20 w-12 h-12 md:w-24 md:h-24 border-4 border-white/20 rounded-full"></div>
          <div className="absolute bottom-10 md:bottom-20 left-1/4 w-8 h-8 md:w-16 md:h-16 border-4 border-white/20 rounded-full"></div>
          <div className="absolute top-8 md:top-16 right-1/3 w-6 h-6 md:w-12 md:h-12 border-2 border-white/30 transform rotate-45"></div>
          <div className="absolute bottom-16 md:bottom-32 right-4 md:right-16 w-4 h-4 md:w-8 md:h-8 border-2 border-white/30 transform rotate-45"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Join Our Mission
            </h1>
            <p className="text-sm sm:text-base md:text-md lg:text-lg text-white/90 mb-6 md:mb-8 max-w-3xl mx-auto px-2">
              At ONESimulation, we believe in fostering innovation, collaboration, and growth. Our team is dedicated to pushing boundaries, embracing new challenges, and making a real impact. With a dynamic work environment and a commitment to excellence, we strive to be leaders in our industry.
            </p>
          </div>
        </div>
      </div>

      {/* Culture Section */}
      <div className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
              Culture
            </h2>
            <p className="text-base sm:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed px-2">
              We cultivate a vibrant and inclusive culture where every voice is heard, and every team
              member is valued. Our collaborative atmosphere encourages creativity, problem-solving, and professional growth. We are committed to creating a workplace where
              everyone feels empowered to bring their best selves to work.
            </p>
          </div>

          {/* Job Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Sales Telecaller */}
            {false && (
              <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-40 sm:h-48 relative overflow-hidden">
                  <img
                    src={salesTelecallerImage}
                    alt="Sales Telecaller"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                    <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                      Open Position
                    </span>
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                    Sales Telecaller
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                    We are looking for an energetic Sales Telecaller to connect with potential clients and drive business growth through effective communication.
                  </p>
                  <button
                    onClick={() => openModal("Sales Telecaller")}
                    className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                  >
                    Apply Now
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Video Editor */}
            {false && (
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={videoEditorImage}
                  alt="Video Editor"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Video Editor
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are seeking a creative Video Editor to produce engaging visual content that showcases our medical simulation products and training materials.
                </p>
                <button
                  onClick={() => openModal("Video Editor")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            )}

            {/* 3D Graphic Modelling Artist */}
            {false && (
              <>
                <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-40 sm:h-48 relative overflow-hidden">
                    <img
                      src={careerPlaceholder}
                      alt="3D Graphic Modelling Artist"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                      <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                        Open Position
                      </span>
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                      3D Graphic Modelling Artist
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                      We are looking for a skilled 3D Graphic Modelling Artist to create detailed anatomical models and medical simulation assets.
                    </p>
                    <button
                      onClick={() => openModal("3D Graphic Modelling Artist")}
                      className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                    >
                      Apply Now
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Cornerstone.js Developer */}
                <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-40 sm:h-48 relative overflow-hidden">
                    <img
                      src={cornerstoneJsImage}
                      alt="Cornerstone.js Developer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                      <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                        Open Position
                      </span>
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                      Cornerstone.js Developer
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                      We are looking for a skilled Cornerstone.js Developer to build medical imaging solutions and DICOM viewers for our simulation platforms.
                    </p>
                    <button
                      onClick={() => openModal("Cornerstone.js Developer")}
                      className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                    >
                      Apply Now
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Fine Arts Internship */}
                <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-40 sm:h-48 relative overflow-hidden">
                    <img
                      src={fineArtIntern}
                      alt="Fine Arts Internship"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                      <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                        Open Position
                      </span>
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                      Fine Arts Internship
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                      We are seeking a passionate and talented
                      Sculpture Artist Intern to join our team.
                    </p>
                    <button
                      onClick={() => openModal("Fine Arts Internship")}
                      className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                    >
                      Apply
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* AI Internship */}
                <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-40 sm:h-48 relative overflow-hidden">
                    <img
                      src={aiIntern}
                      alt="AI Internship"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                      <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                        Open Position
                      </span>
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                      AI Internship
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                      We are seeking a motivated and talented
                      Artificial Intelligence Intern to join our team.
                    </p>
                    <button
                      onClick={() => openModal("AI Internship")}
                      className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                    >
                      Apply
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Sales/BDE Internship */}
                <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-40 sm:h-48 relative overflow-hidden">
                    <img
                      src={saleBdeIntern}
                      alt="Sales/BDE Internship"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                      <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                        Open Position
                      </span>
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                      Sales/BDE Internship
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                      We are seeking an enthusiastic and results-driven Sales/BDE Intern to support our
                      business efforts.
                    </p>
                    <button
                      onClick={() => openModal("Sales/BDE Internship")}
                      className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                    >
                      Apply
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Digital Marketing Intern */}
            {false && (
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={digitalMarketingIntern}
                  alt="Digital Marketing Internship"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Digital Marketing Intern
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are seeking a passionate and talented
                  Digital Marketing Intern to join our team.
                </p>
                <button
                  onClick={() => openModal("Digital Marketing Intern")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            )}

            {/* Graphic Designer & Video Editor Intern (with Pre-Placement Offer) */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={graphicDesignerVideoEditorImage}
                  alt="Graphic Designer & Video Editor Intern (with Pre-Placement Offer)"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-between p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                  <span className="bg-emerald-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    PPO Included
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Graphic Designer & Video Editor Intern (with Pre-Placement Offer)
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are looking for a creative Graphic Designer & Video Editor Intern to bring the ONE Simulation brand to life. You will design graphics and edit videos that drive direct sales on our website and build brand recognition among doctors, medical students, educators and institutions.
                </p>
                <button
                  onClick={() => openModal("Graphic Designer & Video Editor Intern (with Pre-Placement Offer)")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Digital Marketing Intern (with Pre-Placement Offer) */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={digitalMarketingInternPPOImage}
                  alt="Digital Marketing Intern (with Pre-Placement Offer)"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-between p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                  <span className="bg-emerald-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    PPO Included
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Digital Marketing Intern (with Pre-Placement Offer)
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are looking for a creative, data-driven Digital Marketing Intern to drive online sales and build the ONE Simulation brand among doctors, medical students, educators and institutions.
                </p>
                <button
                  onClick={() => openModal("Digital Marketing Intern (with Pre-Placement Offer)")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Sales Intern (with Pre-Placement Offer) */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={salesSpecialistImage}
                  alt="Sales Intern (with Pre-Placement Offer)"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-between p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                  <span className="bg-emerald-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    PPO Included
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Sales Intern (with Pre-Placement Offer)
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are looking for driven, target-oriented Sales Interns who want to start their career in B2B / institutional sales in the healthcare simulation and EdTech space. You will own a set of monthly targets, reach out to prospective institutions, demo our products and help close deals.
                </p>
                <button
                  onClick={() => openModal("Sales Intern (with Pre-Placement Offer)")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Robotics Engineer Intern */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={roboticsEngineerImage}
                  alt="Robotics Engineer Intern – Humanoid Robotics"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Robotics Engineer Intern
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are seeking a highly motivated Robotics Engineer who is passionate about robotics, AI, automation, and innovation to build real robots from the ground up.
                </p>
                <button
                  onClick={() => openModal("Robotics Engineer Intern – Humanoid Robotics")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Electrical Engineer Intern */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={electricalEngineerImage}
                  alt="Electrical Engineer / Electronics Technician Intern"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Electrical Engineer / Electronics Technician Intern
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are looking for a highly skilled Electrical Engineer / Electronics Technician with hands-on experience in micro-soldering, PCB assembly, nano-scale electrical connections, wiring harness fabrication, and electronics integration.
                </p>
                <button
                  onClick={() => openModal("Electrical Engineer / Electronics Technician Intern (Micro-Soldering & Robotics Assembly)")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Industrial Designer Intern */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={industrialDesignerImage}
                  alt="Industrial Designer Intern"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Industrial Designer Intern
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are looking for a creative and detail-oriented Industrial Designer to develop innovative product designs from concept to production.
                </p>
                <button
                  onClick={() => openModal("Industrial Designer Intern")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* 3D Modeler Intern */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={threeDModelerImage}
                  alt="3D Modeler Intern"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  3D Modeler Intern
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are seeking an exceptionally skilled 3D Modeler with a deep understanding of human anatomy to join our immersive technology team.
                </p>
                <button
                  onClick={() => openModal("3D Modeler Intern – Human Anatomy & Immersive Technologies")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Silicon Artist Intern */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 sm:h-48 relative overflow-hidden">
                <img
                  src={siliconArtistImage}
                  alt="Silicon Artist Intern"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-start p-3 md:p-4">
                  <span className="bg-blue-500 text-white px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold">
                    Open Position
                  </span>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  Silicon Artist Intern
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 md:mb-4">
                  We are looking for a passionate and creative Silicon Artist who enjoys transforming ideas into lifelike anatomical models and simulation products.
                </p>
                <button
                  onClick={() => openModal("Silicon Artist Intern – Sculpture & Medical Simulation Models")}
                  className="text-blue-600 font-medium text-xs sm:text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
                >
                  Apply Now
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* JD and Responsibilities Page - Premium Design */}
      {showJDPage && selectedPosition && jobDescriptions[selectedPosition] && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start md:items-center justify-center z-50 p-3 sm:p-4 md:p-6 overflow-y-auto"
          style={{ animation: 'fadeIn 0.3s ease-out' }}
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <style>{`
             @keyframes fadeIn {
               from { opacity: 0; }
               to { opacity: 1; }
             }
             @keyframes slideUp {
               from { opacity: 0; transform: translateY(20px); }
               to { opacity: 1; transform: translateY(0); }
             }
             @keyframes slideInLeft {
               from { opacity: 0; transform: translateX(-20px); }
               to { opacity: 1; transform: translateX(0); }
             }
           `}</style>

          <div
            className="bg-white rounded-2xl md:rounded-3xl max-w-4xl w-full relative my-4 md:my-6 shadow-2xl overflow-hidden"
            style={{ animation: 'slideUp 0.4s ease-out' }}
          >
            {/* Close Button - Fixed Position on Modal */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-5 md:right-5 z-50 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full transition-all duration-300 backdrop-blur-md shadow-lg"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header Section with gradient background */}
            <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6 sm:p-8 md:p-10 pt-14 sm:pt-8 md:pt-10">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500 rounded-full blur-3xl"></div>
              </div>

              <div className="relative z-10">
                {/* Position Badge */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-4">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  OPEN POSITION
                </div>

                {/* Position Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 tracking-tight pr-10">
                  {selectedPosition}
                </h2>

                {/* Company Info */}
                <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>ONE Simulation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Noida, India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Full-time / Internship</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6 sm:p-8 md:p-10 max-h-[60vh] overflow-y-auto">
              {/* Overview Card */}
              <div
                className="bg-gradient-to-r from-slate-50 to-gray-50 border border-slate-200 rounded-xl p-5 md:p-6 mb-8"
                style={{ animation: 'slideInLeft 0.5s ease-out 0.1s both' }}
              >
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Overview
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {jobDescriptions[selectedPosition].description}
                </p>
              </div>

              {/* Two Column Layout for Responsibilities and Requirements */}
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {/* Responsibilities */}
                <div
                  className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                  style={{ animation: 'slideInLeft 0.5s ease-out 0.2s both' }}
                >
                  <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/30">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                    </span>
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-3">
                    {jobDescriptions[selectedPosition].responsibilities.map((responsibility, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-slate-600 group"
                        style={{ animation: `slideInLeft 0.4s ease-out ${0.3 + index * 0.05}s both` }}
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 bg-cyan-500 rounded-full flex-shrink-0 group-hover:scale-150 transition-transform"></span>
                        <span className="text-sm leading-relaxed">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div
                  className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                  style={{ animation: 'slideInLeft 0.5s ease-out 0.3s both' }}
                >
                  <h3 className="text-base md:text-lg font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/30">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </span>
                    Requirements
                  </h3>
                  <ul className="space-y-3">
                    {jobDescriptions[selectedPosition].requirements.map((requirement, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-slate-600 group"
                        style={{ animation: `slideInLeft 0.4s ease-out ${0.4 + index * 0.05}s both` }}
                      >
                        <span className="mt-1.5 flex-shrink-0">
                          <svg className="w-4 h-4 text-violet-500 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span className="text-sm leading-relaxed">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="bg-slate-50 border-t border-slate-200 p-5 sm:p-6 md:p-8">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md sm:max-w-none mx-auto sm:mx-0">
                <button
                  onClick={closeModal}
                  className="flex-1 px-6 py-3 bg-white border-2 border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 text-sm md:text-base"
                >
                  Back to Careers
                </button>
                <button
                  onClick={proceedToApplication}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 transition-all duration-300 text-sm md:text-base flex items-center justify-center gap-2"
                >
                  Apply for this Position
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Modal - Premium Design */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4 overflow-y-auto"
          style={{ animation: 'fadeIn 0.3s ease-out' }}
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div
            className="bg-white rounded-2xl md:rounded-3xl max-w-md w-full relative my-4 shadow-2xl overflow-hidden"
            style={{ animation: 'slideUp 0.4s ease-out' }}
          >
            {/* Close Button - Fixed Position on Modal */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-50 w-10 h-10 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full transition-all duration-300 backdrop-blur-md shadow-lg"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6 md:p-8 pt-14 sm:pt-6 md:pt-8">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-violet-500 rounded-full blur-2xl"></div>
              </div>

              <div className="relative z-10">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-violet-500/30">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold mb-1">
                  Submit Your Application
                </h2>
                <p className="text-white/70 text-sm">
                  {selectedPosition}
                </p>
              </div>
            </div>

            {/* Form Section */}
            <div className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all duration-300 text-sm placeholder:text-slate-400"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all duration-300 text-sm placeholder:text-slate-400"
                  />
                </div>

                {/* Resume Upload Field */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Resume / CV
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-cyan-500 file:to-violet-500 file:text-white hover:file:opacity-90 cursor-pointer"
                    />
                    <p className="text-xs text-slate-500 mt-2">Accepted formats: PDF, DOC, DOCX</p>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 transition-all duration-300 text-sm md:text-base flex items-center justify-center gap-2"
                >
                  Submit Application
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>

              {/* Back Link */}
              <button
                onClick={closeModal}
                className="w-full mt-4 text-slate-500 hover:text-slate-700 text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Job Details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Career;
