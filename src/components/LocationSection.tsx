import {MapPin, MessageCircle} from 'lucide-react';
import {PROFESSIONAL_INFO} from '../data/landingData';
import {useReveal} from '../hooks/useReveal';

export function LocationSection() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      id="localizacao"
      ref={ref}
      aria-labelledby="localizacao-heading"
      className={`reveal-section scroll-mt-20 border-t border-[#F4D9E2] bg-[#FFF7FA] py-20 sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A96278] uppercase">
              Localização
            </p>
            <h2
              id="localizacao-heading"
              className="font-serif text-3xl leading-[1.15] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl"
            >
              Atendimento presencial em {PROFESSIONAL_INFO.location}
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-[#684C56]">
              As consultas acontecem na {PROFESSIONAL_INFO.clinicName}, com horário reservado
              exclusivamente para cada paciente. Ao agendar pelo WhatsApp, você recebe todas as
              orientações de acesso e localização.
            </p>

            <div className="mt-8">
              <a
                href={PROFESSIONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-[#ECC0CF] bg-[#F5C6D6] px-6 py-3 text-sm font-medium text-[#3B1E28] transition-colors duration-150 hover:bg-[#EEB4C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A96278]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#8C4B60]" strokeWidth={1.75} aria-hidden="true" />
                <span>Solicitar endereço pelo WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <dl className="divide-y divide-[#F4D9E2] border-y border-[#F4D9E2]">
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#A96278] uppercase">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Cidade</span>
                </dt>
                <dd className="text-right text-sm font-medium text-[#3B1E28]">
                  {PROFESSIONAL_INFO.locationFull}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-xs font-medium tracking-[0.08em] text-[#A96278] uppercase">
                  Consultório
                </dt>
                <dd className="text-right text-sm font-medium text-[#3B1E28]">
                  {PROFESSIONAL_INFO.clinicName}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-xs font-medium tracking-[0.08em] text-[#A96278] uppercase">
                  Atendimento
                </dt>
                <dd className="text-right text-sm font-medium text-[#3B1E28]">
                  Primeira consulta gratuita com hora marcada
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-xs font-medium tracking-[0.08em] text-[#A96278] uppercase">
                  Registro
                </dt>
                <dd className="text-right text-sm font-medium text-[#3B1E28] tabular-nums">
                  {PROFESSIONAL_INFO.cro}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
