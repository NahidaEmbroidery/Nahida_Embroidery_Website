import { useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import Fade from '@mui/material/Fade';
import IconButton from '@mui/material/IconButton';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, slides.length, onChangeIndex]);

  const current = activeIndex !== null ? slides[activeIndex] : undefined;

  return (
    <Dialog
      fullScreen
      open={Boolean(current)}
      onClose={onClose}
      slots={{ transition: Fade }}
      aria-label={current ? `Image preview: ${current.title}` : 'Image preview'}
      slotProps={{
        paper: {
          sx: {
            backgroundColor: 'rgba(5, 16, 34, 0.96)',
            backdropFilter: 'blur(8px)',
            color: '#F2EFE9',
            borderRadius: 0,
          },
        },
      }}
    >
      {current && activeIndex !== null && (
        <div
          className="h-full w-full flex flex-col justify-between p-4 sm:p-6 lg:p-10"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-stone-light z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[12px] tracking-[0.16em] uppercase text-gold-light tabular-nums font-medium">
              {current.category ? `${current.category} · ` : ''}
              {activeIndex + 1} / {slides.length}
            </div>
            <IconButton
              onClick={onClose}
              aria-label="Close lightbox"
              sx={{
                color: '#F2EFE9',
                border: '1px solid rgba(210, 154, 58, 0.45)',
                borderRadius: '3px',
                width: 44,
                height: 44,
                '&:hover': {
                  backgroundColor: 'rgba(210, 154, 58, 0.16)',
                },
              }}
            >
              <X className="w-5 h-5" />
            </IconButton>
          </div>

          {/* Main Image Frame */}
          <div
            className="relative flex-1 flex items-center justify-center my-3 sm:my-4 px-2 sm:px-14 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {slides.length > 1 && (
              <IconButton
                onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
                aria-label="Previous image"
                sx={{
                  position: 'absolute',
                  left: { xs: 4, sm: 8 },
                  zIndex: 10,
                  width: { xs: 40, sm: 44 },
                  height: { xs: 40, sm: 44 },
                  borderRadius: '3px',
                  backgroundColor: 'rgba(9, 26, 52, 0.88)',
                  border: '1px solid rgba(210, 154, 58, 0.4)',
                  color: '#F2EFE9',
                  '&:hover': {
                    backgroundColor: '#D29A3A',
                    color: '#091A34',
                  },
                }}
              >
                <ChevronLeft className="w-5 h-5" />
              </IconButton>
            )}

            <img
              src={current.src}
              alt={current.alt}
              referrerPolicy="no-referrer"
              className="max-h-[65vh] sm:max-h-[72vh] max-w-full object-contain rounded-xl sm:rounded-2xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)]"
            />

            {slides.length > 1 && (
              <IconButton
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                aria-label="Next image"
                sx={{
                  position: 'absolute',
                  right: { xs: 0, sm: 8 },
                  zIndex: 10,
                  width: 44,
                  height: 44,
                  borderRadius: '3px',
                  backgroundColor: 'rgba(9, 26, 52, 0.88)',
                  border: '1px solid rgba(210, 154, 58, 0.4)',
                  color: '#F2EFE9',
                  '&:hover': {
                    backgroundColor: '#D29A3A',
                    color: '#091A34',
                  },
                }}
              >
                <ChevronRight className="w-5 h-5" />
              </IconButton>
            )}
          </div>

          {/* Caption Bar */}
          <div
            className="max-w-2xl mx-auto text-center text-stone-light"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-[23px] font-normal text-stone-light">{current.title}</h3>
            <p className="mt-1 text-[13px] text-stone-light/78">{current.caption}</p>
          </div>
        </div>
      )}
    </Dialog>
  );
}
