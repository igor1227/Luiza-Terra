import {MessageCircle} from 'lucide-react';
import {PROFESSIONAL_INFO} from '../data/landingData';

interface WhatsAppCtaProps {
  label: string;
  microcopy?: string;
  variant?: 'primary' | 'light';
  fullWidthMobile?: boolean;
  className?: string;
}

export function WhatsAppCta({
  label,
  microcopy,
  variant = 'primary',
  fullWidthMobile = true,
  className = '',
}: WhatsAppCtaProps) {
  const buttonClasses =
    variant === 'light'
      ? 'bg-white text-[#3B1E28] border border-[#ECC6D3] hover:bg-[#FFF7FA] hover:border-[#E4B3C3]'
      : 'bg-[#F5C6D6] text-[#3B1E28] border border-[#ECC0CF] hover:bg-[#EEB4C8] hover:border-[#E4A5BA]';

  const microcopyColor = 'text-[#684C56]';

  return (
    <div className={`flex flex-col items-start gap-2.5 ${className}`}>
      <a
        href={PROFESSIONAL_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-lg px-7 py-3.5 text-center text-[15px] font-medium tracking-[0.01em] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96278] ${
          fullWidthMobile ? 'w-full sm:w-auto' : 'w-auto'
        } ${buttonClasses}`}
      >
        <MessageCircle
          className="h-[18px] w-[18px] shrink-0 text-[#8C4B60] transition-transform duration-200 group-hover:scale-105"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>{label}</span>
      </a>
      {microcopy ? (
        <p className={`text-[13px] tracking-[0.01em] ${microcopyColor}`}>{microcopy}</p>
      ) : null}
    </div>
  );
}
