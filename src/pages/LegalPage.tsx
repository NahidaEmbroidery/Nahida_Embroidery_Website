import { Link } from 'react-router-dom';
import { PageSEO } from '../components/PageSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <PageSEO
        title={`${title} | Nahida Embroidery`}
        description={`${title} governing B2B inquiries and custom embroidery manufacturing communications with Nahida Embroidery.`}
      />

      <section className="bg-stone section-padding">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
          <h1 className="text-page-heading text-navy mb-6 sm:mb-8">{title}</h1>

          <div className="bg-stone-light rounded-2xl shadow-[0_14px_38px_-16px_rgba(9,26,52,0.14)] p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 text-[14.5px] sm:text-[15px] leading-[1.75] text-charcoal/82">
            {isPrivacy ? (
              <>
                <p>
                  Nahida Embroidery respects the confidentiality of every brand and business inquiry.
                  Information submitted through our Bulk Inquiry form—including company names,
                  contact details, product specifications, and uploaded design reference files—is
                  used strictly to evaluate and respond to your B2B manufacturing inquiry.
                </p>
                <p>
                  Client-provided logos, sketches, and reference artwork remain the intellectual
                  property of the submitting business and are handled with discretion for project
                  assessment only.
                </p>
                <p>
                  To request updates or deletion of submitted inquiry records, please reach out via
                  our{' '}
                  <Link to="/contact" className="text-navy font-medium underline hover:text-gold-deep">
                    Contact Page
                  </Link>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  Nahida Embroidery operates exclusively as a business-to-business (B2B) custom
                  embroidery manufacturing partner accepting bulk custom inquiries. Website
                  content, category descriptions, and visual references are provided to introduce
                  customization capabilities rather than ready-made retail stock.
                </p>
                <p>
                  Final project specifications, quantities, design approvals, and commercial terms
                  are established directly between Nahida Embroidery and the client business during
                  formal inquiry review.
                </p>
                <p>
                  For project-specific inquiries, please submit your requirements through our{' '}
                  <Link to="/get-a-quote" className="text-navy font-medium underline hover:text-gold-deep">
                    Bulk Quote Inquiry
                  </Link>{' '}
                  form.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
