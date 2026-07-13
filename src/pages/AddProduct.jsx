import React from 'react'
import { useState } from "react";
import "../App.css";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";
import Header from "../components/Header";
import products from "../components/Products.json"


export default  function AddProduct(){
    const [products,setProducts] = useState([]);

     const onAddToProducts = (product) => {
        
    setProducts((prevCart) => {
      return [...prevCart, { ...product}];
    });
  };

  return (
    <div>
      <Header/>
   <div className='addform'>
    <label >name</label>
        <input type="text" />
         <label >card_category</label>
         <input type="text" />
          <label >quantite</label>
          <input type="text" />
           <label >price</label>
           <input type="text" />
        <button onClick={() => onAddToProducts(product)}>Add to Products</button>
   </div>
    </div>
  )
}
