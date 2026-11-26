import { Link } from 'react-router-dom';
import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useSiteConfig } from '../hooks/useSiteConfig';

export function WhatsAppButton() {
  const siteConfig = useSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber);
  const label = whatsappUrl ? 'Chat on WhatsApp' : 'WhatsApp Business Inquiry';

  const fabSx = {
    position: 'fixed',
    bottom: { xs: 20, sm: 28 },
    right: { xs: 20, sm: 28 },
    zIndex: 30,
    backgroundColor: '#091A34',
    color: '#D29A3A',
    border: '1px solid rgba(210, 154, 58, 0.7)',
    boxShadow: '0 14px 30px -10px rgba(5, 16, 34, 0.45)',
    transition: 'transform 200ms ease, background-color 200ms ease',
    '&:hover': {
      backgroundColor: '#132B4F',
      transform: 'translateY(-2px)',
    },
  } as const;

  return (
    <Tooltip title={label} placement="left" arrow>
      {whatsappUrl ? (
        <Fab
          component="a"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Nahida Embroidery on WhatsApp"
          size="medium"
          sx={fabSx}
        >
          <MessageCircle className="w-5 h-5" />
        </Fab>
      ) : (
        <Fab
          component={Link}
          to="/contact?channel=whatsapp"
          aria-label="Inquire via WhatsApp or Contact Desk"
          size="medium"
          sx={fabSx}
        >
          <MessageCircle className="w-5 h-5" />
        </Fab>
      )}
    </Tooltip>
  );
}
