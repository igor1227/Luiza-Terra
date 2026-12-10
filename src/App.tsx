import {useEffect, useState} from 'react';
import {Instagram} from 'lucide-react';
import {AboutSection} from './components/AboutSection';
import {ConsultationStepsSection} from './components/ConsultationStepsSection';
import {FinalCtaSection, IntermediateCtaSection} from './components/CtaBannerSections';
import {FloatingWhatsAppButton} from './components/FloatingWhatsAppButton';
import {LightboxModal} from './components/LightboxModal';
import {LocationSection} from './components/LocationSection';
import {ResilientImage} from './components/ResilientImage';
import {ResultsGallery} from './components/ResultsGallery';
import {RoutineShowcase} from './components/RoutineShowcase';
import {TopNav} from './components/TopNav';
import {TrustPillarsSection} from './components/TrustPillarsSection';
import {WhatsAppCta} from './components/WhatsAppCta';
import {HERO_IMAGE, PROFESSIONAL_INFO, RESULT_GALLERY_IMAGES} from './data/landingData';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  return (
    <div id="topo" className="min-h-screen bg-white text-[#3B1E28]">
      <TopNav />

      <main>
        {/* SEÇÃO 01 — HERO */}
        <section
          aria-labelledby="hero-heading"
          className="border-b border-[#F4D9E2] bg-white pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Hero Portrait */}
              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="aspect-[3/4] h-full overflow-hidden rounded-2xl border border-[#F4D9E2] bg-[#FCEEF3] lg:aspect-auto lg:min-h-[560px]">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Hero Copy & Primary Conversion */}
              <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6 lg:py-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A96278] uppercase">
                  {PROFESSIONAL_INFO.profession} · {PROFESSIONAL_INFO.specialties}
                </p>

                <h1
                  id="hero-heading"
                  className="mt-4 font-serif text-[2.25rem] leading-[1.08] font-medium tracking-[-0.015em] text-[#3B1E28] text-balance sm:text-[3rem] lg:text-[3.5rem]"
                >
                  Seu sorriso merece cuidado, atenção e um tratamento feito para você.
                </h1>

                <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#684C56] sm:text-[17px]">
                  Atendimento odontológico individualizado em {PROFESSIONAL_INFO.location},
                  conduzido com escuta, clareza e respeito às suas necessidades desde a primeira
                  conversa.
                </p>

                <div className="mt-8 sm:mt-10">
                  <WhatsAppCta
                    label="Agendar minha primeira consulta gratuita"
                    microcopy="Resposta rápida • Sem compromisso"
                    variant="primary"
                  />
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#F4D9E2] pt-5 text-xs text-[#684C56]">
                  <span>{PROFESSIONAL_INFO.role}</span>
                  <span aria-hidden="true" className="text-[#A96278]">
                    ·
                  </span>
                  <span>{PROFESSIONAL_INFO.location}</span>
                  <span aria-hidden="true" className="text-[#A96278]">
                    ·
                  </span>
                  <span className="tabular-nums">{PROFESSIONAL_INFO.cro}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 02 — QUEM SOU EU */}
        <AboutSection />

        {/* SEÇÃO 03 — RESULTADOS REAIS (Pessoas e Detalhes Dentais) */}
        <ResultsGallery onSelectImage={(index) => setLightboxIndex(index)} />

        {/* SEÇÃO 04 — POR QUE CONFIAR NO MEU TRABALHO? */}
        <TrustPillarsSection />

        {/* SEÇÃO 05 — CTA INTERMEDIÁRIO */}
        <IntermediateCtaSection />

        {/* SEÇÃO 06 — COMO FUNCIONA A PRIMEIRA CONSULTA? */}
        <ConsultationStepsSection />

        {/* SEÇÃO 07 — CONHEÇA MAIS SOBRE MIM */}
        <RoutineShowcase />

        {/* SEÇÃO 08 — CTA FINAL */}
        <FinalCtaSection />

        {/* LOCALIZAÇÃO E ATENDIMENTO */}
        <LocationSection />
      </main>

      {/* SEÇÃO 09 — RODAPÉ */}
      <footer className="border-t border-[#F4D9E2] bg-white py-12 pb-24 sm:py-14 md:pb-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div className="space-y-1">
            <p className="font-serif text-xl font-semibold text-[#3B1E28]">
              {PROFESSIONAL_INFO.name}
            </p>
            <p className="text-xs tracking-[0.02em] text-[#684C56]">
              {PROFESSIONAL_INFO.profession} · {PROFESSIONAL_INFO.cro} ·{' '}
              {PROFESSIONAL_INFO.location}
            </p>
            <p className="text-xs text-[#876A74]">{PROFESSIONAL_INFO.copyright}</p>
          </div>

          <a
            href={PROFESSIONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Dra. Luiza Terra"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#F4D9E2] bg-[#FFF7FA] px-4 py-2.5 text-sm font-medium text-[#8C4B60] transition-colors duration-200 hover:border-[#ECC0CF] hover:bg-[#FCEEF3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A96278]"
          >
            <Instagram className="h-4 w-4 text-[#A96278]" strokeWidth={1.75} aria-hidden="true" />
            <span>@draluizaterra</span>
          </a>
        </div>
      </footer>

      {/* Lightbox para Galeria de Resultados */}
      <LightboxModal
        images={RESULT_GALLERY_IMAGES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIndex) => setLightboxIndex(nextIndex)}
      />

      {/* Ícone Verde do WhatsApp no canto inferior direito */}
      <FloatingWhatsAppButton />
    </div>
  );
}
