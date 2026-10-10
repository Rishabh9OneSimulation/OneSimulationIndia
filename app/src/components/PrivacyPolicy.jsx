import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#01c2cc] hover:text-[#00a6b0] transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="bg-gradient-to-r from-[#7a2de7] to-[#01c2cc] rounded-2xl p-8 mb-8 text-white shadow-xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-blue-100 font-medium">ONE Simulation</p>
          <p className="text-sm text-blue-200 mt-2">Last Updated: June 2026</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
          {/* Intro */}
          <p className="text-gray-700 leading-relaxed">
            Welcome to ONE Simulation (“we,” “our,” or “us”). At ONE Simulation, accessible from{" "}
            <a href="https://onesimulation.co.in" className="text-[#01c2cc] hover:underline">
              onesimulation.co.in
            </a>
            , we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect the information you provide when using our website, services, courses, workshops, simulation programs, and related educational activities.
          </p>
          <p className="text-gray-700 leading-relaxed font-semibold">
            By accessing or using our website, you agree to the practices described in this Privacy Policy.
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">1</span>
              Information We Collect
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              We may collect information that you voluntarily provide when you:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-650 leading-relaxed">
              <li>Register for training programs, workshops, or simulation courses</li>
              <li>Fill out inquiry or contact forms</li>
              <li>Subscribe to newsletters or updates</li>
              <li>Purchase educational products or services</li>
              <li>Participate in surveys, assessments, or feedback forms</li>
              <li>Communicate with our support team</li>
            </ul>
            <p className="text-gray-700 mt-4 mb-3 leading-relaxed">
              The information collected may include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Mobile Number</li>
              <li>Professional Qualification</li>
              <li>Institution or Organization Name</li>
              <li>Billing and Payment Information</li>
              <li>City, State, and Country</li>
              <li>Any additional information you choose to provide</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">2</span>
              Information Collected Automatically
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              When you visit our website, certain information may be collected automatically, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>IP Address</li>
              <li>Browser Type</li>
              <li>Device Information</li>
              <li>Operating System</li>
              <li>Website Usage Data</li>
              <li>Pages Visited</li>
              <li>Referral Sources</li>
              <li>Date and Time of Access</li>
            </ul>
            <p className="text-gray-700 mt-3 leading-relaxed">
              This information helps us improve website performance, user experience, and security.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">3</span>
              How We Use Your Information
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              We use your information to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>Process registrations and payments</li>
              <li>Deliver simulation-based learning programs and educational services</li>
              <li>Respond to inquiries and support requests</li>
              <li>Provide course updates and important notifications</li>
              <li>Improve our website, services, and user experience</li>
              <li>Send educational content, newsletters, and promotional communications (where permitted)</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Prevent fraud, misuse, or unauthorized access</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">4</span>
              Marketing Communications
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              With your consent, we may send updates regarding:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>Upcoming workshops</li>
              <li>Healthcare simulation programs</li>
              <li>Medical training courses</li>
              <li>Educational resources</li>
              <li>Special offers and announcements</li>
            </ul>
            <p className="text-gray-705 mt-3 leading-relaxed">
              You may unsubscribe from marketing communications at any time by using the unsubscribe link provided in emails or by contacting us directly.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">5</span>
              Payment Security
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Payments made through our website are processed through secure third-party payment gateways. We do not store complete credit card, debit card, or banking details on our servers.
            </p>
            <p className="text-gray-705 leading-relaxed">
              We take reasonable steps to ensure that payment transactions are processed securely and in accordance with applicable security standards.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">6</span>
              Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              Our website may use cookies and similar technologies to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>Enhance website functionality</li>
              <li>Remember user preferences</li>
              <li>Analyze website traffic</li>
              <li>Improve user experience</li>
              <li>Support marketing and advertising activities</li>
            </ul>
            <p className="text-gray-705 mt-3 leading-relaxed">
              You may choose to disable cookies through your browser settings; however, certain website features may not function properly.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">7</span>
              Sharing of Information
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              We do not sell, rent, or trade your personal information to third parties.
            </p>
            <p className="text-gray-700 mb-3 leading-relaxed">
              We may share information with:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>Payment processing providers</li>
              <li>Technology and hosting service providers</li>
              <li>Marketing and communication platforms</li>
              <li>Legal, regulatory, or governmental authorities when required by law</li>
            </ul>
            <p className="text-gray-705 mt-3 leading-relaxed">
              All third-party service providers are expected to maintain appropriate confidentiality and security standards.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">8</span>
              Data Security
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              We implement reasonable administrative, technical, and organizational measures to protect your personal information against unauthorized access, disclosure, alteration, or destruction.
            </p>
            <p className="text-gray-705 leading-relaxed">
              While we strive to use commercially acceptable means to protect your data, no method of transmission over the internet can be guaranteed to be completely secure.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">9</span>
              Third-Party Links
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Our website may contain links to third-party websites, educational resources, or partner organizations. We are not responsible for the privacy practices, content, or policies of these external websites.
            </p>
            <p className="text-gray-705 leading-relaxed">
              We encourage users to review the privacy policies of any third-party sites they visit.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">10</span>
              Data Retention
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              We retain personal information only for as long as necessary to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>Provide our services</li>
              <li>Fulfill educational and administrative requirements</li>
              <li>Meet legal and regulatory obligations</li>
              <li>Resolve disputes and enforce agreements</li>
            </ul>
            <p className="text-gray-705 mt-3 leading-relaxed">
              When information is no longer required, we take reasonable steps to securely delete or anonymize it.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">11</span>
              Your Rights
            </h2>
            <p className="text-gray-700 mb-3 leading-relaxed">
              Depending on applicable laws, you may have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of personal information</li>
              <li>Withdraw consent where applicable</li>
              <li>Object to certain processing activities</li>
              <li>Request a copy of your personal data</li>
            </ul>
            <p className="text-gray-705 mt-3 leading-relaxed">
              To exercise any of these rights, please contact us using the details provided below.
            </p>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">12</span>
              Children’s Privacy
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Our services are intended for healthcare professionals, students, trainees, and adult learners. We do not knowingly collect personal information from children under the age required by applicable law.
            </p>
            <p className="text-gray-705 leading-relaxed">
              If we become aware that personal information has been collected from a child without appropriate consent, we will take steps to remove such information promptly.
            </p>
          </section>

          {/* Section 13 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">13</span>
              Changes to This Privacy Policy
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              We may update this Privacy Policy periodically to reflect changes in our services, legal requirements, or business practices.
            </p>
            <p className="text-gray-755 leading-relaxed">
              Any updates will be posted on this page with a revised “Last Updated” date. Continued use of our website after such updates constitutes acceptance of the revised policy.
            </p>
          </section>

          {/* Section 14 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">14</span>
              Contact Us
            </h2>
            <p className="text-gray-700 mb-4">
              If you have any questions regarding this Privacy Policy or how your information is handled, please contact us:
            </p>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="font-bold text-gray-900 text-lg mb-3">ONE Simulation</h3>
              <div className="space-y-3">
                <p className="text-gray-750 flex items-center gap-2">
                  <span className="font-semibold text-gray-900">Website:</span>
                  <a href="https://onesimulation.co.in" className="text-[#01c2cc] hover:underline">
                    https://onesimulation.co.in
                  </a>
                </p>
                <p className="text-gray-750 flex items-center gap-2">
                  <span className="font-semibold text-gray-900">Email:</span>
                  <a href="mailto:info@onesimulation.co.in" className="text-[#01c2cc] hover:underline">
                    info@onesimulation.co.in
                  </a>
                </p>
                <p className="text-gray-755 flex items-center gap-2">
                  <span className="font-semibold text-gray-900">Phone:</span>
                  <a href="tel:+919554304812" className="text-[#01c2cc] hover:underline">
                    +91 95543 04812
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Section 15 */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 text-[#01c2cc] rounded-full flex items-center justify-center text-sm font-bold">15</span>
              General Data Protection Regulation (GDPR) Compliance
            </h2>
            <p className="text-gray-750 leading-relaxed mb-3">
              If you are located in the European Economic Area (EEA), United Kingdom (UK), or other jurisdictions where similar data protection laws apply, you may have certain rights regarding your personal data under the General Data Protection Regulation (GDPR).
            </p>

            <h3 className="font-semibold text-gray-800 mt-4 mb-2">Lawful Basis for Processing</h3>
            <p className="text-gray-700 mb-3 leading-relaxed">
              We collect and process personal information only when we have a lawful basis to do so, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed mb-4">
              <li>Your consent</li>
              <li>Performance of a contract or service requested by you</li>
              <li>Compliance with legal obligations</li>
              <li>Protection of legitimate business interests that do not override your privacy rights</li>
            </ul>

            <h3 className="font-semibold text-gray-800 mt-4 mb-2">Your GDPR Rights</h3>
            <p className="text-gray-700 mb-3 leading-relaxed">
              Subject to applicable law, you may have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-655 leading-relaxed mb-4">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate or incomplete information</li>
              <li>Request deletion of your personal data ("Right to be Forgotten")</li>
              <li>Restrict or object to the processing of your data</li>
              <li>Request portability of your personal information</li>
              <li>Withdraw consent at any time where processing is based on consent</li>
              <li>Lodge a complaint with a relevant data protection authority</li>
            </ul>

            <h3 className="font-semibold text-gray-800 mt-4 mb-2">Data Transfers</h3>
            <p className="text-gray-750 leading-relaxed mb-4">
              As ONE Simulation operates from India, your personal information may be processed and stored on servers located outside your country of residence. When personal data is transferred internationally, we take reasonable steps to ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.
            </p>

            <h3 className="font-semibold text-gray-800 mt-4 mb-2">Consent</h3>
            <p className="text-gray-750 leading-relaxed mb-4">
              By submitting your information through our website, registration forms, course applications, or communication channels, you consent to the collection, processing, and storage of your personal data as described in this Privacy Policy.
            </p>

            <h3 className="font-semibold text-gray-800 mt-4 mb-2">Data Protection Requests</h3>
            <p className="text-gray-750 leading-relaxed">
              If you wish to exercise any GDPR-related rights or have questions regarding how your personal data is handled, please contact us at:
            </p>
            <div className="mt-3 space-y-1 text-gray-700">
              <p>Email: <a href="mailto:info@onesimulation.co.in" className="text-[#01c2cc] hover:underline">info@onesimulation.co.in</a></p>
              <p>Website: <a href="https://onesimulation.co.in" className="text-[#01c2cc] hover:underline">https://onesimulation.co.in</a></p>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Last updated: June 2026</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
