import React from 'react';
import { Layers, Truck, MessageSquare, ChevronDown } from 'lucide-react';
import { WHATSAPP_NUMBER, getWhatsAppUrl } from '../config/whatsapp.ts';

interface PhxHeroProps {
  onOpenWhatsAppConfig?: () => void;
}

export const PhxHero: React.FC<PhxHeroProps> = ({ onOpenWhatsAppConfig }) => {
  const currentNumber = WHATSAPP_NUMBER || (typeof window !== 'undefined' ? localStorage.getItem('genoma_whatsapp_number') || '' : '');
  const isWhatsAppConfigured = Boolean(currentNumber.trim().replace(/\D/g, ''));
  const whatsAppUrl = isWhatsAppConfigured
    ? getWhatsAppUrl(currentNumber, 'Olá! Acessei a página da PHX e gostaria de obter informações.')
    : null;

  return (
    <section className="relative overflow-hidden bg-[#000000] border-b border-[#E50914]/40 py-16 sm:py-24 lg:py-28">
      {/* Subtle crimson radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 0%, rgba(229, 9, 20, 0.16) 0%, rgba(0, 0, 0, 0) 68%)',
        }}
      />

      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#E50914]/70 to-transparent" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Kicker */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#000000] border border-[#E50914]/60 rounded text-xs font-mono uppercase tracking-widest text-[#E50914] mb-4">
          <span>Linha Oficial PHX</span>
        </div>

        {/* Main Brand Title */}
        <h1 className="text-3xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight uppercase mb-3">
          <span className="text-[#E50914] drop-shadow-[0_0_24px_rgba(229,9,20,0.45)]">PHX</span>{' '}
          <span className="text-[#FFFFFF]">LABS</span>
        </h1>

        {/* Subtitle */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:gap-3 text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.14em] sm:tracking-[0.25em] text-[#BDBDBD] mb-8 sm:mb-10 max-w-2xl">
          <span>QUALIDADE</span>
          <span className="text-[#E50914] font-black">|</span>
          <span>SEGURANÇA</span>
          <span className="text-[#E50914] font-black">|</span>
          <span>RESULTADOS</span>
        </div>

        {/* Quick Access Navigation Buttons */}
        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-10">
          <a
            href="#produtos"
            className="group flex items-center justify-center gap-2.5 px-4 py-3 bg-[#000000] hover:bg-[#E50914]/10 text-[#FFFFFF] rounded-lg border border-[#E50914]/50 hover:border-[#E50914] shadow-lg transition-all duration-150"
          >
            <Layers className="w-4 h-4 text-[#E50914] group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-wider">Produtos</span>
          </a>

          <a
            href="#fretes"
            className="group flex items-center justify-center gap-2.5 px-4 py-3 bg-[#000000] hover:bg-[#E50914]/10 text-[#FFFFFF] rounded-lg border border-[#E50914]/50 hover:border-[#E50914] shadow-lg transition-all duration-150"
          >
            <Truck className="w-4 h-4 text-[#E50914] group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-wider">Fretes</span>
          </a>

          {isWhatsAppConfigured && whatsAppUrl ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2.5 px-4 py-3 bg-[#E50914] hover:bg-[#E50914]/90 text-[#FFFFFF] font-black rounded-lg border border-[#E50914] shadow-[0_0_18px_rgba(229,9,20,0.35)] transition-all duration-150"
            >
              <MessageSquare className="w-4 h-4 text-[#FFFFFF] group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-wider">WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenWhatsAppConfig}
              className="group flex items-center justify-center gap-2.5 px-4 py-3 bg-[#E50914] hover:bg-[#E50914]/90 text-[#FFFFFF] font-black rounded-lg border border-[#E50914] shadow-[0_0_18px_rgba(229,9,20,0.35)] transition-all duration-150"
              title="Configurar número do WhatsApp"
            >
              <MessageSquare className="w-4 h-4 text-[#FFFFFF] group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-wider">WhatsApp</span>
            </button>
          )}
        </div>

        {/* Scroll indicator */}
        <a
          href="#produtos"
          className="inline-flex items-center gap-1.5 text-xs text-[#BDBDBD] hover:text-[#FFFFFF] transition-colors uppercase tracking-widest font-mono"
        >
          <span>Consultar Catálogo PHX</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#E50914] animate-bounce" />
        </a>
      </div>
    </section>
  );
};
