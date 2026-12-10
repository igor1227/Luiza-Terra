import {ABOUT_PHOTO, PROFESSIONAL_INFO} from '../data/landingData';
import {ResilientImage} from './ResilientImage';
import {useReveal} from '../hooks/useReveal';

export function AboutSection() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      id="sobre"
      ref={ref}
      aria-labelledby="quem-sou-heading"
      className={`reveal-section scroll-mt-20 bg-[#FFF7FA] py-20 sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Photography Column */}
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#F4D9E2] bg-[#FCEEF3]">
              <ResilientImage
                src={ABOUT_PHOTO.src}
                alt={ABOUT_PHOTO.alt}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A96278] uppercase">
              Sobre mim
            </p>
            <h2
              id="quem-sou-heading"
              className="font-serif text-3xl leading-[1.14] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl lg:text-[2.75rem]"
            >
              Muito prazer, sou a Dra. Luiza Terra.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.75] text-[#5B3E48] sm:text-base">
              <p>
                Sou cirurgiã-dentista, fundadora da Clínica Luiza Terra, e atuo em Belo Horizonte
                com foco em Endodontia e Reabilitação Oral.
              </p>
              <p>
                Acredito que o cuidado odontológico começa pela escuta. Cada pessoa chega ao
                consultório com uma história, dúvidas e necessidades próprias — por isso, dedico
                tempo para compreender o que você sente e construir um atendimento verdadeiramente
                individualizado.
              </p>
              <p>
                Meu compromisso é conduzir cada etapa com atenção, transparência e cuidado, para que
                você se sinta acolhido e seguro desde o nosso primeiro contato.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#F4D9E2] pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium tracking-[0.08em] text-[#A96278] uppercase">
                  Registro
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#3B1E28] tabular-nums">
                  {PROFESSIONAL_INFO.cro}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-[0.08em] text-[#A96278] uppercase">
                  Atuação
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#3B1E28]">
                  {PROFESSIONAL_INFO.specialties}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-[0.08em] text-[#A96278] uppercase">
                  Cidade
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#3B1E28]">
                  {PROFESSIONAL_INFO.location}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
