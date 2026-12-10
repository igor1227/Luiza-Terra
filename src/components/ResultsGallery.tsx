import {useState} from 'react';
import {Maximize2} from 'lucide-react';
import {RESULT_GALLERY_IMAGES, type GalleryImageItem} from '../data/landingData';
import {ResilientImage} from './ResilientImage';
import {useReveal} from '../hooks/useReveal';

interface ResultsGalleryProps {
  onSelectImage: (index: number) => void;
  images?: GalleryImageItem[];
}

type GalleryFilter = 'todos' | 'pessoas' | 'dentes';

export function ResultsGallery({
  onSelectImage,
  images = RESULT_GALLERY_IMAGES,
}: ResultsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('todos');
  const {ref, isVisible} = useReveal<HTMLElement>();

  const peopleImages = images
    .map((img, originalIndex) => ({img, originalIndex}))
    .filter((item) => item.img.category === 'pessoas');

  const dentalImages = images
    .map((img, originalIndex) => ({img, originalIndex}))
    .filter((item) => item.img.category === 'dentes');

  const showPeople = activeFilter === 'todos' || activeFilter === 'pessoas';
  const showDental = activeFilter === 'todos' || activeFilter === 'dentes';

  return (
    <section
      id="resultados"
      ref={ref}
      aria-labelledby="resultados-heading"
      className={`reveal-section scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A96278] uppercase">
              Galeria de registros
            </p>
            <h2
              id="resultados-heading"
              className="font-serif text-3xl leading-[1.15] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl lg:text-[2.75rem]"
            >
              Cada sorriso tem sua própria história.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#684C56]">
              Registros organizados entre transformações completas no sorriso e detalhes dentais.
              Toque em qualquer imagem para ampliar.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filtrar galeria de resultados"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#F4D9E2] bg-[#FFF7FA] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'todos'}
              onClick={() => setActiveFilter('todos')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                activeFilter === 'todos'
                  ? 'bg-[#F5C6D6] text-[#3B1E28]'
                  : 'text-[#684C56] hover:text-[#3B1E28]'
              }`}
            >
              Todos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'pessoas'}
              onClick={() => setActiveFilter('pessoas')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                activeFilter === 'pessoas'
                  ? 'bg-[#F5C6D6] text-[#3B1E28]'
                  : 'text-[#684C56] hover:text-[#3B1E28]'
              }`}
            >
              Pessoas e Sorrisos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'dentes'}
              onClick={() => setActiveFilter('dentes')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                activeFilter === 'dentes'
                  ? 'bg-[#F5C6D6] text-[#3B1E28]'
                  : 'text-[#684C56] hover:text-[#3B1E28]'
              }`}
            >
              Detalhes Dentais
            </button>
          </div>
        </div>

        <div className="space-y-12">
          {/* Group 1: People & Smiles */}
          {showPeople ? (
            <div>
              <div className="mb-5 flex items-baseline justify-between border-b border-[#F4D9E2] pb-3">
                <h3 className="font-serif text-2xl font-medium text-[#3B1E28]">
                  Sorrisos e Pacientes
                </h3>
                <span className="text-xs font-medium text-[#A96278] tabular-nums">
                  {String(peopleImages.length).padStart(2, '0')} registros
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {peopleImages.map(({img, originalIndex}) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => onSelectImage(originalIndex)}
                    aria-label={`Ampliar ${img.alt}`}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-[#F4D9E2] bg-[#FCEEF3] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96278]"
                  >
                    <ResilientImage
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#3B1E28]/0 transition-colors duration-300 group-hover:bg-[#3B1E28]/8"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4D9E2] bg-white/95 text-[#A96278] shadow-xs opacity-90 transition-all duration-200 group-hover:scale-105 group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Group 2: Dental Close-Ups */}
          {showDental ? (
            <div>
              <div className="mb-5 flex items-baseline justify-between border-b border-[#F4D9E2] pb-3">
                <h3 className="font-serif text-2xl font-medium text-[#3B1E28]">
                  Detalhes Dentais
                </h3>
                <span className="text-xs font-medium text-[#A96278] tabular-nums">
                  {String(dentalImages.length).padStart(2, '0')} registros
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {dentalImages.map(({img, originalIndex}) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => onSelectImage(originalIndex)}
                    aria-label={`Ampliar ${img.alt}`}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-[#F4D9E2] bg-[#FCEEF3] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96278]"
                  >
                    <ResilientImage
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#3B1E28]/0 transition-colors duration-300 group-hover:bg-[#3B1E28]/8"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4D9E2] bg-white/95 text-[#A96278] shadow-xs opacity-90 transition-all duration-200 group-hover:scale-105 group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <p className="mt-10 border-t border-[#F4D9E2] pt-5 text-xs tracking-[0.02em] text-[#876A74]">
          Os resultados podem variar de pessoa para pessoa.
        </p>
      </div>
    </section>
  );
}
