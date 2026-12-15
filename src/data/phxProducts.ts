import { ProductCategory } from './products.ts';

/**
 * Catálogo Oficial PHX
 * Paleta de cores:
 * - Preto: #000000 (fundo predominante de toda a tabela)
 * - Vermelho: #E50914 (logo, bordas, divisórias e valores)
 * - Branco: #FFFFFF (nomes dos produtos e informações da tabela)
 * - Cinza: #BDBDBD (textos secundários de apoio)
 */
export const PHX_CATEGORIES: ProductCategory[] = [
  {
    id: 'phx-injetaveis',
    title: 'INJETÁVEIS',
    badge: 'INJETÁVEIS',
    items: [
      { id: 'phx-inj-enantato-testo', name: 'ENANTATO TESTO', concentration: '10ML / 200MG', price: 'R$ 150,00' },
      { id: 'phx-inj-proprionato-testo', name: 'PROPRIONATO TESTO', concentration: '10ML / 100MG', price: 'R$ 150,00' },
      { id: 'phx-inj-cipionato-testo', name: 'CIPIONATO TESTO', concentration: '10ML / 300MG', price: 'R$ 210,00' },
      { id: 'phx-inj-durateston', name: 'DURATESTON', concentration: '10ML / 250MG', price: 'R$ 150,00' },
      { id: 'phx-inj-boldenona', name: 'BOLDENONA', concentration: '10ML / 200MG', price: 'R$ 150,00' },
      { id: 'phx-inj-deca', name: 'DECA', concentration: '10ML / 200MG', price: 'R$ 150,00' },
      { id: 'phx-inj-npp', name: 'NPP', concentration: '10ML / 100MG', price: 'R$ 170,00' },
      { id: 'phx-inj-trembolona-enan', name: 'TREMBOLONA ENAN', concentration: '10ML / 100MG', price: 'R$ 250,00' },
      { id: 'phx-inj-trembolona-ace', name: 'TREMBOLONA ACE', concentration: '10ML / 100MG', price: 'R$ 210,00' },
      { id: 'phx-inj-masteron', name: 'MASTERON', concentration: '10ML / 100MG', price: 'R$ 210,00' },
      { id: 'phx-inj-primobolan', name: 'PRIMOBOLAN', concentration: '10ML / 100MG', price: 'R$ 330,00' },
      { id: 'phx-inj-stanozolol-oleoso', name: 'STANOZOLOL OLEOSO', concentration: '30ML / 50MG', price: 'R$ 200,00' },
    ],
  },
  {
    id: 'phx-orais',
    title: 'ENCAPSULADOS ORAIS',
    badge: 'ORAIS',
    items: [
      { id: 'phx-oral-dianabol', name: 'DIANABOL', concentration: '10MG / 100 CAPS', price: 'R$ 180,00' },
      { id: 'phx-oral-dutasterina', name: 'DUTASTERINA', concentration: '0,5MG / 100 CAPS', price: 'R$ 130,00' },
      { id: 'phx-oral-finasterida', name: 'FINASTERIDA', concentration: '1MG / 100 CAPS', price: 'R$ 140,00' },
      { id: 'phx-oral-hemogenin-50-60', name: 'HEMOGENIN', concentration: '50MG / 60 CAPS', price: 'R$ 250,00' },
      { id: 'phx-oral-hemogenin-50-30', name: 'HEMOGENIN', concentration: '50MG / 30 CAPS', price: 'R$ 160,00' },
      { id: 'phx-oral-hemogenin-5-60', name: 'HEMOGENIN', concentration: '5MG / 60 CAPS', price: 'R$ 180,00' },
      { id: 'phx-oral-oxandrolona-5', name: 'OXANDROLONA', concentration: '5MG / 100 CAPS', price: 'R$ 160,00' },
      { id: 'phx-oral-oxandrolona-10', name: 'OXANDROLONA', concentration: '10MG / 100 CAPS', price: 'R$ 185,00' },
      { id: 'phx-oral-oxandrolona-20', name: 'OXANDROLONA', concentration: '20MG / 100 CAPS', price: 'R$ 280,00' },
      { id: 'phx-oral-primobolan', name: 'PRIMOBOLAN', concentration: '10MG / 100 CAPS', price: 'R$ 490,00' },
      { id: 'phx-oral-proviron', name: 'PROVIRON', concentration: '25MG / 60 CAPS', price: 'R$ 180,00' },
    ],
  },
];
