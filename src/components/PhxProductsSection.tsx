import React, { useState, useMemo } from 'react';
import { PHX_CATEGORIES } from '../data/phxProducts.ts';
import { ProductItem } from '../data/products.ts';
import { QuoteItem } from '../types/quote.ts';
import { Search, Check, Info } from 'lucide-react';

interface PhxProductsSectionProps {
  quoteItems: QuoteItem[];
  onToggleProduct: (product: ProductItem) => void;
  onOpenQuote?: () => void;
}

export const PhxProductsSection: React.FC<PhxProductsSectionProps> = ({
  quoteItems,
  onToggleProduct,
  onOpenQuote,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const selectedMap = useMemo(() => {
    const map = new Map<string, QuoteItem>();
    quoteItems.forEach((qi) => map.set(qi.product.id, qi));
    return map;
  }, [quoteItems]);

  const filteredCategories = useMemo(() => {
    return PHX_CATEGORIES.map((cat) => {
      if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
        return { ...cat, items: [] };
      }

      if (!searchQuery.trim()) {
        return cat;
      }

      const q = searchQuery.toLowerCase().trim();
      const matchedItems = cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.concentration.toLowerCase().includes(q) ||
          item.price.toLowerCase().includes(q)
      );

      return { ...cat, items: matchedItems };
    }).filter((cat) => cat.items.length > 0);
  }, [searchQuery, selectedCategory]);

  return (
    <section
      id="produtos"
      className="relative py-16 sm:py-24 bg-[#000000] border-b border-[#E50914]/40"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#000000] border border-[#E50914]/60 rounded text-xs font-mono uppercase tracking-widest text-[#E50914] mb-3">
            <span>CATÁLOGO OFICIAL PHX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black uppercase tracking-tight text-[#FFFFFF]">
            Tabela <span className="text-[#E50914]">PHX</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#BDBDBD] font-medium">
            Clique diretamente sobre qualquer produto para adicioná-lo ou removê-lo da sua lista de orçamento.
          </p>
        </div>

        {/* Tip / Interactive Banner */}
        <div className="mb-6 max-w-2xl mx-auto p-3 bg-[#000000] border border-[#E50914]/50 rounded-xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 text-xs text-[#BDBDBD]">
          <div className="flex items-center gap-2.5">
            <Info className="w-4 h-4 text-[#E50914] shrink-0" />
            <span>
              <strong className="text-[#FFFFFF]">Dica:</strong> Toque no produto para selecionar. Clique novamente para desmarcar.
            </span>
          </div>
          {quoteItems.length > 0 && onOpenQuote && (
            <button
              type="button"
              onClick={onOpenQuote}
              className="px-2.5 py-1 bg-[#E50914] hover:bg-[#E50914]/90 text-[#FFFFFF] font-bold rounded text-[11px] uppercase tracking-wider shrink-0 transition-colors"
            >
              Ver {quoteItems.length} {quoteItems.length === 1 ? 'item' : 'itens'}
            </button>
          )}
        </div>

        {/* Search & Category Quick Filter Bar */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#000000] p-3 sm:p-4 rounded-xl border border-[#E50914]/50">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BDBDBD]" />
            <input
              type="text"
              placeholder="Buscar por produto ou apresentação..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#000000] border border-[#E50914]/40 focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] rounded-lg text-xs sm:text-sm text-[#FFFFFF] placeholder:text-[#BDBDBD]/70 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#BDBDBD] hover:text-[#FFFFFF]"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#E50914] text-[#FFFFFF] shadow-sm'
                  : 'bg-[#000000] text-[#BDBDBD] hover:text-[#FFFFFF] border border-[#E50914]/30 hover:border-[#E50914]'
              }`}
            >
              Todos
            </button>
            {PHX_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#E50914] text-[#FFFFFF] shadow-sm'
                    : 'bg-[#000000] text-[#BDBDBD] hover:text-[#FFFFFF] border border-[#E50914]/30 hover:border-[#E50914]'
                }`}
              >
                {cat.badge}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <div className="py-12 text-center bg-[#000000] rounded-xl border border-[#E50914]/40">
            <p className="text-[#BDBDBD] text-sm">Nenhum produto encontrado para a busca "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-xs text-[#E50914] hover:underline uppercase tracking-wider font-semibold"
            >
              Exibir catálogo completo
            </button>
          </div>
        )}

        {/* Product Tables Grid */}
        <div
          className={`grid grid-cols-1 ${
            filteredCategories.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'
          } gap-8 items-start`}
        >
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="overflow-hidden rounded-xl bg-[#000000] border border-[#E50914] shadow-[0_4px_25px_rgba(229,9,20,0.15)]"
            >
              {/* Category Header */}
              <div className="bg-[#000000] px-3.5 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between gap-2 border-b-2 border-[#E50914]">
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                  <div className="w-2.5 h-2.5 bg-[#E50914] rounded-full shadow-[0_0_8px_#E50914] shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg font-heading font-black tracking-wider uppercase text-[#FFFFFF] truncate">
                      PHX · {category.title}
                    </h3>
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-mono font-bold text-[#E50914] bg-[#000000] px-2 sm:px-2.5 py-0.5 rounded border border-[#E50914]/60 shrink-0 whitespace-nowrap">
                  {category.items.length} ITENS
                </span>
              </div>

              {/* Responsive Table Container */}
              <div className="w-full overflow-x-auto bg-[#000000]">
                <table className="w-full text-left border-collapse bg-[#000000]">
                  <thead>
                    <tr className="bg-[#000000] text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase border-b border-[#E50914]/70">
                      <th scope="col" className="py-2.5 sm:py-3 px-2.5 sm:px-5 text-left font-bold text-[#FFFFFF]">
                        PRODUTO
                      </th>
                      <th scope="col" className="py-2.5 sm:py-3 px-1.5 sm:px-3 text-center font-bold text-[#FFFFFF]">
                        APRESENTAÇÃO
                      </th>
                      <th scope="col" className="py-2.5 sm:py-3 px-2.5 sm:px-5 text-right font-bold text-[#E50914]">
                        PREÇO
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.items.map((item) => {
                      const selectedItem = selectedMap.get(item.id);
                      const isSelected = Boolean(selectedItem);

                      return (
                        <tr
                          key={item.id}
                          onClick={() => onToggleProduct(item)}
                          className={`cursor-pointer border-b border-[#E50914]/35 transition-colors select-none ${
                            isSelected
                              ? 'bg-[#E50914]/15 hover:bg-[#E50914]/25'
                              : 'bg-[#000000] hover:bg-[#E50914]/10'
                          }`}
                          title={isSelected ? 'Clique para desmarcar do orçamento' : 'Clique para adicionar ao orçamento'}
                        >
                          {/* Produto */}
                          <td className="py-2.5 sm:py-3.5 px-2.5 sm:px-5 text-left text-[11px] sm:text-sm font-semibold tracking-wide">
                            <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                              <div
                                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                                  isSelected
                                    ? 'bg-[#E50914] border border-[#E50914] text-[#FFFFFF]'
                                    : 'border border-[#E50914]/60 bg-[#000000] text-transparent'
                                }`}
                              >
                                <Check className={`w-3 h-3 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                              </div>

                              <span className="text-[#FFFFFF] font-semibold min-w-0 leading-snug">
                                {item.name}
                              </span>

                              {isSelected && selectedItem && (
                                <span className="ml-0.5 sm:ml-1 text-[10px] font-mono font-bold text-[#FFFFFF] bg-[#E50914] border border-[#E50914] px-1.5 py-0.2 rounded shrink-0">
                                  {selectedItem.quantity > 1 ? `x${selectedItem.quantity}` : 'Sel'}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Apresentação */}
                          <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-3 text-center text-[11px] sm:text-sm font-mono text-[#FFFFFF] tabular-nums leading-snug">
                            {item.concentration}
                          </td>

                          {/* Preço */}
                          <td className="py-2.5 sm:py-3.5 px-2.5 sm:px-5 text-right text-[11px] sm:text-sm font-mono font-bold text-[#E50914] whitespace-nowrap tabular-nums">
                            {item.price}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
