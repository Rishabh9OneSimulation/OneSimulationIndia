import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import logo from "../assets/oneSimulationLogo.png";

// Full FetoCraft Manual Structured Data
const fetocraftManualDetails = {
    title: "ONE Simulation® FetoCraft™ Series User Manual",
    subtitle: "High-Fidelity Fetal Therapy Simulation System",
    version: "Version 1.0",
    disclaimer: "For Simulation and Educational Use Only. Not Intended for Clinical or Diagnostic Use.",
    sections: [
        {
            id: "intro",
            title: "1. Introduction",
            content: `Thank you for choosing the ONE Simulation® FetoCraft™ Series.
FetoCraft™ is a high-fidelity fetal therapy simulator designed to provide realistic, hands-on training in ultrasound-guided fetal interventions while eliminating patient risk. The simulator enables repetitive procedural practice in a safe, controlled educational environment.

The system is intended for use in:
• Medical Colleges
• Fetal Medicine Units
• Simulation Centres
• Hospitals
• Training Workshops
• Skill Development Programs`
        },
        {
            id: "package",
            title: "2. Package Contents",
            content: `Depending on the purchased configuration, your package may include:
• FetoCraft™ Mannequin
• Fluid Filling Accessories
• Drain Port Assembly
• ONE Simulation® Amniotic Fluid MIMIX (Optional)
• Haemosim
• Carrying Case (Optional)
• User Manual`
        },
        {
            id: "safety",
            title: "3. Safety Information",
            content: `IMPORTANT: This simulator is intended exclusively for simulation and educational training.

Must NEVER be used for:
• Clinical procedures
• Patient diagnosis
• Patient treatment

Always:
• Use only compatible simulation fluids.
• Wear gloves when handling fluids.
• Handle ultrasound probes with care.
• Use only the recommended needle sizes for each procedure.

Never:
• Use saline containing disinfectants.
• Use alcohol inside the fluid chambers.
• Use bleach or harsh chemicals.
• Use sharp surgical blades on silicone surfaces.
• Apply excessive force during needle insertion.`
        },
        {
            id: "overview",
            title: "4. Product Overview",
            content: `The FetoCraft™ Series is designed to simulate fetal therapy procedures with realistic ultrasound imaging and tactile feedback.

Available training modules include:
• Amniocentesis
• Chorionic Villus Sampling (CVS)
• Intrauterine Transfusion (IUT)
• Fetal Reduction
• Radiofrequency Ablation (RFA)
• Interstitial Laser Therapy
• Fetal Shunt Placement
• Seldinger Technique
• Bipolar Cord Occlusion
• Twin-to-Twin Transfusion Syndrome (TTTS)`
        },
        {
            id: "specs",
            title: "5. Technical Specifications",
            table: [
                { key: "Body Material", value: "Medical-grade silicone" },
                { key: "Internal Components", value: "Replaceable soft tissue modules" },
                { key: "Compatible Needles", value: "18G–22G (procedure dependent)" },
                { key: "Compatible Ultrasound", value: "Standard diagnostic ultrasound systems" },
                { key: "Fluid Capacity", value: "Approximately 1–2 litres (module dependent)" },
                { key: "Operating Temp", value: "18°C–28°C" },
                { key: "Storage Temp", value: "10°C–25°C" },
            ]
        },
        {
            id: "before-use",
            title: "6. Before First Use",
            content: `Inspect the simulator for any shipping damage before use.
Verify that:
• There are no fluid leaks.
• All ports are securely fitted.
• All modules are correctly seated.
• Silicone surfaces are clean and undamaged.

Do not use the simulator if any damage is observed.`
        },
        {
            id: "setup",
            title: "7. Setting Up the Simulator",
            content: `1. Place the mannequin on a stable, flat surface.
2. Install the required fetal therapy module.
3. Ensure all connectors are securely locked.
4. Connect the filling tube with 500ml syringe.
5. Fill the amniotic chamber using ONE Simulation® Amniotic Fluid MIMIX.
6. Remove any trapped air bubbles.
7. Securely seal the filling port.

The simulator is now ready for ultrasound-guided training.`
        },
        {
            id: "fluid-chamber",
            title: "8. Preparing the Amniotic Fluid Chamber",
            content: `Recommended Fluid:
• ONE Simulation® Amniotic Fluid MIMIX

Do NOT Use:
• Tap water
• Colored dyes
• Alcohol
• Oils
• Gel mixtures

Fill only to the recommended level. Do not overfill the chamber.

After filling:
• Remove trapped air bubbles.
• Secure the filling cap.
• Wipe away any spilled fluid.`
        },
        {
            id: "procedures",
            title: "9. Training Procedures",
            content: `Amniocentesis:
• Needle insertion & ultrasound-guided needle visualization
• Fluid aspiration

Chorionic Villus Sampling (CVS) – Anterior Placenta:
• Placental targeting & needle guidance
• Tissue aspiration simulation using Villi MIMIX

Chorionic Villus Sampling (CVS) – Posterior Placenta:
• Vaginal approach for placental targeting
• Tissue aspiration simulation using Villi MIMIX

Preparation of Villi MIMIX:
1. Measure 100 mL of distilled water.
2. Add ¼ spoon of Villi Cartridge powder.
3. Mix thoroughly with the supplied pink solution.
4. Infuse the prepared mixture into the placenta.
5. Gently agitate the placenta to distribute the material evenly.
6. Connect the aspiration syringe.
7. Aspirate the simulated villi through the needle into a Petri dish.

Intrauterine Transfusion (IUT):
• Umbilical vein cannulation & needle tracking under ultrasound
• Infuse HaemoSim Blood through the designated vessel

Radiofrequency Ablation (RFA):
• Probe placement & target confirmation under ultrasound (compatible with standard clinical RFA systems)

Fetal Shunt Placement & Bladder Replacement:
• Catheter insertion & guidewire practice
• Replaceable fetal bladder once repeated punctures prevent realistic simulation

Twin-to-Twin Transfusion Syndrome (TTTS) – Posterior Placenta:
1. Insert and secure trocar using appropriate adhesive.
2. Fill mannequin through designated port.
3. Use standard endoscope to visualize placental vascular anatomy and practice donor/recipient identification.`
        },
        {
            id: "cleaning",
            title: "10. Cleaning and Maintenance",
            content: `After every training session:
1. Drain all fluids.
2. Flush the chamber with clean distilled water.
3. Allow all components to dry completely.
4. Clean silicone surfaces using a soft microfiber cloth with ONE Simulation® Silicone Cleaner.
5. Store simulator only after it is completely dry.

NEVER:
• Immerse mannequin in water.
• Autoclave the simulator.
• Use acetone, alcohol, bleach, or strong detergents.`
        },
        {
            id: "storage",
            title: "11. Storage",
            content: `Store the simulator:
• In a cool, dry location away from direct sunlight and sharp objects.
• Do not place heavy objects on the mannequin.
• Use the supplied carrying case whenever available.`
        },
        {
            id: "troubleshooting",
            title: "12. Troubleshooting",
            table: [
                { key: "Fluid leakage", value: "Loose connector — Tighten all fittings" },
                { key: "Poor ultrasound image", value: "Trapped air bubbles — Remove air bubbles before scanning" },
                { key: "Difficult needle insertion", value: "Incorrect insertion angle — Reposition needle" },
                { key: "Silicone tearing", value: "Excessive insertion force — Replace skin insert" },
                { key: "Fluid not draining", value: "Blocked drain port — Flush drain port" },
            ]
        },
        {
            id: "warranty",
            title: "13. Warranty",
            content: `The FetoCraft™ Series is covered by a limited manufacturer's warranty against defects in materials and workmanship under normal educational use.

Warranty does not cover damage resulting from needle puncture beyond normal wear, misuse, chemical exposure, improper storage, or unauthorized repairs.`
        },
        {
            id: "support",
            title: "14. Customer Support",
            content: `ONE Simulation®
Address: Noida, Uttar Pradesh, India
Email: support@onesimulation.com
Website: www.onesimulation.co.in`
        }
    ]
};

