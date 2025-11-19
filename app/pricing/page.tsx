import Link from "next/link";
import { Check, X } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Harga yang Transparan dan Terjangkau
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Semua paket include 14-day money-back guarantee.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Starter */}
          <PricingCard
            name="Starter"
            price="299K"
            period="/bulan"
            description="Perfect untuk startup dan solo founders"
            features={[
              { text: "1 anggota team", included: true },
              { text: "10,000 events/bulan", included: true },
              { text: "3 integrasi data sources", included: true },
              { text: "Basic analytics dashboard", included: true },
              { text: "Email support", included: true },
              { text: "7-day data retention", included: true },
              { text: "AI-powered insights", included: false },
              { text: "Multi-touch attribution", included: false },
              { text: "Custom reports", included: false },
              { text: "Priority support", included: false },
            ]}
            cta="Mulai Gratis"
            ctaLink="/dashboard?plan=starter"
          />

          {/* Professional (Popular) */}
          <PricingCard
            name="Professional"
            price="999K"
            period="/bulan"
            description="Paling populer untuk growing businesses"
            popular={true}
            features={[
              { text: "5 anggota team", included: true },
              { text: "100,000 events/bulan", included: true },
              { text: "Unlimited integrasi", included: true },
              { text: "Advanced analytics dashboard", included: true },
              { text: "Priority support", included: true },
              { text: "90-day data retention", included: true },
              { text: "AI-powered insights & anomaly detection", included: true },
              { text: "Multi-touch attribution (5 models)", included: true },
              { text: "Automated custom reports", included: true },
              { text: "Team collaboration features", included: true },
            ]}
            cta="Mulai Gratis"
            ctaLink="/dashboard?plan=professional"
          />

          {/* Enterprise */}
          <PricingCard
            name="Enterprise"
            price="3.999K"
            period="/bulan"
            description="For enterprises dengan needs khusus"
            features={[
              { text: "Unlimited team members", included: true },
              { text: "Unlimited events", included: true },
              { text: "Unlimited integrations", included: true },
              { text: "Full analytics suite", included: true },
              { text: "Dedicated account manager", included: true },
              { text: "Unlimited data retention", included: true },
              { text: "Advanced AI/ML models", included: true },
              { text: "White-label solution", included: true },
              { text: "Custom integrations", included: true },
              { text: "API access", included: true },
              { text: "SLA guarantee 99.9%", included: true },
              { text: "SOC2 compliance", included: true },
            ]}
            cta="Hubungi Sales"
            ctaLink="/legal/contact?subject=enterprise"
          />
        </div>

        {/* Feature Comparison Table */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Perbandingan Fitur Lengkap
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6">Fitur</th>
                  <th className="text-center py-4 px-6">Starter</th>
                  <th className="text-center py-4 px-6 bg-primary-50">Professional</th>
                  <th className="text-center py-4 px-6">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <ComparisonRow feature="Team Members" starter="1" professional="5" enterprise="Unlimited" />
                <ComparisonRow feature="Events per Month" starter="10,000" professional="100,000" enterprise="Unlimited" />
                <ComparisonRow feature="Data Integrations" starter="3" professional="Unlimited" enterprise="Unlimited + Custom" />
                <ComparisonRow feature="Data Retention" starter="7 days" professional="90 days" enterprise="Unlimited" />
                <ComparisonRow feature="Dashboard Analytics" starter="Basic" professional="Advanced" enterprise="Full Suite" />
                <ComparisonRow feature="AI Insights" starter="❌" professional="✅" enterprise="✅ Advanced" />
                <ComparisonRow feature="Anomaly Detection" starter="❌" professional="✅" enterprise="✅" />
                <ComparisonRow feature="Revenue Forecasting" starter="❌" professional="✅" enterprise="✅" />
                <ComparisonRow feature="Customer Segmentation" starter="❌" professional="✅" enterprise="✅" />
                <ComparisonRow feature="Multi-Touch Attribution" starter="❌" professional="5 models" enterprise="All models + Custom" />
                <ComparisonRow feature="Automated Reports" starter="❌" professional="✅" enterprise="✅ + Custom" />
                <ComparisonRow feature="White-label" starter="❌" professional="❌" enterprise="✅" />
                <ComparisonRow feature="API Access" starter="❌" professional="❌" enterprise="✅" />
                <ComparisonRow feature="Support" starter="Email" professional="Priority" enterprise="Dedicated Manager" />
                <ComparisonRow feature="SLA" starter="Best effort" professional="99% uptime" enterprise="99.9% + SLA" />
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <FAQItem
              question="Apakah ada free trial?"
              answer="Ya! Semua paket include 14-day free trial. No credit card required untuk sign up."
            />
            <FAQItem
              question="Bagaimana cara pembayaran?"
              answer="Kami support pembayaran via Midtrans: Credit Card, Virtual Account (BCA, Mandiri, BNI, BRI), E-wallet (GoPay, DANA, OVO), dan QRIS."
            />
            <FAQItem
              question="Apakah bisa refund?"
              answer="Ya, kami provide 14-day money-back guarantee. Jika tidak satisfied, kami akan refund 100% dalam 7 hari kerja."
            />
            <FAQItem
              question="Apakah bisa upgrade atau downgrade paket?"
              answer="Ya, Anda bisa upgrade atau downgrade paket kapan saja. Perubahan akan berlaku di billing cycle berikutnya."
            />
            <FAQItem
              question="Apakah data saya aman?"
              answer="Absolutely! Kami menggunakan end-to-end encryption, SOC2 compliance, dan GDPR-compliant. Data Anda stored di server yang secure dengan backup otomatis."
            />
            <FAQItem
              question="Bagaimana cara integrasi dengan data sources saya?"
              answer="Kami provide easy-to-use connectors untuk Google Analytics, Shopee, Tokopedia, Facebook Ads, dan 50+ platforms. Setup hanya membutuhkan 5-10 menit."
            />
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl p-12">
          <h2 className="text-4xl font-bold mb-4">
            Siap Transform Data Into Revenue?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join 500+ businesses yang sudah accelerate growth dengan OASIS BI PRO
          </p>
          <Link href="/dashboard" className="inline-block bg-white text-primary-600 px-10 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors">
            Mulai Gratis 14 Hari →
          </Link>
        </div>
      </div>
    </div>
  );
}

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: { text: string; included: boolean }[];
  popular?: boolean;
  cta: string;
  ctaLink: string;
}

