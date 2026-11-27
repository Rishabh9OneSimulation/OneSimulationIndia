import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * A highly optimized, reusable SEO component that handles:
 * - Dynamic <title> updating
 * - Meta descriptions (standard)
 * - Open Graph metadata (for LinkedIn, WhatsApp, etc.)
 * - Twitter Card metadata (for timelines)
 * - Dynamic Canonical URLs (to avoid duplicates)
 * - JSON-LD Structured Data Schema Injection
 */
export default function SEO({ title, description, ogDesc, schema, breadcrumbs, faqs, keywords }) {
  const location = useLocation();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const normalizedPathname = location.pathname.length > 1 && location.pathname.endsWith('/')
      ? location.pathname.slice(0, -1)
      : location.pathname;

    // 1. Dynamic Title Tag Update
    if (title) {
      document.title = title;
    }

    // 2. Dynamic Meta Description Tag Injection
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }

    // 2.5 Dynamic Meta Keywords Tag Injection
    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      const keywordsStr = Array.isArray(keywords) ? keywords.join(', ') : keywords;
      metaKeywords.setAttribute('content', keywordsStr);
    }

    // 3. Dynamic Open Graph Title Tag Injection
    if (title) {
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute('content', title);
    }

    // 4. Dynamic Open Graph Description Tag Injection
    const activeOgDesc = ogDesc || description;
    if (activeOgDesc) {
      let ogDescription = document.querySelector('meta[property="og:description"]');
      if (!ogDescription) {
        ogDescription = document.createElement('meta');
        ogDescription.setAttribute('property', 'og:description');
        document.head.appendChild(ogDescription);
      }
      ogDescription.setAttribute('content', activeOgDesc);
    }

    // 5. Dynamic Twitter Card Type Injection
    let twCard = document.querySelector('meta[name="twitter:card"]');
    if (!twCard) {
      twCard = document.createElement('meta');
      twCard.setAttribute('name', 'twitter:card');
      document.head.appendChild(twCard);
    }
    twCard.setAttribute('content', 'summary_large_image');

    // 6. Dynamic Twitter Title Injection
    if (title) {
      let twTitle = document.querySelector('meta[name="twitter:title"]');
      if (!twTitle) {
        twTitle = document.createElement('meta');
        twTitle.setAttribute('name', 'twitter:title');
        document.head.appendChild(twTitle);
      }
      twTitle.setAttribute('content', title);
    }

    // 7. Dynamic Twitter Description Injection
    if (activeOgDesc) {
      let twDesc = document.querySelector('meta[name="twitter:description"]');
      if (!twDesc) {
        twDesc = document.createElement('meta');
        twDesc.setAttribute('name', 'twitter:description');
        document.head.appendChild(twDesc);
      }
      twDesc.setAttribute('content', activeOgDesc);
    }

    // 7.5 Dynamic Social Sharing Image (OG & Twitter Image) Injection
    const activeImage = (() => {
      const mapping = {
        '/': 'Home.png',
        '/about-us': 'About.png',
        '/career': 'Career.png',
        '/life': 'LifeATOneSimulation.png',
        '/insights/publication': 'publication.webp',
        '/insights/press-release': 'Press.png',
        '/insights/press-release/liverpool': 'Press.png',
        '/insights/press-release/global-expansion': 'Press.png',
        '/insights/press-release/sonosummit-2026': 'Press.png',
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
      const filename = mapping[normalizedPathname] || 'Logo.png';
      return `https://onesimulation.co.in/Images/${filename}`;
    })();

    if (activeImage) {
      let ogImg = document.querySelector('meta[property="og:image"]');
      if (!ogImg) {
        ogImg = document.createElement('meta');
        ogImg.setAttribute('property', 'og:image');
        document.head.appendChild(ogImg);
      }
      ogImg.setAttribute('content', activeImage);

      let twImg = document.querySelector('meta[name="twitter:image"]');
      if (!twImg) {
        twImg = document.createElement('meta');
        twImg.setAttribute('name', 'twitter:image');
        document.head.appendChild(twImg);
      }
      twImg.setAttribute('content', activeImage);
    }

    // 8. Dynamic Canonical Link Injection
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `https://onesimulation.co.in${normalizedPathname}`);

    // 9. Dynamic JSON-LD Structured Data Schema Merger (@graph structure)
    let schemaScript = document.getElementById('json-ld-schema');
    const combinedSchemas = [];

    if (schema) {
      combinedSchemas.push(schema);
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      combinedSchemas.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": crumb.name,
          "item": crumb.item
        }))
      });
    }

    if (faqs && faqs.length > 0) {
      combinedSchemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      });
    }

    if (combinedSchemas.length > 0) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.setAttribute('id', 'json-ld-schema');
        schemaScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(
        combinedSchemas.length === 1 ? combinedSchemas[0] : {
          "@context": "https://schema.org",
          "@graph": combinedSchemas
        }
      );
    } else {
      if (schemaScript) {
        schemaScript.remove();
      }
    }
  }, [location.pathname, title, description, ogDesc, schema, breadcrumbs, faqs]);

  return null;
}
