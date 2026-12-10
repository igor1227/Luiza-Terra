import {PROFESSIONAL_INFO} from '../data/landingData';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={PROFESSIONAL_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Dra. Luiza Terra pelo WhatsApp"
      title="Agendar pelo WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-[#1EBE5B] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1EBE5B]"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.46 1.714 6.404L3.09 29.08l6.842-1.794a12.74 12.74 0 0 0 6.072 1.536h.006c7.056 0 12.798-5.744 12.798-12.822 0-3.418-1.33-6.632-3.748-9.05A12.715 12.715 0 0 0 16.004 3.2Zm7.466 18.212c-.314.886-1.832 1.694-2.55 1.802-.648.096-1.47.136-2.37-.15-.546-.174-1.248-.406-2.148-.794-3.78-1.632-6.248-5.442-6.436-5.694-.188-.252-1.538-2.046-1.538-3.904 0-1.856.972-2.768 1.316-3.146.344-.376.752-.47 1.002-.47.25 0 .502.002.722.012.232.012.542-.088.848.646.314.754 1.066 2.61 1.16 2.8.094.188.156.408.032.66-.126.252-.188.408-.376.628-.188.22-.396.492-.564.66-.188.188-.384.392-.166.768.22.376.976 1.61 2.094 2.606 1.438 1.284 2.65 1.682 3.026 1.87.376.188.596.156.816-.094.22-.252.94-1.098 1.192-1.474.25-.376.502-.314.846-.188.344.126 2.194 1.036 2.57 1.224.376.188.626.282.72.44.094.156.094.91-.22 1.796Z" />
      </svg>
    </a>
  );
}
