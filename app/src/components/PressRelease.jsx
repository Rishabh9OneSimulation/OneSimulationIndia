import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "./SEO";
import bgBanner from "./Press/background.png";
import liverpoolImg from "./Press/Liverpool.png";
import sonoImg from "./Press/sono.jpeg";
import ukHqImg from "./Press/uk_headquarters.png";

const PressRelease = () => {
  const [activeTab, setActiveTab] = useState("Press Releases");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const tabs = ["Press Releases"];

  const allReleases = [
    {
      id: 1,
      category: "Press Releases",
      date: "August, 2026",
      month: "August",
      year: "2026",
      industry: "Simulation",
      title: "ONE Simulation Deploys First UK Fetal Therapy Skills Lab at Liverpool Women’s Hospital",
      summary: "ONE Simulation, a medical simulation technology company focused on advancing hands-on clinical training, has successfully installed and deployed the first UK Fetal Therapy Skills Lab at Liverpool Women’s Hospital.",
      image: liverpoolImg,
      link: "/insights/press-release/liverpool"
    },
    {
      id: 2,
      category: "Press Releases",
      date: "July, 2026",
      month: "July",
      year: "2026",
      industry: "Healthcare",
      title: "ONE Simulation Establishes New UK Regional Headquarters in Cardiff, Wales",
      summary: "New Cardiff hub will support NHS partnerships, clinical training initiatives, technical operations and research collaborations across the UK and Europe.",
      image: ukHqImg,
      imageFit: "object-contain bg-[#179bd7]",
      link: "/insights/press-release/global-expansion"
    },
    {
      id: 3,
      category: "Press Releases",
      date: "August, 2026",
      month: "August",
      year: "2026",
      industry: "Radiology",
      title: "ONE Simulation Showcases Advanced Interventional Radiology & Ultrasound Solutions at SonoSummit 2026",
      summary: "At SonoSummit 2026 in Chennai, ONE Simulation presented its Fusion Sim platform alongside state-of-the-art fetal therapy and ultrasound-guided interventional radiology (IR) simulation modules.",
      image: sonoImg,
      link: "/insights/press-release/sonosummit-2026"
    }
  ];

  // Filtering Logic (Excludes the top featured press release to avoid duplication)
  const filteredReleases = allReleases.slice(1).filter((item) => {
    const matchesTab = activeTab === "Press Releases" ? item.category === "Press Releases" : item.category === activeTab;
    const matchesSearch = searchQuery === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMonth = selectedMonth === "" || item.month === selectedMonth;
    const matchesYear = selectedYear === "" || item.year === selectedYear;

    return matchesTab && matchesSearch && matchesMonth && matchesYear;
  });

  const itemsPerPage = 3;
  const totalPages = Math.ceil(filteredReleases.length / itemsPerPage) || 1;
  const paginatedReleases = filteredReleases.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <SEO
        title="Press Releases | ONE Simulation"
        description="Official Press Releases, news, and deployment updates from ONE Simulation."
        keywords={["ONE Simulation Press Release", "Liverpool Fetal Therapy Skill Lab", "Medical Simulator"]}
      />

      {/* Top Header Banner */}
      <div
        className="relative w-full pt-20 md:pt-24 pb-10 md:pb-14 bg-slate-950 bg-cover bg-right bg-no-repeat flex items-center px-4 sm:px-6 md:px-16 min-h-[160px] md:min-h-[200px]"
        style={{ backgroundImage: `url(${bgBanner})` }}
      >
        <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center gap-1.5 sm:gap-3 text-white text-sm sm:text-lg md:text-2xl font-medium">
          <Link to="/" className="hover:text-cyan-400 transition-colors whitespace-nowrap">Home</Link>
          <span className="text-gray-400 text-xs sm:text-sm font-bold">❯</span>
          <span className="text-gray-300 font-medium whitespace-nowrap">Insight</span>
          <span className="text-gray-400 text-xs sm:text-sm font-bold">❯</span>
          <span className="text-white font-semibold text-base sm:text-xl md:text-3xl whitespace-nowrap">Press Releases</span>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-16 py-10 md:py-14">

        {/* Top Featured Press Release Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center mb-16">
          {/* Left Column: Featured Text */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-[#e2f7f7] text-[#008990] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
                LATEST FEATURED
              </span>
              <span className="text-xs text-slate-400 font-medium">August, 2026</span>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-slate-900 leading-tight">
              <Link to="/insights/press-release/liverpool" className="hover:text-[#008990] transition-colors">
                ONE Simulation Deploys First UK Fetal Therapy Skills Lab at Liverpool Women’s Hospital
              </Link>
            </h1>

            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              ONE Simulation, a medical simulation technology company focused on advancing hands-on clinical training, has successfully installed and deployed the first UK Fetal Therapy Skills Lab at Liverpool Women’s Hospital.
            </p>

            <div className="pt-2">
              <Link
                to="/insights/press-release/liverpool"
                className="inline-flex items-center gap-2 text-[#008990] hover:text-[#01c2cc] font-bold text-sm transition-colors"
              >
                Read the Full Release <span className="text-base">➔</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Featured Image */}
          <div className="lg:col-span-6">
            <Link to="/insights/press-release/liverpool" className="block rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-white hover:opacity-95 transition-opacity">
              <img
                src={liverpoolImg}
                alt="ONE Simulation First UK Deployment at Liverpool Women's Hospital"
                className="w-full h-auto object-cover max-h-[380px]"
              />
            </Link>
          </div>
        </section>

        {/* Filter and Search Toolbar (Full Screen Page Width Breakout) */}
        <section className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen mb-10 bg-[#191a35] shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 py-3 sm:py-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 text-white">

            {/* Left Side: Navigation Tabs */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  setActiveTab("Press Releases");
                  setSearchQuery("");
                  setSelectedMonth("");
                  setSelectedYear("");
                  setCurrentPage(1);
                }}
                className="text-gray-400 hover:text-white p-1.5 transition-colors"
                title="Reset Filters"
              >
                <span className="text-lg sm:text-xl font-bold">←</span>
              </button>

              <div className="flex items-center gap-1.5 sm:gap-3 text-sm sm:text-base font-semibold">
                {tabs.map((tab, idx) => (
                  <React.Fragment key={tab}>
                    {idx > 0 && <span className="text-gray-600 font-normal">|</span>}
                    <button
                      onClick={() => {
                        setActiveTab(tab);
                        setCurrentPage(1);
                      }}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md transition-all ${activeTab === tab
                        ? "bg-[#2d2f5a] text-white shadow-sm font-bold text-sm sm:text-base md:text-lg"
                        : "text-gray-300 hover:text-white"
                        }`}
                    >
                      {tab}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right Side: Search Bar + Sort & Filters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6">
              {/* Search Bar */}
              <div className="w-full sm:w-56 md:w-64 relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-[#111227] text-white text-xs sm:text-sm md:text-base placeholder-gray-400 px-3.5 sm:px-4 py-2 pr-9 rounded-md border border-white/10 focus:outline-none focus:border-cyan-400"
                />
                <svg
                  className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Sort By Controls */}
              <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-base text-gray-300 justify-between sm:justify-start">
                <span className="font-semibold text-gray-400 text-xs sm:text-sm hidden sm:inline">Sort By:</span>

                <div className="flex items-center gap-3">
                  <select
                    value={selectedMonth}
                    onChange={(e) => {
                      setSelectedMonth(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent text-gray-200 text-xs sm:text-sm md:text-base focus:outline-none cursor-pointer border-b border-gray-600 pb-0.5 hover:text-white"
                  >
                    <option value="" className="bg-[#191a35] text-white">Month</option>
                    <option value="September" className="bg-[#191a35] text-white">September</option>
                    <option value="August" className="bg-[#191a35] text-white">August</option>
                    <option value="July" className="bg-[#191a35] text-white">July</option>
                    <option value="June" className="bg-[#191a35] text-white">June</option>
                    <option value="May" className="bg-[#191a35] text-white">May</option>
                  </select>

                  <select
                    value={selectedYear}
                    onChange={(e) => {
                      setSelectedYear(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent text-gray-200 text-xs sm:text-sm md:text-base focus:outline-none cursor-pointer border-b border-gray-600 pb-0.5 hover:text-white"
                  >
                    <option value="" className="bg-[#191a35] text-white">Year</option>
                    <option value="2026" className="bg-[#191a35] text-white">2026</option>
                    <option value="2025" className="bg-[#191a35] text-white">2025</option>
                  </select>

                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedMonth("");
                      setSelectedYear("");
                      setCurrentPage(1);
                    }}
                    className="p-1 hover:text-white transition-colors text-gray-400 ml-1"
                    title="Reset Filters"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Press Release Cards List */}
        <section className="space-y-6 mb-12">
          {paginatedReleases.length > 0 ? (
            paginatedReleases.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center justify-between gap-6"
              >
                {/* Left Side: Content */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={item.link || "#"}
                      className="inline-flex items-center gap-2 text-[#008990] hover:text-[#01c2cc] font-bold text-sm transition-colors"
                    >
                      Read Press Release <span className="text-base">➔</span>
                    </Link>
                  </div>
                </div>

                {/* Right Side: Image Thumbnail */}
                <div className="w-full md:w-64 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-36 ${item.imageFit || "object-cover"} rounded-xl shadow-sm border border-slate-100`}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <p className="text-slate-500 font-medium text-base">No press releases found matching your search criteria.</p>
            </div>
          )}
        </section>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <section className="flex items-center justify-center gap-2 py-4">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center text-sm font-semibold transition-all ${currentPage === 1
                ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
            >
              ❮
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${currentPage === page
                  ? "bg-[#008990] text-white border border-[#008990] shadow-sm"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center text-sm font-semibold transition-all ${currentPage === totalPages
                ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
            >
              ❯
            </button>
          </section>
        )}
      </main>
    </div>
  );
};

export default PressRelease;
