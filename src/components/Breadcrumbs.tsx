import { Link } from 'react-router-dom';
import MuiBreadcrumbs from '@mui/material/Breadcrumbs';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
  centered?: boolean;
}

export function Breadcrumbs({ items, light = false, centered = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 ${centered ? 'flex justify-center' : ''}`}>
      <MuiBreadcrumbs
        separator={
          <ChevronRight className={`w-3.5 h-3.5 ${light ? 'text-[#C8A477]' : 'text-gold-deep'}`} />
        }
        aria-label="breadcrumb"
        sx={{
          '& .MuiBreadcrumbs-ol': {
            alignItems: 'center',
            justifyContent: centered ? 'center' : 'flex-start',
            flexWrap: 'wrap',
            gap: '2px',
          },
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          if (isLast || !item.to) {
            return (
              <span
                key={`${item.label}-${idx}`}
                aria-current="page"
                className={`text-[11.5px] tracking-[0.1em] uppercase font-semibold ${
                  light ? 'text-white' : 'text-navy'
                }`}
              >
                {item.label}
              </span>
            );
          }

          return (
            <Link
              key={`${item.label}-${idx}`}
              to={item.to}
              className={`text-[11.5px] tracking-[0.1em] uppercase transition-colors ${
                light
                  ? 'text-[#F4F0E8]/72 hover:text-[#C8A477]'
                  : 'text-slate-ink hover:text-navy'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </MuiBreadcrumbs>
    </nav>
  );
}
