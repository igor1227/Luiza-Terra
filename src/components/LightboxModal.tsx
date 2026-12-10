import {useEffect, useRef} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {GalleryImageItem} from '../data/landingData';

interface LightboxModalProps {
  images: GalleryImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const currentImage = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null || !currentImage) {
    return null;
  }

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % images.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${currentImage.alt}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241118]/92 p-4 backdrop-blur-xs sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top Bar Controls */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6">
        <span className="pointer-events-auto text-xs font-medium tracking-[0.12em] text-[#FCE7ED] tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar imagem ampliada"
          className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FCE7ED]/30 bg-[#3C1C27]/85 text-white transition-colors duration-200 hover:bg-white hover:text-[#2F1921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCE7ED]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Main Content Container */}
      <div
        className="relative flex max-h-[85vh] w-full max-w-5xl items-center justify-center"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Imagem anterior"
          className="mr-2 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FCE7ED]/25 bg-[#3C1C27]/80 text-white transition-colors duration-200 hover:bg-white hover:text-[#2F1921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCE7ED] sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <figure
          className="flex max-h-[82vh] flex-col items-center justify-center"
          onClick={(event) => event.stopPropagation()}
        >
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
          />
          <figcaption className="mt-3 text-center text-xs tracking-wide text-[#FCE7ED]/85">
            Os resultados podem variar de pessoa para pessoa.
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Próxima imagem"
          className="ml-2 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FCE7ED]/25 bg-[#3C1C27]/80 text-white transition-colors duration-200 hover:bg-white hover:text-[#2F1921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCE7ED] sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed inset-x-0 bottom-4 z-10 flex items-center justify-center gap-4 sm:hidden">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Imagem anterior"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FCE7ED]/30 bg-[#3C1C27]/90 text-white transition-colors active:bg-white active:text-[#2F1921]"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Próxima imagem"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FCE7ED]/30 bg-[#3C1C27]/90 text-white transition-colors active:bg-white active:text-[#2F1921]"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
