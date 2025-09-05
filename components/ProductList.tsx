
import React from 'react';

interface ProductListProps {
  products: string[];
}

export const ProductList: React.FC<ProductListProps> = ({ products }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {products.map((product) => (
        <span
          key={product}
          className="bg-slate-700 text-slate-200 text-sm font-medium px-3 py-1 rounded-full"
        >
          {product}
        </span>
      ))}
    </div>
  );
};
