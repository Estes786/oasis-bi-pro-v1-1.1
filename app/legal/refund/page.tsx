export default function RefundPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Refund Policy</h1>
        
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <p className="text-gray-600">
            <strong>Effective Date:</strong> November 15, 2025<br/>
            <strong>Last Updated:</strong> November 15, 2025
          </p>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <h3 className="text-green-900 font-bold text-xl mb-2">✅ 14-Day Money-Back Guarantee</h3>
            <p className="text-green-800">
              We stand behind our product. If you're not completely satisfied with OASIS BI PRO, we'll refund 100% of your payment within 14 days of purchase.
            </p>
          </div>

          <Section title="1. Eligibility for Refund">
            <p className="mb-4">You are eligible for a full refund if:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>✅ You request refund within 14 days of initial purchase</li>
              <li>✅ You are a first-time customer (not applied refund before)</li>
              <li>✅ You provide valid reason for dissatisfaction</li>
              <li>✅ You have not violated our Terms of Service</li>
            </ul>
          </Section>

          <Section title="2. What is Covered">
            <p className="mb-4">Our refund policy covers:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Monthly Subscriptions:</strong> Full refund if canceled within 14 days</li>
              <li><strong>Annual Subscriptions:</strong> Pro-rated refund if canceled within 14 days</li>
              <li><strong>Upgrade Charges:</strong> Refund of upgrade difference within 14 days</li>
            </ul>
          </Section>

          <Section title="3. What is NOT Covered">
            <p className="mb-4">Refunds are NOT available for:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>❌ Requests after 14-day period</li>
              <li>❌ Renewals (only initial purchase eligible)</li>
              <li>❌ Free trial periods (no charge, no refund)</li>
              <li>❌ Abuse or violation of Terms of Service</li>
              <li>❌ Chargebacks filed without contacting support first</li>
              <li>❌ Custom development or consulting services</li>
            </ul>
          </Section>

          <Section title="4. Refund Process">
            <Subsection title="4.1 How to Request">
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li><strong>Contact Support:</strong> Email support@oasisbipro.com with:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1 text-gray-700">
                    <li>Your account email address</li>
                    <li>Order ID or transaction ID</li>
                    <li>Reason for refund request</li>
                    <li>Brief feedback (helps us improve)</li>
                  </ul>
                </li>
                <li><strong>Verification:</strong> We verify your eligibility (1-2 business days)</li>
                <li><strong>Approval:</strong> Refund approved if eligible</li>
                <li><strong>Processing:</strong> Refund processed to original payment method</li>
              </ol>
            </Subsection>

            <Subsection title="4.2 Processing Time">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Approval:</strong> 1-2 business days</li>
                <li><strong>Refund Processing:</strong> 3-5 business days</li>
                <li><strong>Bank Processing:</strong> 5-10 business days (depends on bank)</li>
                <li><strong>Total Time:</strong> 7-15 business days from approval</li>
              </ul>
            </Subsection>
          </Section>

          <Section title="5. Refund Methods">
            <p className="mb-4">Refunds are issued to the original payment method:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Credit/Debit Card:</strong> Refund to card within 5-10 days</li>
              <li><strong>Virtual Account:</strong> Refund to bank account within 3-7 days</li>
              <li><strong>E-wallet (GoPay, DANA, OVO):</strong> Refund within 1-3 days</li>
              <li><strong>QRIS:</strong> Refund to linked account within 3-5 days</li>
            </ul>
          </Section>

          <Section title="6. Partial Refunds">
            <p className="mb-4">Partial refunds may apply for:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Downgrades:</strong> Pro-rated refund of difference</li>
              <li><strong>Annual Plans:</strong> Pro-rated refund for unused months (within 14 days)</li>
              <li><strong>Add-ons:</strong> Refund of unused add-on services</li>
            </ul>
            <p className="mt-4">
              <strong>Calculation:</strong> (Days Remaining / Total Days) × Payment Amount
            </p>
          </Section>

          <Section title="7. Free Trial Policy">
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Duration:</strong> 14 days free access</li>
              <li><strong>No Credit Card:</strong> Not required for trial signup</li>
              <li><strong>Full Features:</strong> Access to all plan features</li>
              <li><strong>Cancellation:</strong> Cancel anytime during trial - no charge</li>
              <li><strong>Auto-Conversion:</strong> Converts to paid after trial unless canceled</li>
            </ul>
          </Section>

          <Section title="8. Cancellation vs Refund">
            <Subsection title="8.1 Cancellation (After 14 Days)">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Cancel anytime via account settings</li>
                <li>Service continues until end of billing period</li>
                <li>No refund for unused time</li>
                <li>Data retained for 30 days after cancellation</li>
              </ul>
            </Subsection>

            <Subsection title="8.2 Refund (Within 14 Days)">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Full refund of payment</li>
                <li>Immediate account suspension</li>
                <li>Data export available for 7 days</li>
                <li>Cannot re-activate account</li>
              </ul>
            </Subsection>
          </Section>

          <Section title="9. Disputed Charges & Chargebacks">
            <p className="mb-4">
              <strong>⚠️ Important:</strong> Please contact support BEFORE filing a chargeback.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Filing chargeback without contacting us may result in account termination</li>
              <li>Chargebacks incur processing fees which we may pursue</li>
              <li>We respond to all disputes within 24-48 hours</li>
              <li>Legitimate disputes are resolved quickly and fairly</li>
            </ul>
          </Section>

          <Section title="10. Exceptions">
            <p className="mb-4">Refunds may be denied if:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Account used for illegal or fraudulent activity</li>
              <li>Violation of Terms of Service</li>
              <li>Excessive usage or abuse of platform</li>
              <li>Multiple refund requests from same entity</li>
              <li>Request made after 14-day period</li>
            </ul>
          </Section>

          <Section title="11. Enterprise Plans">
            <p className="mb-4">Custom refund terms may apply to Enterprise plans:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Negotiated in service agreement</li>
              <li>May include custom refund windows</li>
              <li>Handled on case-by-case basis</li>
              <li>Contact dedicated account manager</li>
            </ul>
          </Section>

          <Section title="12. Contact for Refund">
            <p className="mb-4">To request a refund or ask questions:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Email:</strong> support@oasisbipro.com (Subject: "Refund Request")</li>
              <li><strong>WhatsApp:</strong> +62 857-1265-8316</li>
              <li><strong>Response Time:</strong> Within 24 hours (business days)</li>
            </ul>
          </Section>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
            <h3 className="text-blue-900 font-bold mb-2">💡 Need Help?</h3>
            <p className="text-blue-800">
              Before requesting a refund, let us help! Many issues can be resolved with support. Our team is here to ensure your success with OASIS BI PRO.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-gray-600">
              <strong>Policy Changes:</strong> We reserve the right to modify this Refund Policy. Changes will be posted on this page with updated date.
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
