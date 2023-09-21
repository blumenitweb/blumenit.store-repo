import React from "react";
import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import PcBuilderList from "@component/pc-builder/PcBuilderList";
   const pcBuilderList = () => {
 
  return (
     <div>
        <PcBuilderList/>
     </div>
  );
};

 
pcBuilderList.layout = CheckoutNavLayout;
export default pcBuilderList;