// Full MSK Ultrasound-Guided Injection Simulator Manual Data
const mskManualDetails = {
    title: "MSK Ultrasound-Guided Injection Simulator",
    subtitle: "Quick User Guide (500-Prick Validated Use)",
    version: "Version 1.0",
    disclaimer: "Validated for 500 pricks when used in accordance with manufacturer instructions.",
    sections: [
        {
            id: "purpose",
            title: "1. Purpose",
            content: `This simulator is designed for ultrasound-guided MSK injections and drainage training, ensuring realistic needle visualization, tissue feel, and fluid behavior when used as instructed.`
        },
        {
            id: "consumables",
            title: "2. Recommended Consumables",
            content: `• Needle: 25G (recommended)
• Syringe: 5–10 mL, smooth plunger
• Fluid: Simulated Fluid only

Note: Using fine needles and thin fluid is essential to achieve the validated 500-prick lifespan.`
        },
        {
            id: "setup",
            title: "3. Setup Before Use",
            content: `1. Place simulator on a flat surface
2. Insert and align the drainage tray
3. Ensure the drain outlet is open and unobstructed
4. Apply ultrasound gel on the surface
5. Prime syringe & needle:
   – Remove all air
   – Confirm continuous fluid flow`
        },
        {
            id: "needle-insertion",
            title: "4. Needle Insertion Technique",
            content: `• Insert needle slowly under USG guidance
• Maintain continuous needle tip visualization
• Avoid repeated punctures at the same site
• Do not force the needle through resistance`
        },
        {
            id: "fluid-injection",
            title: "5. Fluid Injection – MOST IMPORTANT STEP",
            content: `✔ While advancing the needle, apply gentle continuous pressure on the plunger
✔ Allow small amounts of fluid to release continuously

This:
• Fills the needle track
• Prevents air gaps
• Maintains ultrasound image quality
• Preserves simulator durability

⚠ NEVER insert a dry needle.`
        },
        {
            id: "withdrawal",
            title: "6. Withdrawal Technique",
            content: `• Maintain light fluid push while withdrawing
• Continue until needle exits the surface

This prevents air from entering the puncture tract.`
        },
        {
            id: "drainage",
            title: "7. Drainage & Fluid Collection",
            content: `• Injected fluid drains internally and exits into the collection tray
• Check tray periodically during high-volume sessions
• Empty tray as required

Proper drainage prevents fluid pooling, image clouding, and loss of tissue feel.`
        },
        {
            id: "distribution",
            title: "8. Distribution of Pricks",
            content: `• Distribute punctures across the surface
• Maintain 10–15 mm spacing between entry points
• Do not repeatedly use the same tract

This is essential to reach the 500-prick validated usage.`
        },
        {
            id: "post-care",
            title: "9. Post-Session Care",
            content: `• Allow simulator to rest 5–10 minutes
• Empty and rinse drainage tray
• Gently wipe surface (do not squeeze)
• Store at room temperature, away from heat`
        },
        {
            id: "donts",
            title: "10. Do Not Do",
            content: `❌ Use needles thicker than recommended (e.g. >25G)
❌ Inject air
❌ Insert dry needle
❌ Block drainage outlet
❌ Make scalpel cuts
❌ Compress puncture zones`
        },
        {
            id: "durability",
            title: "11. Important Note on Durability",
            content: `The 500-prick lifespan is validated when the simulator is used with:
• 25G needle
• Continuous fluid injection
• Distributed puncture sites
• Proper drainage usage`
        },
        {
            id: "outcome",
            title: "12. Training Outcome & Recommendation",
            content: `When used correctly, the simulator delivers:
• Clear ultrasound visualization
• Realistic tissue resistance
• Controlled fluid behavior
• Predictable, gradual wear—not sudden failure

Manufacturer Recommendation:
Follow this guide during all training sessions to ensure optimal performance and validated lifespan.`
        }
    ]
};

