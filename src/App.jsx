import { useState } from "react";
import "./App.css";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Header from "./components/Header";

function App() {
  const [cart, setCart] = useState([]);


  const onAddToCart = (product) => {
    setCart((prevCart) => {
      const itemExists = prevCart.find((item) => item.id === product.id);
      if (itemExists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

   const onRemoveFromCart = (id) => {
    setCart((prevCart) => {
      const itemDeleted = prevCart.filter((item) => item.id !== id);
      return itemDeleted;
    });
  };

  console.log(cart)
  return (
    <>
      <Header/>
      <div className="app">
      <ProductList onAddToCart={onAddToCart} />
      <Cart cart={cart} onRemoveFromCart={onRemoveFromCart}/>
      </div>
    </>
  );
}

export default App;
