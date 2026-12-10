import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {NAV_TOPICS, PROFESSIONAL_INFO} from '../data/landingData';

export function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#F4D9E2] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:gap-8 lg:px-10">
        {/* Zone 1: Clean Brand Wordmark */}
        <a
          href="#topo"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 whitespace-nowrap font-serif text-xl font-semibold tracking-tight text-[#3B1E28] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96278] sm:text-2xl"
        >
          {PROFESSIONAL_INFO.name}
        </a>

        {/* Zone 2: Minimalist Topic Links */}
        <nav aria-label="Tópicos da página" className="hidden items-center gap-7 lg:flex">
          {NAV_TOPICS.map((topic) => (
            <a
              key={topic.href}
              href={topic.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.02em] text-[#684C56] underline-offset-4 transition-colors duration-150 hover:text-[#A96278] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96278]"
            >
              {topic.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={PROFESSIONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap shrink-0 rounded-lg border border-[#ECC0CF] bg-[#F5C6D6] px-4 py-2 text-xs font-medium tracking-[0.02em] text-[#3B1E28] transition-colors duration-150 hover:bg-[#EEB4C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A96278] sm:inline-flex"
          >
            Agendar consulta
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-topic-menu"
            aria-label={menuOpen ? 'Fechar tópicos' : 'Abrir tópicos'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4D9E2] text-[#A96278] transition-colors hover:bg-[#FFF7FA] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Topic List */}
      {menuOpen ? (
        <nav
          id="mobile-topic-menu"
          aria-label="Tópicos da página no celular"
          className="border-t border-[#F4D9E2] bg-white px-5 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {NAV_TOPICS.map((topic) => (
              <li key={topic.href}>
                <a
                  href={topic.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[40px] items-center text-sm font-medium text-[#3B1E28] transition-colors hover:text-[#A96278]"
                >
                  {topic.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
