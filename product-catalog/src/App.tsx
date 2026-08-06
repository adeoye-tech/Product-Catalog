import {useState} from "react";
import type { Product } from "./types/Product";
import Catalog from "./components/Catalog";
import "./App.css";

function App() {
  const [cart, setCart] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const currency = "#";
function handleAddToCart(product: Product) {
  console.log("Added to cart:", product);

  setCart([...cart, product]);
}
function handleFilter(category: string) {
  setSelectedCategory(category);
 }
  return(
    <div className="app">
      <h1 className="title">Product Catalog</h1>
      <p className="cart">
       Items in Cart: <strong>{cart.length}</strong>
    </p>

      <Catalog products={products}
      onAddToCart={handleAddToCart}
       />
       
       
    </div>

  );
}
 
const products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    price: 450000,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Phone",
    price: 250000,
    category: "Electronics",
  },
  {
    id: 3,
    name: "Sneakers",
    price: 55000,
    category: "Fashion",
  },
  {
    id: 4,
    name: "Backpack",
    price: 30000,
    category: "Fashion",
  },
  {
    id: 5,
    name: "Headphones",
    price: 40000,
        category: "Electronics",
  },
];

export default App;