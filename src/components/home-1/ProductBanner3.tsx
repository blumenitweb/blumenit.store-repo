 import React from "react";
import Container from "../Container";
 import styled from "styled-components";
import FlexBox from "@component/FlexBox";
 const ProductBanner3: React.FC<any>= (data) => {

  return (
    <Container mb="40px" >
      {/* <a style={{cursor:"pointer"}}  target="_blank" href= {`${data?.data[0]?.bottom_banner_url}`}> */}
         <FlexBox className="banner3"
          style={{
            backgroundImage: `url(${data?.data && data?.data[0]?.bottom_banner})`,
            backgroundRepeat: "no-repeat",
            borderRadius: "10px",
             backgroundSize:"100% 100%",
            backgroundPosition:"center",

          }}

        > 
     
        <Banner3></Banner3>
 
        
        </FlexBox>     
         {/* </a> */}

    </Container>

    

  );
};


const Banner3 =styled.div`
padding:60px;
 

  @media screen and (max-width: 380px) {
    padding:30px;
 
    

}


`

export default ProductBanner3;
