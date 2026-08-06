import type { Product } from "../types/Product"; 
import ProductCard from "./ProductCard";

interface CatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  currency: string;
}

function Catalog({
   products,
    onAddToCart,
    currency,
   }:CatalogProps) {
  return (
    <div className="product-grid">
      
      {products.map((product) => (
        <ProductCard
        key={product.id}
        product={product}
        onAddToCart={onAddToCart}
        currency={currency}
        />
    ))}
        </div>
  );
}
export default Catalog;