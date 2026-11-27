// // import { useState } from 'react'
// import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
// import { useEffect } from 'react'
// import Navbar from './components/Navbar'
// import HeroSection from './components/HeroSection'
// // import Content1 from './components/Lateruse1'
// import Content2 from './components/Content2'
// import Content4 from './components/Content4'
// import Content5 from './components/Content5'
// import Footer from './components/Footer'
// import AboutUs from './components/AboutUs'
// import Content0 from './components/Content0'
// import Content1 from './components/Content1'
// import Content6 from './components/Content6'
// import Content7 from './components/Content7'
// import BullEyeOrderPage from './components/BullEyeOrderPage'
// import RadiationFreeCTOrderPage from './components/RadiationFreeCTOrderPage'
// import SutureMimixOrderPage from './components/SutureMimixOrderPage'
// import FetalTherapyOrderPage from './components/FetalTherapyOrderPage'
// import CheckoutPage from './components/CheckoutPage'
// import ProductList from './components/ProductList'
// import BrochureDownloadPage from './components/BrochureDownloadPage'
// import CTSimulator from './components/CTSimulator'
// import SuturePad from './components/SuturePad'
// import BullsEye from './components/BullsEye'
// import Career from './components/Career'
// import BookADemo from './components/BookADemo'
// import PressRelease from './components/PressRelease'
// import ComingSoon from './components/ComingSoon'
// import AmnioSimulator from './components/AmnioSimulator'
// import CVSSimulator from './components/CVSSimulator'
// import IUTSimulator from './components/IUTSimulator'
// import FetalReductionSimulator from './components/FetalReductionSimulator'
// import RFASimulator from './components/RFASimulator'
// import SeldingerSimulator from './components/SeldingerSimulator'
// import TTTSSimulator from './components/TTTSSimulator'
// import FetalShuntSimulator from './components/FetalShuntSimulator'
// import BipolarCordSimulator from './components/BipolarCordSimulator'
// import './App.css'



// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);

//   return null;
// }


// const HomePage = () => (
//   <>
//     <HeroSection />
//     <Content0 />
//     <Content1 />
//     <Content6 />
//     <Content2 />
//     <Content7 />
//     <Content4 />
//     <Content5 />
//   </>
// );

// function App() {
//   return (
//     <>
//               <ScrollToTop />
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/about-us" element={<AboutUs />} />
//           <Route path="/bull-eye-order" element={<BullEyeOrderPage />} />
//           <Route path="/radiation-free-ct-order" element={<RadiationFreeCTOrderPage />} />
//           <Route path="/suture-mimix-order" element={<SutureMimixOrderPage />} />
//           <Route path="/fetal-therapy-order" element={<FetalTherapyOrderPage />} />
//           <Route path="/bull-eye-checkout" element={<CheckoutPage />} />
//           <Route path="/radiation-free-ct-checkout" element={<CheckoutPage />} />
//           <Route path="/suture-mimix-checkout" element={<CheckoutPage />} />
//           <Route path="/fetal-therapy-checkout" element={<CheckoutPage />} />
//           <Route path="/product-list" element={<ProductList />} />
//           <Route path="/download-brochure" element={<BrochureDownloadPage />} />
//           <Route path="/portfolio/ct-simulation" element={<CTSimulator />} />
//           <Route path="/portfolio/suture-pad" element={<SuturePad />} />
//           <Route path="/portfolio/bulls-eye" element={<BullsEye />} />
//           <Route path="/portfolio/fetal-amnio" element={<AmnioSimulator />} />
//           <Route path="/portfolio/fetal-cvs" element={<CVSSimulator />} />
//           <Route path="/portfolio/fetal-iut" element={<IUTSimulator />} />
//           <Route path="/portfolio/fetal-reduction" element={<FetalReductionSimulator />} />
//           <Route path="/portfolio/fetal-rfa" element={<RFASimulator />} />
//           <Route path="/portfolio/fetal-seldinger" element={<SeldingerSimulator />} />
//           <Route path="/portfolio/fetal-ttts" element={<TTTSSimulator />} />
//           <Route path="/portfolio/fetal-shunt" element={<FetalShuntSimulator />} />
//           <Route path="/portfolio/fetal-bipolar-cord" element={<BipolarCordSimulator />} />
//           <Route path="/portfolio/derma-sim" element={<ComingSoon />} />
//           <Route path="/portfolio/tricho-sim" element={<ComingSoon />} />
//           <Route path="/portfolio/obstetrics-series" element={<ComingSoon />} />
//           {/* <Route path="/content-1" element={<Content0/>} /> */}
//           <Route path="/portfolio" element={<div className="pt-20 min-h-screen">ONE|Portfolio Page (Coming Soon)</div>} />
//           <Route path="/life" element={<ComingSoon />} />
//           <Route path="/insights" element={<div className="pt-20 min-h-screen">Insights Page (Coming Soon)</div>} />
//           <Route path="/insights/press-release" element={<PressRelease />} />
//           <Route path="/career" element={<Career />} />
//           <Route path="/book-a-demo" element={<BookADemo />} />
//           <Route path="/contact" element={<BookADemo />} />
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       <Footer />
//     </>
//   )
// }

