import React from "react";
import { useSelector } from "react-redux";
import { selectPcbuilderItems } from "@redux/reducers/pcBuilderReducer";
import PCproductCard from "./PCproductCard";

const PCproductCardList: React.FC<any> = () => {
  const { products } = useSelector(selectPcbuilderItems);
  return (
    <div>
      {products?.results?.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <h3>No products found</h3>
        </div>
      )}
      {products?.results?.map((item) => (
        <PCproductCard mb="1.25rem" key={item.id.toString()} {...item} />
      ))}
    </div>
  );
};

export default PCproductCardList;
