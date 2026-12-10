import {
  Compass,
  HeartHandshake,
  ShieldCheck,
  Smile,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {TRUST_PILLARS, type TrustPillar} from '../data/landingData';
import {useReveal} from '../hooks/useReveal';

function PillarIcon({iconKey}: {iconKey: TrustPillar['iconKey']}) {
  const props = {
    className: 'h-4 w-4 text-[#A96278]',
    strokeWidth: 1.6,
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'user':
      return <UserCheck {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'smile':
      return <Smile {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
  }
}

export function TrustPillarsSection() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      id="diferenciais"
      ref={ref}
      aria-labelledby="confianca-heading"
      className={`reveal-section scroll-mt-20 bg-[#FFF7FA] py-20 sm:py-24 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A96278] uppercase">
            Cuidado e dedicação
          </p>
          <h2
            id="confianca-heading"
            className="font-serif text-3xl leading-[1.15] font-medium tracking-[-0.01em] text-[#3B1E28] text-balance sm:text-4xl lg:text-[2.75rem]"
          >
            Por que confiar no meu trabalho?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_PILLARS.map((pillar) => (
            <article key={pillar.number} className="border-t border-[#F4D9E2] pt-6">
              <div className="mb-4 flex items-center justify-between">
                <PillarIcon iconKey={pillar.iconKey} />
                <span className="text-xs font-medium tracking-[0.12em] text-[#A96278] tabular-nums">
                  {pillar.number}
                </span>
              </div>
              <h3 className="font-serif text-2xl leading-snug font-medium text-[#3B1E28]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#684C56]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
