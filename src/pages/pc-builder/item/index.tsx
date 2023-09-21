import React from "react";
import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import PcBuilderItem from "@component/pc-builder/PcBuilderItem";
  const pcBuilderItem = () => {
 
  return (
     <div>
        <PcBuilderItem/>
     </div>
  );
};

 
pcBuilderItem.layout = CheckoutNavLayout;
export default pcBuilderItem;
