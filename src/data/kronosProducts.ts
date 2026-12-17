import { ProductCategory } from './products.ts';

/**
 * Catálogo Oficial Kronos Pharma
 * Cores da marca:
 * - Preto profundo: #040814
 * - Azul-marinho: #071129 / #0B1A3D
 * - Azul elétrico: #2563EB
 * - Azul neon: #00B4FF / #38BDF8
 * - Branco metálico: #FFFFFF / #E2E8F0
 */
export const KRONOS_CATEGORIES: ProductCategory[] = [
  {
    id: 'injetaveis-2x5ml',
    title: 'INJETÁVEIS 2x5ML',
    badge: '2x5ML',
    items: [
      { id: 'kronos-2x5ml-boldenona', name: 'BOLDENONA', concentration: '2x5 ml – 300 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-cipionato', name: 'CIPIONATO', concentration: '2x5 ml – 200 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-deca', name: 'DECA', concentration: '2x5 ml – 250 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-durateston', name: 'DURATESTON', concentration: '2x5 ml – 250 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-enantato', name: 'ENANTATO', concentration: '2x5 ml – 250 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-masteron', name: 'MASTERON', concentration: '2x5 ml – 100 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-masteron-slow', name: 'MASTERON SLOW', concentration: '2x5 ml – 200 mg', price: 'R$ 180,00' },
      { id: 'kronos-2x5ml-npp', name: 'NPP', concentration: '2x5 ml – 100 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-primobolan', name: 'PRIMOBOLAN', concentration: '2x5 ml – 100 mg', price: 'R$ 300,00' },
      { id: 'kronos-2x5ml-propionato', name: 'PROPIONATO', concentration: '2x5 ml – 100 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-trembo-ace', name: 'TREMBO ACE', concentration: '2x5 ml – 100 mg', price: 'R$ 150,00' },
      { id: 'kronos-2x5ml-trembo-enantato', name: 'TREMBO ENANTATO', concentration: '2x5 ml – 200 mg', price: 'R$ 180,00' },
      { id: 'kronos-2x5ml-trembo-slow', name: 'TREMBO SLOW', concentration: '2x5 ml – 200 mg', price: 'R$ 180,00' },
    ],
  },
  {
    id: 'linha-50ml',
    title: 'LINHA 50ML',
    badge: '50ML',
    items: [
      { id: 'kronos-50ml-dianabol', name: 'DIANABOL', concentration: '50 ml – 100 mg', price: 'R$ 200,00' },
      { id: 'kronos-50ml-hemogenin', name: 'HEMOGENIN', concentration: '50 ml – 100 mg', price: 'R$ 200,00' },
      { id: 'kronos-50ml-stano', name: 'STANO', concentration: '50 ml – 50 mg', price: 'R$ 200,00' },
    ],
  },
  {
    id: 'encapsulados-orais',
    title: 'LINHA ENCAPSULADOS ORAIS',
    badge: 'ORAIS',
    items: [
      { id: 'kronos-orais-burn-max', name: 'BURN MAX EXTRA FORTE', concentration: '40 cápsulas', price: 'R$ 180,00' },
      { id: 'kronos-orais-dianabol-10', name: 'DIANABOL 10 MG', concentration: '100 cápsulas', price: 'R$ 140,00' },
      { id: 'kronos-orais-dianabol-20', name: 'DIANABOL 20 MG', concentration: '100 cápsulas', price: 'R$ 180,00' },
      { id: 'kronos-orais-hemogenin-25', name: 'HEMOGENIN 25 MG', concentration: '100 cápsulas', price: 'R$ 180,00' },
      { id: 'kronos-orais-oxandrolona-10', name: 'OXANDROLONA 10 MG', concentration: '100 cápsulas', price: 'R$ 150,00' },
      { id: 'kronos-orais-oxandrolona-20', name: 'OXANDROLONA 20 MG', concentration: '100 cápsulas', price: 'R$ 200,00' },
      { id: 'kronos-orais-proviron-25', name: 'PROVIRON 25 MG', concentration: '40 cápsulas', price: 'R$ 200,00' },
      { id: 'kronos-orais-stano-10', name: 'STANO 10 MG', concentration: '100 cápsulas', price: 'R$ 140,00' },
      { id: 'kronos-orais-turinabol-10', name: 'TURINABOL 10 MG', concentration: '100 cápsulas', price: 'R$ 150,00' },
    ],
  },
];
