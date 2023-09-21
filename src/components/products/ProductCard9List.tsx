import React from "react";
import { useSelector } from "react-redux";
import { selectFilteredProducts } from "@redux/reducers/filteredProducts";
import ProductCard9 from "../product-cards/ProductCard9";

export interface ProductCard9ListProps {}

const ProductCard9List: React.FC<any> = () => {
  const { filteredProducts } = useSelector(selectFilteredProducts);

  return (
    <div>
      {filteredProducts?.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <h3>No products found</h3>
        </div>
      )}
      {filteredProducts?.map((item, ind) => (
        <ProductCard9 mb="1.25rem" key={ind} {...item} />
      ))}
    </div>
  );
};

export default ProductCard9List;
