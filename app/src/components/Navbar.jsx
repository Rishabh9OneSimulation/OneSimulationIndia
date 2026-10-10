import React, { useState, useRef, useEffect } from "react";
import logo from "../assets/oneSimulationLogo.png"
import { Link, useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSkillSubmenuOpen, setIsSkillSubmenuOpen] = useState(false);
  const [isFetalSubmenuOpen, setIsFetalSubmenuOpen] = useState(false);
  const [isGynaeSubmenuOpen, setIsGynaeSubmenuOpen] = useState(false);
  const [isBiopsySubmenuOpen, setIsBiopsySubmenuOpen] = useState(false);
  const [isMskSubmenuOpen, setIsMskSubmenuOpen] = useState(false);
  const [isIndividualSubmenuOpen, setIsIndividualSubmenuOpen] = useState(false);
  const [isCtSubmenuOpen, setIsCtSubmenuOpen] = useState(false);
  const [isMriSubmenuOpen, setIsMriSubmenuOpen] = useState(false);
  const [isInsightsDropdownOpen, setIsInsightsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobilePortfolioOpen, setIsMobilePortfolioOpen] = useState(false);
  const [isMobileSkillOpen, setIsMobileSkillOpen] = useState(false);
  const [isMobileFetalOpen, setIsMobileFetalOpen] = useState(false);
  const [isMobileGynaeOpen, setIsMobileGynaeOpen] = useState(false);
  const [isMobileBiopsyOpen, setIsMobileBiopsyOpen] = useState(false);
  const [isMobileMskOpen, setIsMobileMskOpen] = useState(false);
  const [isMobileIndividualOpen, setIsMobileIndividualOpen] = useState(false);
  const [isMobileCtOpen, setIsMobileCtOpen] = useState(false);
  const [isMobileMriOpen, setIsMobileMriOpen] = useState(false);
  const [isMobileInsightsOpen, setIsMobileInsightsOpen] = useState(false);
  const [isDoctorsOpen, setIsDoctorsOpen] = useState(false);
  const [isAlliedOpen, setIsAlliedOpen] = useState(false);
  const [isNursingOpen, setIsNursingOpen] = useState(false);
  const [isDocIndividualOpen, setIsDocIndividualOpen] = useState(false);
  const [isDocMskOpen, setIsDocMskOpen] = useState(false);
  const [isDocFetalOpen, setIsDocFetalOpen] = useState(false);
  const [isDocGynaeOpen, setIsDocGynaeOpen] = useState(false);
  const [isDocBiopsyOpen, setIsDocBiopsyOpen] = useState(false);
  const [isAlliedCtOpen, setIsAlliedCtOpen] = useState(false);
  const [isAlliedMriOpen, setIsAlliedMriOpen] = useState(false);

  const [isMobileDoctorsOpen, setIsMobileDoctorsOpen] = useState(false);
  const [isMobileAlliedOpen, setIsMobileAlliedOpen] = useState(false);
  const [isMobileNursingOpen, setIsMobileNursingOpen] = useState(false);
  const [isMobileDocIndividualOpen, setIsMobileDocIndividualOpen] = useState(false);
  const [isMobileDocMskOpen, setIsMobileDocMskOpen] = useState(false);
  const [isMobileDocFetalOpen, setIsMobileDocFetalOpen] = useState(false);
  const [isMobileDocGynaeOpen, setIsMobileDocGynaeOpen] = useState(false);
  const [isMobileDocBiopsyOpen, setIsMobileDocBiopsyOpen] = useState(false);
  const [isMobileAlliedCtOpen, setIsMobileAlliedCtOpen] = useState(false);
  const [isMobileAlliedMriOpen, setIsMobileAlliedMriOpen] = useState(false);
  const dropdownRef = useRef(null);
  const insightsDropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileToggleRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
        setIsSkillSubmenuOpen(false);
        setIsFetalSubmenuOpen(false);
        setIsGynaeSubmenuOpen(false);
        setIsBiopsySubmenuOpen(false);
        setIsMskSubmenuOpen(false);
        setIsIndividualSubmenuOpen(false);
        setIsCtSubmenuOpen(false);
        setIsMriSubmenuOpen(false);
        setIsDoctorsOpen(false);
        setIsAlliedOpen(false);
        setIsNursingOpen(false);
        setIsDocIndividualOpen(false);
        setIsDocMskOpen(false);
        setIsDocFetalOpen(false);
        setIsDocGynaeOpen(false);
        setIsDocBiopsyOpen(false);
        setIsAlliedCtOpen(false);
        setIsAlliedMriOpen(false);
      }
      if (insightsDropdownRef.current && !insightsDropdownRef.current.contains(event.target)) {
        setIsInsightsDropdownOpen(false);
      }
      // Ignore clicks on the mobile toggle button itself
      if (mobileToggleRef.current && mobileToggleRef.current.contains(event.target)) {
        return;
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
        setIsMobilePortfolioOpen(false);
        setIsMobileSkillOpen(false);
        setIsMobileFetalOpen(false);
        setIsMobileGynaeOpen(false);
        setIsMobileBiopsyOpen(false);
        setIsMobileMskOpen(false);
        setIsMobileIndividualOpen(false);
        setIsMobileCtOpen(false);
        setIsMobileMriOpen(false);
        setIsMobileInsightsOpen(false);
        setIsMobileDoctorsOpen(false);
        setIsMobileAlliedOpen(false);
        setIsMobileNursingOpen(false);
        setIsMobileDocIndividualOpen(false);
        setIsMobileDocMskOpen(false);
        setIsMobileDocFetalOpen(false);
        setIsMobileDocGynaeOpen(false);
        setIsMobileDocBiopsyOpen(false);
        setIsMobileAlliedCtOpen(false);
        setIsMobileAlliedMriOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // inside Navbar component (import useLocation if needed)
  const handleContactScroll = (e) => {
    e.preventDefault();
    // try to find element with id 'contact' (footer)
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile menu if open
      setIsMobileMenuOpen(false);
    } else {
      // fallback: navigate to /contact if no element found
      navigate('/contact');
    }
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    setIsSkillSubmenuOpen(false);
    setIsFetalSubmenuOpen(false);
    setIsGynaeSubmenuOpen(false);
    setIsBiopsySubmenuOpen(false);
    setIsMskSubmenuOpen(false);
    setIsIndividualSubmenuOpen(false);
    setIsCtSubmenuOpen(false);
    setIsMriSubmenuOpen(false);
    setIsDoctorsOpen(false);
    setIsAlliedOpen(false);
    setIsNursingOpen(false);
    setIsDocIndividualOpen(false);
    setIsDocMskOpen(false);
    setIsDocFetalOpen(false);
    setIsDocGynaeOpen(false);
    setIsDocBiopsyOpen(false);
    setIsAlliedCtOpen(false);
    setIsAlliedMriOpen(false);
    setIsInsightsDropdownOpen(false); // Close insights dropdown
  };



  const toggleInsightsDropdown = () => {
    setIsInsightsDropdownOpen(!isInsightsDropdownOpen);
    setIsDropdownOpen(false); // Close main portfolio dropdown
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    // close desktop dropdowns when opening mobile menu
    setIsDropdownOpen(false);
    setIsSkillSubmenuOpen(false);
    setIsFetalSubmenuOpen(false);
    setIsGynaeSubmenuOpen(false);
    setIsBiopsySubmenuOpen(false);
    setIsMskSubmenuOpen(false);
    setIsIndividualSubmenuOpen(false);
    setIsCtSubmenuOpen(false);
    setIsMriSubmenuOpen(false);
    setIsDoctorsOpen(false);
    setIsAlliedOpen(false);
    setIsNursingOpen(false);
    setIsDocIndividualOpen(false);
    setIsDocMskOpen(false);
    setIsDocFetalOpen(false);
    setIsDocGynaeOpen(false);
    setIsDocBiopsyOpen(false);
    setIsAlliedCtOpen(false);
    setIsAlliedMriOpen(false);
    setIsInsightsDropdownOpen(false);
    // reset mobile accordions when closing
    if (isMobileMenuOpen) {
      setIsMobilePortfolioOpen(false);
      setIsMobileSkillOpen(false);
      setIsMobileFetalOpen(false);
      setIsMobileGynaeOpen(false);
      setIsMobileBiopsyOpen(false);
      setIsMobileMskOpen(false);
      setIsMobileIndividualOpen(false);
      setIsMobileCtOpen(false);
      setIsMobileMriOpen(false);
      setIsMobileInsightsOpen(false);
      setIsMobileDoctorsOpen(false);
      setIsMobileAlliedOpen(false);
      setIsMobileNursingOpen(false);
      setIsMobileDocIndividualOpen(false);
      setIsMobileDocMskOpen(false);
      setIsMobileDocFetalOpen(false);
      setIsMobileDocGynaeOpen(false);
      setIsMobileDocBiopsyOpen(false);
      setIsMobileAlliedCtOpen(false);
      setIsMobileAlliedMriOpen(false);
    }
  };

  const handleSkillHover = () => {
    setIsSkillSubmenuOpen(true);
    setIsFetalSubmenuOpen(false);
    setIsGynaeSubmenuOpen(false);
    setIsBiopsySubmenuOpen(false);
  };

  const handleSkillLeave = () => {
    setIsSkillSubmenuOpen(false);
  };

  const handleFetalHover = () => {
    setIsFetalSubmenuOpen(true);
    setIsSkillSubmenuOpen(false);
    setIsGynaeSubmenuOpen(false);
    setIsBiopsySubmenuOpen(false);
  };

  const handleFetalLeave = () => {
    setIsFetalSubmenuOpen(false);
  };

  const handleGynaeHover = () => {
    setIsGynaeSubmenuOpen(true);
    setIsSkillSubmenuOpen(false);
    setIsFetalSubmenuOpen(false);
    setIsBiopsySubmenuOpen(false);
  };

  const handleGynaeLeave = () => {
    setIsGynaeSubmenuOpen(false);
  };

  const handleBiopsyHover = () => {
    setIsBiopsySubmenuOpen(true);
    setIsSkillSubmenuOpen(false);
    setIsFetalSubmenuOpen(false);
    setIsGynaeSubmenuOpen(false);
  };

  const handleBiopsyLeave = () => {
    setIsBiopsySubmenuOpen(false);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo(0, 0);
  };



  return (
    <nav className="w-full bg-white/70 backdrop-blur-md border-b border-gray-200 shadow fixed top-0 left-0 z-50 transition-all duration-300 relative">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2 pl-4">
          <img
            src={logo}
            alt="One Simulation Logo"
            className="h-14 rounded-md cursor-pointer"
            onClick={handleHomeClick}
          />
        </div>
        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 text-base">
          <li>
            <a href="/" onClick={handleHomeClick} className="hover:text-blue-600 font-medium">Home</a>
          </li>
          <li>
            <Link to="/about-us" className="hover:text-blue-600 font-medium">About Us</Link>
          </li>

          {/* Our Solutions Dropdown */}
          <li className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="flex items-center gap-1 hover:text-blue-600 font-medium transition-colors cursor-pointer"
            >
              Our Solutions
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div
                className="absolute top-full left-0 mt-1 w-72 bg-white rounded-md shadow-xl border border-gray-200 py-1 z-50"
              >
                <div className="py-1">
                  {/* Doctors Category with Submenu */}
                  <div className="relative">
                    <div
                      className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                      onClick={() => {
                        setIsDoctorsOpen(!isDoctorsOpen);
                        setIsAlliedOpen(false);
                        setIsNursingOpen(false);
                        setIsIndividualSubmenuOpen(false);
                        setIsCtSubmenuOpen(false);
                        setIsMriSubmenuOpen(false);
                        setIsMskSubmenuOpen(false);
                        setIsFetalSubmenuOpen(false);
                        setIsGynaeSubmenuOpen(false);
                        setIsBiopsySubmenuOpen(false);
                      }}
                    >
                      <span className="font-semibold text-gray-800">Doctors</span>
                      <svg className={`w-4 h-4 text-gray-400 transition-transform ${isDoctorsOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>

                    {/* Doctors Category Submenu */}
                    {isDoctorsOpen && (
                      <div className="absolute left-full top-0 ml-1 w-72 bg-white rounded-md shadow-xl border border-gray-200 py-1 z-50">
                        {/* Individual Task Series */}
                        {/* Individual Task Series */}
                        <div className="relative">
                          <Link
                            to="/portfolio/individual-task-series"
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              setIsDoctorsOpen(false);
                            }}
                          >
                            Individual Task Series
                          </Link>
                        </div>

                        {/* MSK Intervention Series */}
                        <div className="relative">
                          <Link
                            to="/portfolio/msk-series"
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              setIsDoctorsOpen(false);
                            }}
                          >
                            MSK Intervention Series
                          </Link>
                        </div>

                        {/* Fetal Intervention Series */}
                        <div className="relative">
                          <Link
                            to="/portfolio/fetal-intervention"
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              setIsDoctorsOpen(false);
                            }}
                          >
                            Fetal Intervention (Feto Craft) Series
                          </Link>
                        </div>

                        {/* Gynae Intervention Series */}
                        {/* Gynae Intervention Series */}
                        <div className="relative">
                          <Link
                            to="/portfolio/gynae-series"
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              setIsDoctorsOpen(false);
                            }}
                          >
                            Gynae Intervention Series
                          </Link>
                        </div>

                        {/* Biopsy Series */}
                        <div className="relative">
                          <Link
                            to="/portfolio/biopsy-series"
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              setIsDoctorsOpen(false);
                            }}
                          >
                            Biopsy Series
                          </Link>
                        </div>

                        {/* Vascular Intervention */}
                        <div className="relative">
                          <Link
                            to="/portfolio/vascular-intervention"
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 font-medium cursor-pointer"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              setIsDoctorsOpen(false);
                            }}
                          >
                            Vascular Intervention
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Allied health science Category with Submenu */}
                  <div className="relative">
                    <div
                      className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                      onClick={() => {
                        setIsAlliedOpen(!isAlliedOpen);
                        setIsDoctorsOpen(false);
                        setIsNursingOpen(false);
                        setIsIndividualSubmenuOpen(false);
                        setIsCtSubmenuOpen(false);
                        setIsMriSubmenuOpen(false);
                        setIsMskSubmenuOpen(false);
                        setIsFetalSubmenuOpen(false);
                        setIsGynaeSubmenuOpen(false);
                        setIsBiopsySubmenuOpen(false);
                      }}
                    >
                      <span className="font-semibold text-gray-800">Allied health science</span>
                      <svg className={`w-4 h-4 text-gray-400 transition-transform ${isAlliedOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>

                    {/* Allied Category Submenu */}
                    {isAlliedOpen && (
                      <div className="absolute left-full top-0 ml-1 w-72 bg-white rounded-md shadow-xl border border-gray-200 py-1 z-50">
                        {/* CT Simulator Series */}
                        <div className="relative">
                          <div
                            className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                            onClick={() => {
                              setIsAlliedCtOpen(!isAlliedCtOpen);
                              setIsAlliedMriOpen(false);
                            }}
                          >
                            <span>CT Simulator Series</span>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${isAlliedCtOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                          {isAlliedCtOpen && (
                            <div className="absolute left-full top-0 ml-1 w-72 bg-white rounded-md shadow-xl border border-gray-200 py-1 z-50">
                              <Link to="/portfolio/ct-simulation" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-50" onClick={() => { setIsDropdownOpen(false); setIsAlliedOpen(false); setIsAlliedCtOpen(false); }}>Simtom Pro</Link>
                              <Link to="/portfolio/simtom-expert" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50" onClick={() => { setIsDropdownOpen(false); setIsAlliedOpen(false); setIsAlliedCtOpen(false); }}>Simtom Expert</Link>
                            </div>
                          )}
                        </div>

                        {/* MRI Simulator Series */}
                        <div className="relative">
                          <div
                            className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                            onClick={() => {
                              setIsAlliedMriOpen(!isAlliedMriOpen);
                              setIsAlliedCtOpen(false);
                            }}
                          >
                            <span>MRI Simulator Series</span>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${isAlliedMriOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                          {isAlliedMriOpen && (
                            <div className="absolute left-full top-0 ml-1 w-72 bg-white rounded-md shadow-xl border border-gray-200 py-1 z-50">
                              <Link to="/portfolio/mri-simulator" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-50" onClick={() => { setIsDropdownOpen(false); setIsAlliedOpen(false); setIsAlliedMriOpen(false); }}>MYRA sim Pro</Link>
                              <Link to="/portfolio/myra-sim-expert" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50" onClick={() => { setIsDropdownOpen(false); setIsAlliedOpen(false); setIsAlliedMriOpen(false); }}>MYRA sim Expert</Link>
                            </div>
                          )}
                        </div>

                        {/* X Ray Simulator Series */}
                        <Link
                          to="/portfolio/xray-simulator"
                          className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100"
                          onClick={() => { setIsDropdownOpen(false); setIsAlliedOpen(false); }}
                        >
                          <span>X Ray Simulator Series</span>
                        </Link>

                        {/* USG Simulator Series */}
                        <Link
                          to="/portfolio/usg-simulator"
                          className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100"
                          onClick={() => { setIsDropdownOpen(false); setIsAlliedOpen(false); }}
                        >
                          <span>USG Simulator Series</span>
                        </Link>

                        {/* SLaaS */}
                        <Link
                          to="/portfolio/slaas"
                          className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          onClick={() => { setIsDropdownOpen(false); setIsAlliedOpen(false); }}
                        >
                          <span>SLaaS</span>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Nursing Category with Submenu */}
                  <div className="relative">
                    <div
                      className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                      onClick={() => {
                        setIsNursingOpen(!isNursingOpen);
                        setIsDoctorsOpen(false);
                        setIsAlliedOpen(false);
                        setIsIndividualSubmenuOpen(false);
                        setIsCtSubmenuOpen(false);
                        setIsMriSubmenuOpen(false);
                        setIsMskSubmenuOpen(false);
                        setIsFetalSubmenuOpen(false);
                        setIsGynaeSubmenuOpen(false);
                        setIsBiopsySubmenuOpen(false);
                      }}
                    >
                      <span className="font-semibold text-gray-800">Nursing</span>
                      <svg className={`w-4 h-4 text-gray-400 transition-transform ${isNursingOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>

                    {/* Nursing Category Submenu */}
                    {isNursingOpen && (
                      <div className="absolute left-full top-0 ml-1 w-72 bg-white rounded-md shadow-xl border border-gray-200 py-1 z-50">
                        {/* Maternity Series */}
                        <Link
                          to="/portfolio/meera-simulator"
                          className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100"
                          onClick={() => { setIsDropdownOpen(false); setIsNursingOpen(false); }}
                        >
                          <span>Maternity Series</span>
                        </Link>

                        {/* Suture pads */}
                        <Link
                          to="/portfolio/suture-pad"
                          className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          onClick={() => { setIsDropdownOpen(false); setIsNursingOpen(false); }}
                        >
                          <span>Suture pads</span>
                        </Link>
                      </div>
                    )}
                  </div>



                </div>
              </div>
            )}
          </li>
          <li>
            <Link to="/life" className="hover:text-blue-600 font-medium">Life@ONESimulation</Link>
          </li>

          {/* Insights Dropdown */}
          <li className="relative" ref={insightsDropdownRef}>
            <button
              onClick={toggleInsightsDropdown}
              className="flex items-center gap-1 hover:text-blue-600 font-medium transition-colors cursor-pointer"
            >
              Insights
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isInsightsDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Insights Dropdown Menu */}
            {isInsightsDropdownOpen && (
              <div
                className="absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-xl border border-gray-200 py-1 z-50"
              >
                <a
                  href="/#testimonials"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsInsightsDropdownOpen(false);
                    // Check if we're on the homepage
                    if (window.location.pathname === '/') {
                      const el = document.getElementById('testimonials');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                      // Navigate to homepage then scroll
                      navigate('/');
                      setTimeout(() => {
                        const el = document.getElementById('testimonials');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 100);
                    }
                  }}
                >
                  Testimonial
                </a>
                <Link
                  to="/insights/press-release"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100"
                  onClick={() => setIsInsightsDropdownOpen(false)}
                >
                  Press Release
                </Link>
                <Link
                  to="/insights/partner-with-us"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100"
                  onClick={() => setIsInsightsDropdownOpen(false)}
                >
                  Partner with us
                </Link>
                <Link
                  to="/insights/publication"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setIsInsightsDropdownOpen(false)}
                >
                  Publication
                </Link>
                <Link
                  to="/portfolio-brochure"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-t border-gray-100"
                  onClick={() => setIsInsightsDropdownOpen(false)}
                >
                  Product Portfolio
                </Link>
              </div>
            )}
          </li>

          <li>
            <Link to="/career" className="hover:text-blue-600 font-medium">Career</Link>
          </li>
        </ul>
        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden md:block bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] hover:cursor-pointer text-white font-semibold px-6 py-3 rounded-full shadow transition text-base">Contact Us</Link>
          {/* <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-5 py-2 rounded-full transition">STORE</button> */}
        </div>
        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button ref={mobileToggleRef} onClick={toggleMobileMenu} className="text-gray-700 focus:outline-none relative z-50 p-2" aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isMobileMenuOpen}>
            {isMobileMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>
      {/* Mobile menu panel */}
      {isMobileMenuOpen && (
        <div ref={mobileMenuRef} className="md:hidden bg-white border-t border-gray-200 shadow-sm absolute left-0 right-0 top-full z-40">
          <div className="px-4 py-3">
            <a href="/" onClick={(e) => { e.preventDefault(); handleHomeClick(e); setIsMobileMenuOpen(false); }} className="block text-gray-700 py-3 text-base font-medium">Home</a>
            <Link to="/about-us" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-3 text-base font-medium">About Us</Link>

            {/* Our Solutions accordion */}
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 text-gray-700 text-base font-medium"
              onClick={(e) => {
                e.stopPropagation();
                setIsMobilePortfolioOpen(!isMobilePortfolioOpen);
              }}
              aria-expanded={isMobilePortfolioOpen}
            >
              <span>Our Solutions</span>
              <svg className={`w-5 h-5 transition-transform ${isMobilePortfolioOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {isMobilePortfolioOpen && (
              <div className="pl-3 pb-2 border-l border-gray-200">
                {/* Doctors Category Accordion */}
                <button
                  type="button"
                  className="w-full flex items-center justify-between py-2 text-gray-700 text-base font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMobileDoctorsOpen(!isMobileDoctorsOpen);
                    setIsMobileAlliedOpen(false);
                    setIsMobileNursingOpen(false);
                    // Close others
                    setIsMobileIndividualOpen(false);
                    setIsMobileCtOpen(false);
                    setIsMobileMriOpen(false);
                    setIsMobileMskOpen(false);
                    setIsMobileFetalOpen(false);
                    setIsMobileGynaeOpen(false);
                    setIsMobileBiopsyOpen(false);
                  }}
                  aria-expanded={isMobileDoctorsOpen}
                >
                  <span>Doctors</span>
                  <svg className={`w-5 h-5 transition-transform ${isMobileDoctorsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {isMobileDoctorsOpen && (
                  <div className="pl-3 pb-1 border-l border-gray-200">
                    {/* Individual Task series */}
                    <Link
                      to="/portfolio/individual-task-series"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-gray-700 py-2 text-base font-medium"
                    >
                      Individual Task Series
                    </Link>

                    {/* MSK Intervention Series */}
                    <Link
                      to="/portfolio/msk-series"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-gray-700 py-2 text-base font-medium"
                    >
                      MSK Intervention Series
                    </Link>

                    {/* Fetal Intervention */}
                    <Link
                      to="/portfolio/fetal-intervention"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-gray-700 py-2 text-base font-medium"
                    >
                      Fetal Intervention Series
                    </Link>

                    {/* Gynae Intervention */}
                    {/* Gynae Intervention */}
                    <Link
                      to="/portfolio/gynae-series"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-gray-700 py-2 text-base font-medium"
                    >
                      Gynae Intervention Series
                    </Link>

                    {/* USG Guided Biopsy */}
                    <Link
                      to="/portfolio/biopsy-series"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-gray-700 py-2 text-base font-medium"
                    >
                      Biopsy Series
                    </Link>

                    {/* Vascular Intervention */}
                    <Link
                      to="/portfolio/vascular-intervention"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-gray-700 py-2 text-base font-medium"
                    >
                      Vascular Intervention
                    </Link>
                  </div>
                )}

                {/* Allied health science Category Accordion */}
                <button
                  type="button"
                  className="w-full flex items-center justify-between py-2 text-gray-700 text-base font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMobileAlliedOpen(!isMobileAlliedOpen);
                    setIsMobileDoctorsOpen(false);
                    setIsMobileNursingOpen(false);
                    // Close others
                    setIsMobileIndividualOpen(false);
                    setIsMobileCtOpen(false);
                    setIsMobileMriOpen(false);
                    setIsMobileMskOpen(false);
                    setIsMobileFetalOpen(false);
                    setIsMobileGynaeOpen(false);
                    setIsMobileBiopsyOpen(false);
                  }}
                  aria-expanded={isMobileAlliedOpen}
                >
                  <span>Allied health science</span>
                  <svg className={`w-5 h-5 transition-transform ${isMobileAlliedOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {isMobileAlliedOpen && (
                  <div className="pl-3 pb-1 border-l border-gray-200">
                    {/* CT Simulator series */}
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-2 text-gray-700 text-base font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMobileAlliedCtOpen(!isMobileAlliedCtOpen);
                        setIsMobileAlliedMriOpen(false);
                      }}
                      aria-expanded={isMobileAlliedCtOpen}
                    >
                      <span>CT Simulator Series</span>
                      <svg className={`w-5 h-5 transition-transform ${isMobileAlliedCtOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {isMobileAlliedCtOpen && (
                      <div className="pl-3 pb-1 border-l border-gray-200">
                        <Link to="/portfolio/ct-simulation" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">Simtom Pro</Link>
                        <Link to="/portfolio/simtom-expert" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">Simtom Expert</Link>
                      </div>
                    )}

                    {/* MRI Simulator series */}
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-2 text-gray-700 text-base font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMobileAlliedMriOpen(!isMobileAlliedMriOpen);
                        setIsMobileAlliedCtOpen(false);
                      }}
                      aria-expanded={isMobileAlliedMriOpen}
                    >
                      <span>MRI Simulator Series</span>
                      <svg className={`w-5 h-5 transition-transform ${isMobileAlliedMriOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {isMobileAlliedMriOpen && (
                      <div className="pl-3 pb-1 border-l border-gray-200">
                        <Link to="/portfolio/mri-simulator" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">MYRA sim Pro</Link>
                        <Link to="/portfolio/myra-sim-expert" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">MYRA sim Expert</Link>
                      </div>
                    )}

                    {/* X Ray Simulator series */}
                    <Link to="/portfolio/xray-simulator" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">X Ray Simulator Series</Link>

                    {/* USG Simulator series */}
                    <Link to="/portfolio/usg-simulator" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">USG Simulator Series</Link>

                    {/* SLaaS */}
                    <Link to="/portfolio/slaas" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">SLaaS</Link>
                  </div>
                )}

                {/* Nursing Category Accordion */}
                <button
                  type="button"
                  className="w-full flex items-center justify-between py-2 text-gray-700 text-base font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMobileNursingOpen(!isMobileNursingOpen);
                    setIsMobileDoctorsOpen(false);
                    setIsMobileAlliedOpen(false);
                    // Close others
                    setIsMobileIndividualOpen(false);
                    setIsMobileCtOpen(false);
                    setIsMobileMriOpen(false);
                    setIsMobileMskOpen(false);
                    setIsMobileFetalOpen(false);
                    setIsMobileGynaeOpen(false);
                    setIsMobileBiopsyOpen(false);
                  }}
                  aria-expanded={isMobileNursingOpen}
                >
                  <span>Nursing</span>
                  <svg className={`w-5 h-5 transition-transform ${isMobileNursingOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {isMobileNursingOpen && (
                  <div className="pl-3 pb-1 border-l border-gray-200">
                    <Link to="/portfolio/meera-simulator" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">Maternity Series</Link>
                    <Link to="/portfolio/suture-pad" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base font-medium">Suture pads</Link>
                  </div>
                )}


              </div>
            )}

            {/* Insights accordion */}
            <button
              className="w-full flex items-center justify-between py-3 text-gray-700 text-base font-medium"
              onClick={() => setIsMobileInsightsOpen(!isMobileInsightsOpen)}
              aria-expanded={isMobileInsightsOpen}
            >
              <span>Insights</span>
              <svg className={`w-5 h-5 transition-transform ${isMobileInsightsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {isMobileInsightsOpen && (
              <div className="pl-3 pb-2 border-l border-gray-200">
                <a
                  href="/#testimonials"
                  className="block text-gray-700 py-2 text-base cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    if (window.location.pathname === '/') {
                      const el = document.getElementById('testimonials');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                      navigate('/');
                      setTimeout(() => {
                        const el = document.getElementById('testimonials');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 100);
                    }
                  }}
                >Testimonial</a>
                <Link to="/insights/press-release" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base">Press Release</Link>
                <Link to="/insights/partner-with-us" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base">Partner with us</Link>
                <Link to="/insights/publication" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base">Publication</Link>
                <Link to="/portfolio-brochure" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-2 text-base">Product Portfolio</Link>
              </div>
            )}

            <Link to="/life" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-3 text-base font-medium">Life@ONESimulation</Link>
            <Link to="/career" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 py-3 text-base font-medium">Career</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white font-semibold px-6 py-3 rounded-full text-center mt-2 text-base">Contact Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
