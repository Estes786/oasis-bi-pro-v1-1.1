export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <p className="text-gray-600">
            <strong>Effective Date:</strong> November 15, 2025<br/>
            <strong>Last Updated:</strong> November 15, 2025
          </p>

          <Section title="1. Introduction">
            <p>
              Welcome to OASIS BI PRO ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our business intelligence platform.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <Subsection title="2.1 Information You Provide">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Account Information:</strong> Name, email address, phone number, company name, business information</li>
                <li><strong>Payment Information:</strong> Billing address, payment method details (processed securely through Midtrans)</li>
                <li><strong>Business Data:</strong> Analytics data, metrics, custom reports that you upload or integrate</li>
                <li><strong>Communications:</strong> Support inquiries, feedback, and correspondence</li>
              </ul>
            </Subsection>

            <Subsection title="2.2 Information Automatically Collected">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Usage Data:</strong> Features accessed, time spent, interactions with the platform</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                <li><strong>Cookies:</strong> Session cookies, preference cookies, analytics cookies</li>
              </ul>
            </Subsection>
          </Section>

          <Section title="3. How We Use Your Information">
            <p className="mb-4">We use your information to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Provide, maintain, and improve our services</li>
              <li>Process your transactions and manage subscriptions</li>
              <li>Send you technical notices, updates, security alerts, and support messages</li>
              <li>Respond to your comments, questions, and customer service requests</li>
              <li>Generate analytics and insights about platform usage</li>
              <li>Detect, prevent, and address technical issues and security threats</li>
              <li>Comply with legal obligations and enforce our terms</li>
            </ul>
          </Section>

          <Section title="4. Data Security">
            <p className="mb-4">
              We implement industry-standard security measures to protect your data:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Encryption:</strong> All data in transit is encrypted using TLS 1.3</li>
              <li><strong>Data at Rest:</strong> Encrypted using AES-256 encryption</li>
              <li><strong>Access Controls:</strong> Role-based access control (RBAC) and multi-factor authentication (MFA)</li>
              <li><strong>Regular Audits:</strong> Security audits and penetration testing</li>
              <li><strong>Compliance:</strong> SOC2, GDPR, and Indonesian data protection regulations</li>
            </ul>
          </Section>

          <Section title="5. Data Retention">
            <p className="mb-4">
              We retain your personal information for as long as necessary to provide services and comply with legal obligations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Account Data:</strong> Retained while your account is active</li>
              <li><strong>Analytics Data:</strong> 7 days (Starter), 90 days (Professional), unlimited (Enterprise)</li>
              <li><strong>Transaction Records:</strong> 7 years for accounting and tax purposes</li>
              <li><strong>Support Communications:</strong> 3 years</li>
            </ul>
          </Section>

          <Section title="6. Data Sharing and Disclosure">
            <p className="mb-4">We do not sell your personal information. We may share your data with:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Service Providers:</strong> Hosting (Vercel, Supabase), payment processing (Midtrans), analytics</li>
              <li><strong>Legal Requirements:</strong> When required by law, regulation, or legal process</li>
              <li><strong>Business Transfers:</strong> In connection with merger, acquisition, or sale of assets</li>
              <li><strong>With Your Consent:</strong> When you authorize us to share specific information</li>
            </ul>
          </Section>

          <Section title="7. Your Rights (GDPR & Indonesian Law)">
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Access:</strong> Request copies of your personal data</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data ("right to be forgotten")</li>
              <li><strong>Data Portability:</strong> Receive your data in a structured, machine-readable format</li>
              <li><strong>Objection:</strong> Object to processing of your personal data</li>
              <li><strong>Restriction:</strong> Request restriction of processing</li>
              <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing at any time</li>
            </ul>
            <p className="mt-4">
              To exercise these rights, contact us at <strong>privacy@oasisbipro.com</strong>
            </p>
          </Section>

          <Section title="8. Children's Privacy">
            <p>
              Our services are not directed to individuals under 18. We do not knowingly collect personal information from children. If you become aware that a child has provided us with personal information, please contact us.
            </p>
          </Section>

          <Section title="9. International Data Transfers">
            <p className="mb-4">
              Your data may be transferred to and processed in countries other than Indonesia. We ensure adequate protection through:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Standard Contractual Clauses (SCCs)</li>
              <li>Data Processing Agreements (DPAs)</li>
              <li>Compliance with GDPR and applicable data protection laws</li>
            </ul>
          </Section>

          <Section title="10. Cookies Policy">
            <p className="mb-4">We use cookies and similar technologies to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Essential Cookies:</strong> Enable core functionality (required)</li>
              <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
              <li><strong>Analytics Cookies:</strong> Understand how you use our platform (with consent)</li>
              <li><strong>Marketing Cookies:</strong> Show relevant advertisements (with consent)</li>
            </ul>
            <p className="mt-4">You can control cookies through your browser settings.</p>
          </Section>

          <Section title="11. Third-Party Links">
            <p>
              Our platform may contain links to third-party websites. We are not responsible for the privacy practices of these websites. Please review their privacy policies.
            </p>
          </Section>

          <Section title="12. Changes to This Policy">
            <p className="mb-4">
              We may update this Privacy Policy from time to time. We will notify you of material changes by:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Email notification to your registered email address</li>
              <li>Prominent notice on our platform</li>
              <li>Update to the "Last Updated" date at the top</li>
            </ul>
          </Section>

          <Section title="13. Contact Us">
            <p className="mb-4">
              If you have questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Email:</strong> privacy@oasisbipro.com</li>
              <li><strong>Support:</strong> support@oasisbipro.com</li>
              <li><strong>WhatsApp:</strong> +62 857-1265-8316</li>
              <li><strong>Address:</strong> Jakarta, Indonesia</li>
            </ul>
          </Section>

          <Section title="14. Compliance">
            <p className="mb-4">This Privacy Policy complies with:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>General Data Protection Regulation (GDPR)</li>
              <li>Indonesian Law No. 27/2022 on Personal Data Protection</li>
              <li>California Consumer Privacy Act (CCPA)</li>
              <li>SOC2 Type II standards</li>
            </ul>
          </Section>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-gray-600">
              <strong>Acknowledgment:</strong> By using OASIS BI PRO, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>
      <div className="text-gray-700 space-y-3">
        {children}
      </div>
    </div>
  );
}

function Subsection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-3">{title}</h3>
      {children}
    </div>
  );
}
