import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import abcLogo from "@/assets/abc-logo.png";

const TermsOfService = () => {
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

        <h1 className="text-2xl sm:text-4xl font-black mb-2">Terms and Conditions</h1>
        <p className="text-muted-foreground text-sm mb-10">Effective Date: March 12, 2026</p>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-foreground/90">
          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">1. Introduction</h2>
            <p>
              These Terms and Conditions ("Terms") govern your access to and use of the website located at https://abclinescorp.com/, operated by ABC Lines Corp. ("we," "us," or "our"), a trucking company headquartered in Woodridge, Illinois. By accessing or using our website, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, you must discontinue use of the website immediately.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">2. Use of the Website</h2>
            <p>
              You agree to use this website only for lawful purposes and in a manner that does not infringe upon the rights of, restrict, or inhibit anyone else's use and enjoyment of the website. You may not use this website to transmit any material that is unlawful, threatening, abusive, defamatory, invasive of privacy, or otherwise objectionable. We reserve the right to restrict or terminate your access to the website at any time, without notice, for any conduct that we, in our sole discretion, believe violates these Terms or is harmful to other users, us, or third parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">3. Services Description</h2>
            <p>
              ABC Lines Corp. provides freight transportation and trucking services throughout the United States. The information presented on this website is intended to provide a general overview of our services and capabilities. While we make every effort to ensure the accuracy of the information on this website, we do not warrant that the content is complete, current, or free of errors. Service availability, rates, and terms may vary and are subject to change without prior notice. Any specific service agreements between ABC Lines Corp. and its customers will be governed by separate written contracts.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">4. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, images, photographs, and software, is the property of ABC Lines Corp. or its content suppliers and is protected by United States and international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, display, perform, or otherwise use any of the content on this website without the prior written consent of ABC Lines Corp. Unauthorized use of any materials on this website may violate copyright, trademark, and other applicable laws and could result in criminal or civil penalties.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">5. User Submissions</h2>
            <p>
              Any information, communications, or materials you submit to us through the website, including through quote request forms or contact forms, shall be deemed non-confidential and non-proprietary unless otherwise specified in a separate written agreement. By submitting information through our website, you grant ABC Lines Corp. a non-exclusive, royalty-free, perpetual, and irrevocable right to use, reproduce, modify, and distribute such information for the purpose of responding to your inquiry and providing our services. You represent and warrant that any information you submit is accurate, lawful, and does not violate the rights of any third party.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">6. Disclaimer of Warranties</h2>
            <p>
              This website and all content, materials, and services provided on or through the website are provided on an "as is" and "as available" basis, without any warranties of any kind, either express or implied. ABC Lines Corp. disclaims all warranties, including implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement. We do not warrant that the website will be uninterrupted, error-free, secure, or free of viruses or other harmful components. Your use of this website is at your sole risk.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, ABC Lines Corp., its officers, directors, employees, agents, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, use, goodwill, or other intangible losses, arising out of or in connection with your access to or use of, or inability to access or use, this website or any content, materials, or services obtained through the website. In no event shall our total liability to you for all claims arising out of or related to the website exceed the amount you paid to us, if any, for accessing the website during the twelve months preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">8. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless ABC Lines Corp., its officers, directors, employees, agents, and affiliates from and against any and all claims, liabilities, damages, losses, costs, and expenses, including reasonable attorneys' fees, arising out of or in any way connected with your access to or use of the website, your violation of these Terms, or your violation of any rights of another party.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">9. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites or services that are not owned or controlled by ABC Lines Corp. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You acknowledge and agree that ABC Lines Corp. shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any content, goods, or services available on or through any such third-party websites or services.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">10. Governing Law</h2>
            <p>
              These Terms and any disputes arising out of or related to these Terms or the use of this website shall be governed by and construed in accordance with the laws of the State of Illinois, without regard to its conflict of law provisions. You agree to submit to the exclusive jurisdiction of the state and federal courts located in DuPage County, Illinois, for the resolution of any disputes arising out of or relating to these Terms or the website.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">11. Changes to These Terms</h2>
            <p>
              We reserve the right to revise and update these Terms at any time. Any changes will be effective immediately upon posting the revised Terms on this page, along with an updated effective date. Your continued use of the website after the posting of revised Terms means that you accept and agree to the changes. We encourage you to review these Terms periodically to stay informed of any updates.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">12. Severability</h2>
            <p>
              If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect. The invalid or unenforceable provision shall be modified to the minimum extent necessary to make it valid and enforceable while preserving the original intent of the provision.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">13. Contact Information</h2>
            <p>
              If you have any questions or concerns regarding these Terms and Conditions, please contact us at ABC Lines Corp., 7501 Lemont Rd Suite 335, Woodridge, IL 60517, or by email at info@abclinescorp.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
