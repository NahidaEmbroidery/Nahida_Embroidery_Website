import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useSiteConfig } from '../hooks/useSiteConfig';

interface CTASectionProps {
  heading?: string;
  accentHeading?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  showWhatsApp?: boolean;
}

export function CTASection({
  heading,
  accentHeading,
  description = "Let's discuss your custom embroidery and bulk manufacturing requirements.",
  primaryLabel = 'Start Your Inquiry',
  primaryTo = '/get-a-quote',
  showWhatsApp = true,
}: CTASectionProps) {
  const siteConfig = useSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber);
  const resolvedHeading = heading ?? 'Have a Vision for Your';
  const resolvedAccentHeading =
    heading === undefined ? (accentHeading ?? 'Next Collection?') : accentHeading;

  return (
    <section className="bg-navy text-stone-light py-14 sm:py-20 lg:py-24 mb-12 sm:mb-20 lg:mb-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold font-medium mb-4">
          Bulk Custom Inquiries
        </p>

        <h2 className="text-section-heading text-stone-light max-w-2xl mx-auto">
          {resolvedHeading}
          {resolvedAccentHeading && (
            <>
              {' '}
              <span className="italic font-normal text-gold">{resolvedAccentHeading}</span>
            </>
          )}
        </h2>
        <p className="mt-5 text-[16px] leading-[1.7] text-stone-light/82 max-w-xl mx-auto">
          {description}
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
          <Button
            component={Link}
            to={primaryTo}
            variant="contained"
            color="secondary"
            size="large"
          >
            {primaryLabel}
          </Button>

          {showWhatsApp &&
            (whatsappUrl ? (
              <Button
                component="a"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="large"
                startIcon={<MessageCircle className="w-4 h-4 text-gold" />}
                sx={{
                  borderColor: 'rgba(210, 154, 58, 0.5)',
                  color: '#F2EFE9',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  '&:hover': {
                    borderColor: '#E2B35B',
                    backgroundColor: 'rgba(210, 154, 58, 0.14)',
                  },
                }}
              >
                Chat on WhatsApp
              </Button>
            ) : (
              <Button
                component={Link}
                to="/contact?channel=whatsapp"
                variant="outlined"
                size="large"
                startIcon={<MessageCircle className="w-4 h-4 text-gold" />}
                sx={{
                  borderColor: 'rgba(210, 154, 58, 0.5)',
                  color: '#F2EFE9',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  '&:hover': {
                    borderColor: '#E2B35B',
                    backgroundColor: 'rgba(210, 154, 58, 0.14)',
                  },
                }}
              >
                Chat on WhatsApp
              </Button>
            ))}
        </div>
      </div>
    </section>
  );
}
