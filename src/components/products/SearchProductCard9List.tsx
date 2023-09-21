import React from "react";
import ProductCard9 from "../product-cards/ProductCard9";

export interface ProductCard9ListProps {}

const SearchProductCard9List: React.FC<any> = (categoriesData) => {
 
  return (
    <div>
      {categoriesData?.categoriesData?.map((item, ind) => (
        <ProductCard9 mb="1.25rem" key={ind} {...item} />
      ))}
    </div>
  );
};

export default SearchProductCard9List;