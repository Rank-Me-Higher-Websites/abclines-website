import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import abcLogo from "@/assets/abc-logo.png";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16 max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <img src={abcLogo} alt="ABC Lines Corp. logo" className="h-14 sm:h-20 w-auto mb-6" />

        <h1 className="text-2xl sm:text-4xl font-black mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground text-sm mb-10">Effective Date: March 12, 2026</p>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-foreground/90">
          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">1. Introduction</h2>
            <p>
              ABC Lines Corp. ("we," "us," or "our") operates the website located at https://abclinescorp.com/. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website or use our services. By accessing or using our website, you agree to the terms outlined in this Privacy Policy. If you do not agree with these terms, please discontinue use of our website immediately.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">2. Information We Collect</h2>
            <p>
              We collect personal information that you voluntarily provide to us when you submit a quote request form, contact form, or otherwise communicate with us through our website. This information may include your full name, email address, phone number, company name, mailing address, and any additional details you choose to provide in the message field of our forms. We may also automatically collect certain technical information when you visit our website, including your IP address, browser type, operating system, referring URLs, pages viewed, and the dates and times of your visits. This information is collected through cookies and similar tracking technologies used by third-party analytics tools.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">3. How We Use Your Information</h2>
            <p>
              We use the information we collect to respond to your inquiries, process your service requests, and provide you with information about our trucking and freight services. We may also use your information to improve our website, analyze usage trends, personalize your experience, and communicate with you about updates, promotions, or changes to our services. Additionally, we use your information to comply with applicable legal obligations and to protect the rights, property, and safety of ABC Lines Corp., our customers, and others.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">4. Third-Party Services</h2>
            <p>
              We use Google Analytics to help us understand how visitors interact with our website. Google Analytics collects information such as how often users visit our site, what pages they visit, and what other sites they used prior to coming to our website. Google Analytics collects only the IP address assigned to you on the date you visit our site, rather than your name or other identifying information. We do not combine the information collected through the use of Google Analytics with personally identifiable information. Google's ability to use and share information collected by Google Analytics about your visits to our website is restricted by the Google Analytics Terms of Service and the Google Privacy Policy. You can prevent Google Analytics from recognizing you on return visits to our website by disabling cookies on your browser.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">5. Cookies and Tracking Technologies</h2>
            <p>
              Our website may use cookies, web beacons, and similar tracking technologies to enhance your browsing experience and collect information about how you use our site. Cookies are small data files stored on your device that help us remember your preferences and understand site traffic patterns. You can control cookies through your browser settings and may choose to disable them entirely. However, disabling cookies may affect the functionality of certain features on our website.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">6. Data Sharing and Disclosure</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to outside parties except as described in this Privacy Policy. We may share your information with trusted third-party service providers who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential. We may also release your information when we believe release is appropriate to comply with the law, enforce our site policies, or protect ours or others' rights, property, or safety.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">7. Data Security</h2>
            <p>
              We implement reasonable administrative, technical, and physical security measures to protect the personal information we collect and maintain. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security of your data. You acknowledge that you provide your personal information at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">8. Your Rights and Choices</h2>
            <p>
              You have the right to access, correct, or request deletion of the personal information we hold about you. If you wish to exercise any of these rights, or if you have questions about the personal information we have collected, you may contact us using the contact information provided below. We will respond to your request within a reasonable timeframe and in accordance with applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">9. Children's Privacy</h2>
            <p>
              Our website and services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal information from a child without verification of parental consent, we will take steps to remove that information from our servers.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">10. Changes to This Privacy Policy</h2>
            <p>
              We reserve the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page with an updated effective date. Your continued use of our website following the posting of changes constitutes your acceptance of those changes. We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">11. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at ABC Lines Corp., 7501 Lemont Rd Suite 335, Woodridge, IL 60517, or by email at info@abclinescorp.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
