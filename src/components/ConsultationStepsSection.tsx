import {CONSULTATION_STEPS} from '../data/landingData';
import {useReveal} from '../hooks/useReveal';

export function ConsultationStepsSection() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      id="consulta"
      ref={ref}
      aria-labelledby="como-funciona-heading"
      className={`reveal-section scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A96278] uppercase">
              Passo a passo
            </p>
            <h2
              id="como-funciona-heading"
              className="font-serif text-3xl leading-[1.15] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl lg:text-[2.75rem]"
            >
              Como funciona a primeira consulta?
            </h2>
          </div>
          <p className="max-w-md border-b border-[#F4D9E2] pb-2 text-sm font-medium text-[#A96278]">
            Sua primeira consulta é gratuita e sem compromisso.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
          {CONSULTATION_STEPS.map((step) => (
            <li key={step.number} className="flex flex-col border-t border-[#F4D9E2] pt-6">
              <span className="font-serif text-4xl font-medium tracking-tight text-[#A96278] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl leading-snug font-medium text-[#3B1E28]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#684C56]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
