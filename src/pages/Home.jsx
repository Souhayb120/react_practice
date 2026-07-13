import React from 'react'
import { useState } from "react";
import "../App.css";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";
import Header from "../components/Header";


export default  function Home({onAddToCart , onRemoveFromCart ,cart}){
  return (
    <div>
      <Header/>
      <div className="app">
      <ProductList onAddToCart={onAddToCart} />
      <Cart cart={cart} onRemoveFromCart={onRemoveFromCart}/>
      </div>
    </div>
  )
}
