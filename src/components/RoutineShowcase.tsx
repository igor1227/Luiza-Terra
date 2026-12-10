import {PROFESSIONAL_INFO, ROUTINE_PHOTO} from '../data/landingData';
import {ResilientImage} from './ResilientImage';
import {useReveal} from '../hooks/useReveal';

const ROUTINE_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Atendimento sem pressa',
    text: 'Cada horário é reservado para ouvir suas dúvidas e avaliar suas necessidades com calma.',
  },
  {
    index: '02',
    title: 'Planejamento individualizado',
    text: 'Em Endodontia e Reabilitação Oral, cada orientação parte das particularidades do seu sorriso.',
  },
  {
    index: '03',
    title: 'Acolhimento em Belo Horizonte',
    text: 'Na Clínica Luiza Terra, cada detalhe da rotina busca proporcionar tranquilidade do início ao fim.',
  },
] as const;

export function RoutineShowcase() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      id="rotina"
      ref={ref}
      aria-labelledby="rotina-heading"
      className={`reveal-section scroll-mt-20 bg-[#FFF7FA] py-20 sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy & Minimalist Hairline Highlights */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A96278] uppercase">
              Rotina clínica
            </p>
            <h2
              id="rotina-heading"
              className="font-serif text-3xl leading-[1.14] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl lg:text-[2.75rem]"
            >
              Um pouco mais da minha rotina.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#684C56] sm:text-base">
              No dia a dia da {PROFESSIONAL_INFO.clinicName}, meu foco está em unir precisão
              técnica e acolhimento humano em cada etapa do atendimento.
            </p>

            <div className="mt-8 divide-y divide-[#F4D9E2] border-y border-[#F4D9E2]">
              {ROUTINE_HIGHLIGHTS.map((item) => (
                <div key={item.index} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-lg font-medium text-[#A96278] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#3B1E28]">{item.title}</h3>
                  </div>
                  <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#684C56]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Single Exclusive Routine Portrait */}
          <figure className="order-1 lg:order-2 lg:col-span-6">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#F4D9E2] bg-[#FCEEF3]">
              <ResilientImage
                src={ROUTINE_PHOTO.src}
                alt={ROUTINE_PHOTO.alt}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between px-1 text-xs tracking-[0.03em] text-[#684C56]">
              <span>{PROFESSIONAL_INFO.name}</span>
              <span className="text-[#A96278]">{PROFESSIONAL_INFO.location}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
