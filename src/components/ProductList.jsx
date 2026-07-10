import { useState } from "react";
import CardItem from "./CardItem";
import products from "./Products.json"


const ProductList = () =>{
    const [produits , setProduit] = useState([]);
   function handleAdd(produit){
 setProduit(prev => [...prev, produit]);
   }
   
return (
    <>
    <div className="container">
 <div className="product_container">
{products.map((p) =>{
    return(
        <CardItem 
        key={p.id}
         product = {p} 
         addProduct = {handleAdd}
           />
    )
})}
    </div>
    </div>
    </>
)
}
export default ProductList;