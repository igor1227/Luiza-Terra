import {WhatsAppCta} from './WhatsAppCta';
import {useReveal} from '../hooks/useReveal';

export function IntermediateCtaSection() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="cta-intermediario-heading"
      className={`reveal-section border-y border-[#F4D9E2] bg-[#FCEEF3] py-20 text-[#3B1E28] sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="mx-auto mb-6 h-px w-12 bg-[#A96278]/45" aria-hidden="true" />
        <h2
          id="cta-intermediario-heading"
          className="mx-auto max-w-2xl font-serif text-3xl leading-[1.15] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl lg:text-[2.85rem]"
        >
          Que tal dar o primeiro passo para cuidar do seu sorriso?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.7] text-[#684C56] sm:text-base">
          Entre em contato comigo pelo WhatsApp e agende sua primeira consulta gratuita. Será uma
          oportunidade para conhecer suas necessidades e conversar sobre as possibilidades de
          cuidado.
        </p>

        <div className="mt-9 flex justify-center">
          <WhatsAppCta
            label="Agendar primeira consulta gratuita"
            microcopy="Sem compromisso."
            variant="light"
            className="items-center"
          />
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="cta-final-heading"
      className={`reveal-section bg-white py-20 sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A96278] uppercase">
          Primeiro contato
        </p>
        <h2
          id="cta-final-heading"
          className="mx-auto max-w-2xl font-serif text-3xl leading-[1.15] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl lg:text-[2.85rem]"
        >
          Seu próximo passo começa com uma conversa.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.7] text-[#684C56] sm:text-base">
          Agende sua primeira consulta gratuita e venha conhecer meu trabalho.
        </p>

        <div className="mt-9 flex justify-center">
          <WhatsAppCta
            label="Agendar minha primeira consulta gratuita pelo WhatsApp"
            microcopy="Resposta rápida • Sem compromisso"
            variant="primary"
            className="items-center"
          />
        </div>
      </div>
    </section>
  );
}
