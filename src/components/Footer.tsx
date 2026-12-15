import React from 'react';
import { Logo } from './Logo.tsx';
import { ImperioLogo } from './ImperioLogo.tsx';
import { KronosLogo } from './KronosLogo.tsx';
import { PhxLogo } from './PhxLogo.tsx';
import { BrandType } from '../types/brand.ts';

interface FooterProps {
  onOpenWhatsAppConfig?: () => void;
  brand?: BrandType;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsAppConfig, brand = 'genoma' }) => {
  const isImperio = brand === 'imperio';
  const isKronos = brand === 'kronos';
  const isPhx = brand === 'phx';

  return (
    <footer
      className={`w-full border-t py-10 transition-colors ${
        isImperio
          ? 'bg-[#0B0906] border-[#292319]'
          : isKronos
          ? 'bg-[#040814] border-[#0E244D]'
          : isPhx
          ? 'bg-[#000000] border-[#E50914]/40'
          : 'bg-black border-neutral-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            {isImperio ? (
              <ImperioLogo size="sm" />
            ) : isKronos ? (
              <KronosLogo size="sm" />
            ) : isPhx ? (
              <PhxLogo size="sm" />
            ) : (
              <Logo size="sm" />
            )}
            <p className={`text-xs font-mono tracking-wider text-center md:text-left ${isPhx ? 'text-[#BDBDBD]' : 'text-neutral-500'}`}>
              {isKronos ? 'RESULTADOS CONSISTENTES' : 'QUALIDADE | SEGURANÇA | RESULTADOS'}
            </p>
          </div>

          {/* Quick anchor links */}
          <div className={`flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs uppercase font-bold tracking-wider ${isPhx ? 'text-[#BDBDBD]' : 'text-neutral-400'}`}>
            <a
              href="#produtos"
              className={`transition-colors ${
                isImperio
                  ? 'hover:text-[#F2B91E]'
                  : isKronos
                  ? 'hover:text-[#38BDF8]'
                  : isPhx
                  ? 'hover:text-[#E50914]'
                  : 'hover:text-red-500'
              }`}
            >
              Produtos
            </a>
            <a
              href="#orcamento"
              className={`transition-colors ${
                isImperio
                  ? 'hover:text-[#F2B91E]'
                  : isKronos
                  ? 'hover:text-[#38BDF8]'
                  : isPhx
                  ? 'hover:text-[#E50914]'
                  : 'hover:text-red-500'
              }`}
            >
              Orçamento
            </a>
            <a
              href="#fretes"
              className={`transition-colors ${
                isImperio
                  ? 'hover:text-[#F2B91E]'
                  : isKronos
                  ? 'hover:text-[#38BDF8]'
                  : isPhx
                  ? 'hover:text-[#E50914]'
                  : 'hover:text-red-500'
              }`}
            >
              Fretes
            </a>
          </div>

          {/* Copyright notice */}
          <div className={`text-center md:text-right text-xs font-mono ${isPhx ? 'text-[#BDBDBD]' : 'text-neutral-600'}`}>
            <span>
              &copy; {new Date().getFullYear()}{' '}
              {isImperio ? 'IMPÉRIO PHARMA' : isKronos ? 'KRONOS PHARMA' : isPhx ? 'PHX' : 'GENOMA LABS'}. Todos os direitos reservados.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
