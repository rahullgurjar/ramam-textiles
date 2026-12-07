import React from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';

interface ProductSelectProps {
  value: string;
  onChange: (product: string) => void;
  required?: boolean;
  label?: string;
  className?: string;
  selectClassName?: string;
}

const WHOLESALE_LINES = [
  'Pure Cotton Fabrics by the Meter (Mulmul & Cambric)',
  'Custom Private-Label Manufacturing (OEM / Tech Pack)',
  'Complete Fabric & Hand Block Print Swatch Deck (25+ Prints)'
];

export const ProductSelect: React.FC<ProductSelectProps> = ({
  value,
  onChange,
  required = true,
  label = 'Product / Collection of Interest *',
  className = '',
  selectClassName = ''
}) => {
  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label className="block text-[11px] font-royal-title uppercase tracking-wider text-[#241A16] font-bold">
          {label}
        </label>
      )}
      <select
        required={required}
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full px-3.5 py-2.5 bg-white border border-[#D4AF37]/35 rounded-xl text-xs text-[#241A16] focus:outline-none focus:border-[#9B332C] focus:ring-1 focus:ring-[#9B332C] transition-all cursor-pointer font-royal-body shadow-sm ${selectClassName}`}
      >
        <option value="" disabled>Select product or collection...</option>
        <optgroup label="Wholesale Categories & Custom Lines">
          {CATEGORIES.map(cat => (
            <option key={`cat-${cat.id}`} value={cat.name}>
              {cat.name}
            </option>
          ))}
          {WHOLESALE_LINES.map(line => (
            <option key={line} value={line}>
              {line}
            </option>
          ))}
        </optgroup>
        <optgroup label="Individual Catalog Products">
          {PRODUCTS.map(prod => (
            <option key={prod.id} value={`${prod.name} (${prod.sku})`}>
              {prod.name} ({prod.sku})
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );
};