// export default App






import React, { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import BullsEyeHomeSpotlight from './components/BullsEyeHomeSpotlight'
import Breva from './components/Breva'

// Keep homepage content elements statically loaded so homepage renders in 0ms!
import Content0 from './components/Content0'
import Content1 from './components/Content1'
import Content2 from './components/Content2'
import Content4 from './components/Content4'
import Content5 from './components/Content5'
import Content6 from './components/Content6'
import Content7 from './components/Content7'
import Footer from './components/Footer'
import AnalyticsTracker from './components/AnalyticsTracker'
import IndivisualTaskLandingPage from './components/IndivisualTaskLandingPage'
import './App.css'

// Lazy-loaded secondary pages & products
const AboutUs = lazy(() => import('./components/AboutUs'))
const BullsEye = lazy(() => import('./components/BullsEye'))
const BrevaShowcase = lazy(() => import('./components/BrevaShowcase'))
const CTSimulator = lazy(() => import('./components/CTSimulator'))
const CTSimulatorExpert = lazy(() => import('./components/CTSimulatorExpert'))
const SuturePad = lazy(() => import('./components/SuturePad'))
const MRISimulator = lazy(() => import('./components/MRISimulator'))
const MeeraSimulator = lazy(() => import('./components/MeeraSimulator'))
const MSKInterventionSimulator = lazy(() => import('./components/MSKInterventionSimulator'))
const ProductList = lazy(() => import('./components/ProductList'))
const SLaaS = lazy(() => import('./components/SLaaS'))
const Xava = lazy(() => import('./components/Xava'))
const AsKus = lazy(() => import('./components/AsKus'))
const BrochureDownloadPage = lazy(() => import('./components/BrochureDownloadPage'))
const BullsEyeGyane = lazy(() => import('./components/BullsEyeGyane'))
const BullsEyeMSK = lazy(() => import('./components/BullsEyeMSK'))
const BullsEyeBreast = lazy(() => import('./components/BullsEyeBreast'))
// Order forms & Checkout flows
const BullEyeOrderPage = lazy(() => import('./components/BullEyeOrderPage'))
const RadiationFreeCTOrderPage = lazy(() => import('./components/RadiationFreeCTOrderPage'))
const SutureMimixOrderPage = lazy(() => import('./components/SutureMimixOrderPage'))
const FetalTherapyOrderPage = lazy(() => import('./components/FetalTherapyOrderPage'))
const MSKInterventionOrderPage = lazy(() => import('./components/MSKInterventionOrderPage'))
const BravaOrderPage = lazy(() => import('./components/BravaOrderPage'))
const CheckoutPage = lazy(() => import('./components/CheckoutPage'))
const OrderSuccessPage = lazy(() => import('./components/OrderSuccessPage'))

// Fetal medicine simulation pages
const AmnioSimulator = lazy(() => import('./components/AmnioSimulator'))
const CVSSimulator = lazy(() => import('./components/CVSSimulator'))
const IUTSimulator = lazy(() => import('./components/IUTSimulator'))
const FetalReductionSimulator = lazy(() => import('./components/FetalReductionSimulator'))
const RFASimulator = lazy(() => import('./components/RFASimulator'))
const SeldingerSimulator = lazy(() => import('./components/SeldingerSimulator'))
const TTTSSimulator = lazy(() => import('./components/TTTSSimulator'))
const FetalShuntSimulator = lazy(() => import('./components/FetalShuntSimulator'))
const BipolarCordSimulator = lazy(() => import('./components/BipolarCordSimulator'))
const Meningomylocele = lazy(() => import('./components/Meningomylocele'))
const CVSMimixBrochure = lazy(() => import('./components/CVSMimixBrochure'))
const FetalLandingPage = lazy(() => import('./components/FetalLandingPage'))
const BiopsyLandingPage = lazy(() => import('./components/BiopsyLandingPage'))
// Preserved for future use:
// const BreastBiopsy = lazy(() => import('./components/Biopsy/BreastBiopsy'))
const RenalBiopsy = lazy(() => import('./components/Biopsy/RenalBiopsy'))
const LiverBiopsy = lazy(() => import('./components/Biopsy/LiverBiopsy'))
const ThyroidBiopsy = lazy(() => import('./components/Biopsy/ThyroidBiopsy'))
const ProstetBiopsy = lazy(() => import('./components/Biopsy/ProstetBiopsy'))
const MskLandingPage = lazy(() => import('./components/MskLandingPage'))
const ACJoint = lazy(() => import('./components/MSKPages/ACJoint'))
const ShoulderBursaInjection = lazy(() => import('./components/MSKPages/ShoulderBursaInjection'))
const RadioHumeralJoint = lazy(() => import('./components/MSKPages/RadioHumeralJoint'))
const CMCJointSimulator = lazy(() => import('./components/MSKPages/CMCJointSimulator'))
const Ganglion = lazy(() => import('./components/MSKPages/Ganglion'))
const HydroDissection = lazy(() => import('./components/MSKPages/HydroDissection'))
const Knee = lazy(() => import('./components/MSKPages/Knee'))
const Ankle = lazy(() => import('./components/MSKPages/Ankle'))
const MSKShoulder = lazy(() => import('./components/MSKPages/MSKShoulder'))
const NerveRoot = lazy(() => import('./components/MSKPages/NerveRoot'))
const GynaeLandingPage = lazy(() => import('./components/GynaeLandingPage'))
const SSG = lazy(() => import('./components/Gyane/SSG'))
const ScarEctopic = lazy(() => import('./components/Gyane/ScarEctopic'))
const FibroidAblation = lazy(() => import('./components/Gyane/FibroidAblation'))
const Hysteroscopy = lazy(() => import('./components/Gyane/Hysteroscopy'))
const HysteroscopySub = lazy(() => import('./components/Gyane/HysteroscopySub'))
const CystAspiration = lazy(() => import('./components/Gyane/CystAspiration'))
const AdenomyosisAblation = lazy(() => import('./components/Gyane/AdenomyosisAblation'))
const SuctionEvacuation = lazy(() => import('./components/Gyane/SuctionEvacuation'))
const TuboOvarian = lazy(() => import('./components/Gyane/TuboOvarian'))

// Corporate & insights
const Career = lazy(() => import('./components/Career'))
const BookADemo = lazy(() => import('./components/BookADemo'))
const ContactUs = lazy(() => import('./components/ContactUs'))
const PartnerWithUs = lazy(() => import('./components/PartnerWithUs'))
const PressRelease = lazy(() => import('./components/PressRelease'))
const Liverpool = lazy(() => import('./components/Press/Liverpool'))
const UKlaunching = lazy(() => import('./components/Press/UKlaunching'))
const SonoSummit = lazy(() => import('./components/Press/SonoSummit'))
const Publications = lazy(() => import('./components/Publications'))
const LifeAtOne = lazy(() => import('./components/LifeAtOne'))
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'))
const ComingSoon = lazy(() => import('./components/ComingSoon'))
const UserManual = lazy(() => import('./components/UserManual'))

// Administrative tools
const AdminPortal = lazy(() => import('./components/AdminPortal'))
const SiteAnalyticsDashboard = lazy(() => import('./components/SiteAnalyticsDashboard'))
const MRIHomeSpotlight = lazy(() => import('./components/MRIHomeSpotlight'))
const ProductCategoryTabs = lazy(() => import('./components/ProductCategoryTabs'))
const BrochureFlipbook = lazy(() => import('./components/BrochureFlipbook'))


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const HomePage = () => (
  <>
    <HeroSection />
    <BullsEyeHomeSpotlight />
    <Breva />
    {/* <MRIHomeSpotlight /> */}
    <ProductCategoryTabs />
    <Content0 />
    <Content1 />
    <Content6 />
    <Content2 />
    <Content7 />
    <Content4 />
    <Content5 />
  </>
);

function App() {
  return (
    <div className="overflow-x-hidden">
      <AnalyticsTracker />
      <ScrollToTop />
      <div className="no-print">
        <Navbar />
      </div>
      <Suspense fallback={
        <div className="min-h-screen bg-slate-50/50 backdrop-blur-xs flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#01c2cc] border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/bull-eye-order" element={<BullEyeOrderPage />} />
          <Route path="/radiation-free-ct-order" element={<RadiationFreeCTOrderPage />} />
          <Route path="/suture-mimix-order" element={<SutureMimixOrderPage />} />
          <Route path="/fetal-therapy-order" element={<FetalTherapyOrderPage />} />
          <Route path="/msk-intervention-order" element={<MSKInterventionOrderPage />} />
          <Route path="/brava-order" element={<BravaOrderPage />} />
          <Route path="/bull-eye-checkout" element={<CheckoutPage />} />
          <Route path="/radiation-free-ct-checkout" element={<CheckoutPage />} />
          <Route path="/suture-mimix-checkout" element={<CheckoutPage />} />
          <Route path="/fetal-therapy-checkout" element={<CheckoutPage />} />
          <Route path="/msk-intervention-checkout" element={<CheckoutPage />} />
          <Route path="/brava-checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/product-list" element={<ProductList />} />
          <Route path="/download-brochure" element={<BrochureDownloadPage />} />
          <Route path="/portfolio/ct-simulation" element={<CTSimulator />} />
          <Route path="/portfolio/simtom-expert" element={<CTSimulatorExpert />} />
          <Route path="/portfolio/suture-pad" element={<SuturePad />} />
          <Route path="/portfolio/bulls-eye" element={<BullsEye />} />
          <Route path="/portfolio/breva" element={<BrevaShowcase />} />
          <Route path="/portfolio/breve" element={<Navigate to="/portfolio/breva" replace />} />
          <Route path="/portfolio/fetal-intervention" element={<FetalLandingPage />} />
          <Route path="/portfolio/fetal-amnio" element={<AmnioSimulator />} />
          <Route path="/portfolio/fetal-cvs" element={<CVSSimulator />} />
          <Route path="/brochure/cvsmimix" element={<CVSMimixBrochure />} />
          <Route path="/portfolio/fetal-iut" element={<IUTSimulator />} />
          <Route path="/portfolio/fetal-reduction" element={<FetalReductionSimulator />} />
          <Route path="/portfolio/fetal-rfa" element={<RFASimulator />} />
          <Route path="/portfolio/fetal-seldinger" element={<SeldingerSimulator />} />
          <Route path="/portfolio/fetal-ttts" element={<TTTSSimulator />} />
          <Route path="/portfolio/fetal-shunt" element={<FetalShuntSimulator />} />
          <Route path="/portfolio/fetal-bipolar-cord" element={<BipolarCordSimulator />} />
          <Route path="/portfolio/fetal-meningomylocele" element={<Meningomylocele />} />
          <Route path="/portfolio/msk-intervention" element={<MSKInterventionSimulator />} />
          <Route path="/portfolio/mri-simulator" element={<MRISimulator />} />
          <Route path="/portfolio/myra-sim-expert" element={<ComingSoon />} />
          <Route path="/portfolio/meera-simulator" element={<MeeraSimulator />} />
          <Route path="/portfolio/derma-sim" element={<ComingSoon />} />
          <Route path="/portfolio/tricho-sim" element={<ComingSoon />} />
          <Route path="/portfolio/obstetrics-series" element={<ComingSoon />} />
          <Route path="/portfolio/xray-simulator" element={<Xava />} />
          <Route path="/portfolio/usg-simulator" element={<AsKus />} />
          <Route path="/portfolio/slaas" element={<SLaaS />} />
          <Route path="/portfolio/turnkey-radiology" element={<SLaaS />} />
          <Route path="/portfolio/turnkey-womens-health" element={<ComingSoon />} />
          <Route path="/portfolio/turnkey-allied-health" element={<ComingSoon />} />
          <Route path="/portfolio-brochure" element={<BrochureFlipbook />} />
          <Route path="/portfolio/individual-task-series" element={<IndivisualTaskLandingPage />} />
          <Route path="/portfolio/bulls-eye-gyn" element={<BullsEyeGyane />} />
          <Route path="/portfolio/bulls-eye-msk" element={<BullsEyeMSK />} />
          <Route path="/portfolio/bulls-eye-breast" element={<BullsEyeBreast />} />
          <Route path="/portfolio/biopsy-series" element={<BiopsyLandingPage />} />
          <Route path="/portfolio/biopsy-renal" element={<RenalBiopsy />} />
          <Route path="/portfolio/biopsy-liver" element={<LiverBiopsy />} />
          <Route path="/portfolio/biopsy-thyroid" element={<ThyroidBiopsy />} />
          <Route path="/portfolio/biopsy-breast" element={<BrevaShowcase />} />
          <Route path="/portfolio/biopsy-bone" element={<ComingSoon />} />
          <Route path="/portfolio/biopsy-prostate" element={<ProstetBiopsy />} />
          <Route path="/portfolio/msk-series" element={<MskLandingPage />} />
          <Route path="/portfolio/msk-glenohumeral-ac-joint" element={<ACJoint />} />
          <Route path="/portfolio/msk-shoulder-bursal-bicep" element={<ShoulderBursaInjection />} />
          <Route path="/portfolio/msk-radio-humeral-tennis-elbow" element={<RadioHumeralJoint />} />
          <Route path="/portfolio/msk-intra-articular-cmc" element={<CMCJointSimulator />} />
          <Route path="/portfolio/msk-wrist-ganglion-cyst" element={<Ganglion />} />
          <Route path="/portfolio/msk-medial-nerve-hydro" element={<HydroDissection />} />
          <Route path="/portfolio/msk-nerve-route-facet" element={<NerveRoot />} />
          <Route path="/portfolio/msk-knee" element={<Knee />} />
          <Route path="/portfolio/msk-ankle" element={<Ankle />} />
          <Route path="/portfolio/msk-shoulder-calcium-barbotage" element={<MSKShoulder />} />
          <Route path="/portfolio/gynae-series" element={<GynaeLandingPage />} />
          <Route path="/portfolio/gynae-ssg" element={<SSG />} />
          <Route path="/portfolio/gynae-scar-ectopic" element={<ScarEctopic />} />
          <Route path="/portfolio/gynae-fibroid-ablation" element={<FibroidAblation />} />
          <Route path="/portfolio/gynae-hysteroscopy-polyp" element={<Hysteroscopy />} />
          <Route path="/portfolio/gynae-hysteroscopy-fibroid" element={<HysteroscopySub />} />
          <Route path="/portfolio/gynae-cyst-aspiration" element={<CystAspiration />} />
          <Route path="/portfolio/gynae-adenomyosis-ablation" element={<AdenomyosisAblation />} />
          <Route path="/portfolio/gynae-usg-suction-evacuation" element={<SuctionEvacuation />} />
          <Route path="/portfolio/gynae-tubo-ovarian-abscess-drainage" element={<TuboOvarian />} />
          <Route path="/portfolio/vascular-intervention" element={<ComingSoon />} />
          <Route path="/portfolio" element={<div className="pt-20 min-h-screen">ONE|Portfolio Page (Coming Soon)</div>} />
          <Route path="/life" element={<LifeAtOne />} />
          <Route path="/insights" element={<div className="pt-20 min-h-screen">Insights Page (Coming Soon)</div>} />
          <Route path="/insights/press-release" element={<PressRelease />} />
          <Route path="/insights/press-release/liverpool" element={<Liverpool />} />
          <Route path="/insights/press-release/global-expansion" element={<UKlaunching />} />
          <Route path="/insights/press-release/sonosummit-2026" element={<SonoSummit />} />
          <Route path="/insights/publication" element={<Publications />} />
          <Route path="/insights/partner-with-us" element={<PartnerWithUs />} />
          <Route path="/career" element={<Career />} />
          <Route path="/user-manual" element={<UserManual />} />
          <Route path="/book-a-demo" element={<BookADemo />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/site-analytics" element={<SiteAnalyticsDashboard />} />
          <Route path="/admin" element={<AdminPortal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <div className="no-print">
        <Footer />
      </div>
    </div>
  )
}

export default App