// Manual catalogue (2 Active Manuals)
const manualsList = [
    {
        id: "fetal-series-manual",
        title: "FetoCraft™ Series User Manual",
        category: "Fetal Series",
        version: "v1.0 (Official)",
        description: "Complete user manual covering fetal therapy procedures, simulator calibration, amniotic fluid MIMIX setup, and ultrasound guidance.",
        pdfUrl: "/fetal-craft-user-manual.pdf",
        badge: "FetoCraft™ Series",
        size: "384 KB",
        updated: "August 2026",
        features: ["Amniocentesis & CVS", "Villi MIMIX Preparation", "TTTS & Shunt Placement", "Cleaning & Maintenance"],
        hasOnlineReader: true,
        manualData: fetocraftManualDetails
    },
    {
        id: "msk-intervention-manual",
        title: "MSK Ultrasound-Guided Injection Manual",
        category: "MSK Interventions",
        version: "v1.0 (500-Prick Validated)",
        description: "Quick user guide for ultrasound-guided MSK injection & drainage, 25G needle setup, micro-injection techniques, and drainage maintenance.",
        pdfUrl: "/msk-user-manual.pdf",
        badge: "MSK Series",
        size: "428 KB",
        updated: "August 2026",
        features: ["500-Prick Validated Use", "25G Needle Setup", "Micro-Injection Technique", "Drainage & Care"],
        hasOnlineReader: true,
        manualData: mskManualDetails
    },
];

