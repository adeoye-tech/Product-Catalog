import type { Product } from "../types/Product";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  currency: string;
}

function ProductCard({
  product,
  onAddToCart,
  currency
}: ProductCardProps) {
  return (
    <div className="product-card">

      <h3>{product.name}</h3>

      <p>Price: ₦{currency}
        {product.price }
      </p>

      <p>Category: {product.category}</p>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;