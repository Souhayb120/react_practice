import { useState } from "react";
import CardItem from "./CardItem";
import products from "./Products.json";

const ProductList = ({ onAddToCart }) => {
   const [category, setCategory] = useState("ALL");


  const filterByCategory = () => {
    const filterC = category === "ALL"
    if(!filterC) {
        return products.filter((i) => i.category === category)
    }

    return products
  }

  console.log(filterByCategory)

  return (
    <>
      <div className="container">
        <div className="product_container">
          {filterByCategory().map((p) =>
            (
              <CardItem key={p.id} product={p} onAddToCart={onAddToCart} />
            )
            )
           }
        </div>
      </div>
    </>
  );
};
export default ProductList;