function PricingCard({ name, price, period, description, features, popular, cta, ctaLink }: PricingCardProps) {
  return (
    <div className={`relative bg-white rounded-2xl shadow-xl p-8 ${popular ? 'ring-2 ring-primary-600' : ''}`}>
      {popular && (
        <div className="absolute top-0 right-0 bg-primary-600 text-white px-4 py-1 rounded-bl-xl rounded-tr-2xl text-sm font-semibold">
          POPULAR
        </div>
      )}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{name}</h3>
        <div className="flex items-baseline mb-2">
          <span className="text-5xl font-bold text-gray-900">Rp {price}</span>
          <span className="text-gray-600 ml-2">{period}</span>
        </div>
        <p className="text-gray-600">{description}</p>
      </div>
      
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            {feature.included ? (
              <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
            ) : (
              <X className="w-5 h-5 text-gray-300 mr-3 mt-0.5 flex-shrink-0" />
            )}
            <span className={feature.included ? "text-gray-700" : "text-gray-400"}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
      
      <Link
        href={ctaLink}
        className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
          popular
            ? 'bg-primary-600 text-white hover:bg-primary-700'
            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}

function ComparisonRow({ feature, starter, professional, enterprise }: { feature: string; starter: string; professional: string; enterprise: string }) {
  return (
    <tr>
      <td className="py-4 px-6 font-medium text-gray-900">{feature}</td>
      <td className="py-4 px-6 text-center text-gray-600">{starter}</td>
      <td className="py-4 px-6 text-center text-gray-900 bg-primary-50 font-semibold">{professional}</td>
      <td className="py-4 px-6 text-center text-gray-600">{enterprise}</td>
    </tr>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{question}</h3>
      <p className="text-gray-600">{answer}</p>
    </div>
  );
}