const UserManual = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedManual, setSelectedManual] = useState(manualsList[0]);
    const [isQRModalOpen, setIsQRModalOpen] = useState(false);
    const [isReaderModalOpen, setIsReaderModalOpen] = useState(false);
    const [activeSectionId, setActiveSectionId] = useState("intro");
    const [baseUrl] = useState("https://onesimulation.co.in");

    const readerContentRef = useRef(null);

    const categories = ["All", "Fetal Series", "MSK Interventions"];

    const filteredManuals = manualsList.filter((m) => {
        const matchesCategory = selectedCategory === "All" || m.category === selectedCategory;
        const matchesSearch =
            m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            m.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            m.category.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    const fullScannableUrl = `${cleanBaseUrl}${selectedManual.pdfUrl}`;

    // Download rendered PNG QR Code
    const handleDownloadQRImage = () => {
        const canvas = document.getElementById("qr-canvas-download");
        if (!canvas) return;
        const pngUrl = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.href = pngUrl;
        downloadLink.download = `${selectedManual.id}-qrcode-onesimulation.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    return (
        <div className="min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_top,#f1f5f9_0%,#e2e8f0_40%,#ffffff_100%)] pt-20 pb-24">

            {/* Hidden Canvas for PNG Downloads */}
            <div className="hidden">
                <QRCodeCanvas
                    id="qr-canvas-download"
                    value={fullScannableUrl}
                    size={500}
                    level="H"
                    includeMargin={true}
                    imageSettings={{
                        src: logo,
                        x: undefined,
                        y: undefined,
                        height: 80,
                        width: 80,
                        excavate: true,
                    }}
                />
            </div>

            {/* Background Subtle Glows */}
            <div className="pointer-events-none fixed left-1/4 top-10 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />
            <div className="pointer-events-none fixed right-1/4 top-40 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />

            {/* Main Container */}
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Hero Banner Header */}
                <div className="mb-10 rounded-3xl border border-white/80 bg-white/85 p-8 shadow-[0_25px_60px_-25px_rgba(15,23,42,0.15)] backdrop-blur-md sm:p-10 text-center md:text-left">
                    <div className="flex flex-col items-center md:items-start space-y-4">

                        <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-2 shadow-xs backdrop-blur-xs">
                            <img src={logo} alt="ONE Simulation Logo" className="h-10 object-contain sm:h-12" />
                            <div className="h-6 w-px bg-slate-300" />
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-700">
                                Official User Documentation
                            </span>
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                            Product User Manuals
                        </h1>

                        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
                            Browse official operating guides, read user manuals online, download PDF documentation, or generate scannable QR codes for physical equipment labels.
                        </p>

                    </div>
                </div>

                {/* Controls: Search and Category Pills */}
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${selectedCategory === cat
                                    ? "bg-slate-900 text-white shadow-md"
                                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-72">
                        <input
                            type="text"
                            placeholder="Search manuals..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pl-10 text-sm text-slate-800 shadow-xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                        <svg
                            className="absolute left-3.5 top-3 h-4 w-4 text-slate-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Manuals Grid (3 Columns Max) */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredManuals.map((manual) => {
                        return (
                            <div
                                key={manual.id}
                                className="group relative flex flex-col justify-between rounded-3xl border border-white/80 bg-white/90 p-6 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-200"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                                            {manual.badge}
                                        </span>
                                        <span className="text-xs font-medium text-slate-400">{manual.version}</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">
                                        {manual.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                        {manual.description}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {manual.features.map((feat) => (
                                            <span key={feat} className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                                                ✓ {feat}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Card Actions */}
                                <div className="mt-6 border-t border-slate-100 pt-4 space-y-2">
                                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                                        <span>Size: {manual.size}</span>
                                        <span>Updated: {manual.updated}</span>
                                    </div>

                                    {/* Read Online Button */}
                                    {manual.hasOnlineReader && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedManual(manual);
                                                setActiveSectionId(manual.manualData.sections[0].id);
                                                setIsReaderModalOpen(true);
                                            }}
                                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
                                        >
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                            Read Manual Online
                                        </button>
                                    )}

                                    <div className="grid grid-cols-2 gap-2">
                                        <a
                                            href={manual.pdfUrl}
                                            download
                                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-600"
                                        >
                                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                            Download PDF
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedManual(manual);
                                                setIsQRModalOpen(true);
                                            }}
                                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                                        >
                                            <svg className="h-3.5 w-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                                            </svg>
                                            View QR
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* How To Use QR Code Section */}
                <div className="mt-16 rounded-3xl border border-white/80 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-2xl">
                    <div className="mx-auto max-w-4xl text-center">
                        <span className="inline-flex items-center rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                            Physical Product Integration
                        </span>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            Using User Manual Barcodes on Simulator Machines
                        </h2>
                        <p className="mt-2 text-sm text-slate-300 sm:text-base">
                            Follow these simple steps to place QR code stickers on your simulator units for quick field reference.
                        </p>

                        <div className="mt-8 grid gap-6 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur-xs">
                                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-xs font-bold text-slate-950">
                                    1
                                </span>
                                <h3 className="mt-3 text-base font-semibold">Generate / Download QR</h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Click "View QR Code" for any simulator manual and download high-resolution QR image.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur-xs">
                                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-xs font-bold text-slate-950">
                                    2
                                </span>
                                <h3 className="mt-3 text-base font-semibold">Print Packaging Label</h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Print QR code on product label stickers, user quick-guides, or machine chassis tags.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur-xs">
                                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-xs font-bold text-slate-950">
                                    3
                                </span>
                                <h3 className="mt-3 text-base font-semibold">Scan & Access Anywhere</h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Clinical trainees scan the barcode with any smartphone camera to open manual on onesimulation.co.in.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Online Manual Reader Modal */}
            {isReaderModalOpen && selectedManual.manualData && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-md">
                    <div className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

                        {/* Reader Header */}
                        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <img src={logo} alt="Logo" className="h-8 object-contain" />
                                <div>
                                    <h3 className="text-base font-bold text-slate-900">{selectedManual.manualData.title}</h3>
                                    <p className="text-xs text-blue-600 font-medium">{selectedManual.manualData.subtitle} • {selectedManual.manualData.version}</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsReaderModalOpen(false)}
                                className="rounded-full bg-slate-200 p-2 text-slate-600 hover:bg-slate-300 transition"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Disclaimer Bar */}
                        <div className="bg-amber-50 px-6 py-2 border-b border-amber-200 text-xs font-medium text-amber-800 flex items-center gap-2">
                            <span className="font-bold">⚠️ Notice:</span> {selectedManual.manualData.disclaimer}
                        </div>

                        {/* Reader Body: Sidebar + Main Content */}
                        <div className="flex flex-1 overflow-hidden">
                            {/* Table of Contents Sidebar */}
                            <div className="w-64 shrink-0 overflow-y-auto border-r border-slate-200 bg-slate-50 p-4 hidden md:block">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Table of Contents</h4>
                                <nav className="space-y-1">
                                    {selectedManual.manualData.sections.map((sec) => (
                                        <button
                                            key={sec.id}
                                            type="button"
                                            onClick={() => {
                                                setActiveSectionId(sec.id);
                                                const el = document.getElementById(`reader-sec-${sec.id}`);
                                                if (el) {
                                                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                                                }
                                            }}
                                            className={`w-full text-left rounded-xl px-3 py-2 text-xs font-medium transition duration-200 ${activeSectionId === sec.id
                                                ? "bg-blue-600 text-white font-semibold shadow-md translate-x-1"
                                                : "text-slate-700 hover:bg-slate-200/60"
                                                }`}
                                        >
                                            {sec.title}
                                        </button>
                                    ))}
                                </nav>
                            </div>

                            {/* Manual Content Viewer with Scrollspy Tracking */}
                            <div
                                ref={readerContentRef}
                                onScroll={() => {
                                    if (!readerContentRef.current || !selectedManual.manualData) return;
                                    const container = readerContentRef.current;
                                    const sections = selectedManual.manualData.sections;
                                    let currentSecId = sections[0].id;
                                    for (const sec of sections) {
                                        const el = document.getElementById(`reader-sec-${sec.id}`);
                                        if (el) {
                                            const top = el.offsetTop - container.offsetTop;
                                            if (container.scrollTop >= top - 60) {
                                                currentSecId = sec.id;
                                            }
                                        }
                                    }
                                    setActiveSectionId(currentSecId);
                                }}
                                className="flex-1 overflow-y-auto p-6 sm:p-8 scroll-smooth"
                            >
                                {selectedManual.manualData.sections.map((sec) => (
                                    <div key={sec.id} id={`reader-sec-${sec.id}`} className="mb-10 pb-8 border-b border-slate-100 last:border-0">
                                        <h3 className="text-xl font-bold text-slate-900 mb-3">{sec.title}</h3>

                                        {sec.content && (
                                            <div className="whitespace-pre-line text-sm leading-relaxed text-slate-700 font-sans">
                                                {sec.content}
                                            </div>
                                        )}

                                        {sec.table && (
                                            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
                                                <table className="w-full text-left text-xs text-slate-700">
                                                    <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                                                        <tr>
                                                            <th className="px-4 py-3">Specification / Issue</th>
                                                            <th className="px-4 py-3">Details / Solution</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-200">
                                                        {sec.table.map((row, idx) => (
                                                            <tr key={idx} className="hover:bg-slate-50">
                                                                <td className="px-4 py-3 font-semibold text-slate-900">{row.key}</td>
                                                                <td className="px-4 py-3">{row.value}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Reader Footer */}
                        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3">
                            <span className="text-xs text-slate-500">ONE Simulation® Official Documentation</span>
                            <a
                                href={selectedManual.pdfUrl}
                                download
                                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-600"
                            >
                                Download PDF Copy
                            </a>
                        </div>

                    </div>
                </div>
            )}

            {/* QR Code Modal Popup */}
            {isQRModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white p-6 shadow-2xl text-center">

                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                            <div className="flex items-center gap-2">
                                <img src={logo} alt="Logo" className="h-7 object-contain" />
                                <span className="text-xs font-bold text-slate-700">Scannable QR Code</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsQRModalOpen(false)}
                                className="rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200"
                            >
                                ✕
                            </button>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900">{selectedManual.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">{selectedManual.category} • {selectedManual.version}</p>

                        <div className="my-6 flex justify-center">
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
                                <QRCodeSVG
                                    value={fullScannableUrl}
                                    size={210}
                                    level="H"
                                    includeMargin={true}
                                    imageSettings={{
                                        src: logo,
                                        x: undefined,
                                        y: undefined,
                                        height: 42,
                                        width: 42,
                                        excavate: true,
                                    }}
                                />
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left mb-6">
                            <p className="text-[11px] font-semibold uppercase text-slate-500">Live Scannable Domain URL</p>
                            <p className="text-xs font-mono text-blue-700 font-bold truncate mt-0.5">{fullScannableUrl}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={handleDownloadQRImage}
                                className="rounded-xl border border-blue-200 bg-blue-50 py-2.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 flex items-center justify-center gap-1.5"
                            >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Download QR (PNG)
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    navigator.clipboard.writeText(fullScannableUrl);
                                    alert("Live manual URL copied to clipboard!");
                                }}
                                className="rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                            >
                                Copy Link
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManual;