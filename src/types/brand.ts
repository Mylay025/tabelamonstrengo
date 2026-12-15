export type BrandType = 'genoma' | 'imperio' | 'kronos' | 'phx';

export interface BrandConfig {
  id: BrandType;
  name: string;
  fullName: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  headerBorderColor: string;
}

export const BRANDS: Record<BrandType, BrandConfig> = {
  genoma: {
    id: 'genoma',
    name: 'GENOMA',
    fullName: 'GENOMA LABS',
    tagline: 'QUALIDADE | SEGURANÇA | RESULTADOS',
    primaryColor: '#DC2626',
    accentColor: '#EF4444',
    headerBorderColor: 'rgba(220, 38, 38, 0.4)',
  },
  imperio: {
    id: 'imperio',
    name: 'IMPÉRIO',
    fullName: 'IMPÉRIO PHARMA',
    tagline: 'QUALIDADE | SEGURANÇA | RESULTADOS',
    primaryColor: '#F2B91E',
    accentColor: '#C99720',
    headerBorderColor: 'rgba(201, 151, 32, 0.4)',
  },
  kronos: {
    id: 'kronos',
    name: 'KRONOS',
    fullName: 'KRONOS PHARMA',
    tagline: 'RESULTADOS CONSISTENTES',
    primaryColor: '#00B4FF',
    accentColor: '#2563EB',
    headerBorderColor: 'rgba(0, 180, 255, 0.45)',
  },
  phx: {
    id: 'phx',
    name: 'PHX',
    fullName: 'PHX',
    tagline: 'QUALIDADE | SEGURANÇA | RESULTADOS',
    primaryColor: '#E50914',
    accentColor: '#E50914',
    headerBorderColor: 'rgba(229, 9, 20, 0.5)',
  },
};
