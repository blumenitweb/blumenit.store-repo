import React from "react";
import { Card1 } from "../Card1";
import { Paragraph } from "../Typography";
import FlexBox from "../FlexBox";
import Typography from "../Typography";
import styled from "styled-components";

const CheckoutSummary: React.FC = () => {
  return (
    <div>
      <Head>
      <FlexBox   justifyContent="space-between"  alignItems="center" mb="0.5rem">
      <Paragraph>Review Your Order</Paragraph>
      <a href="/cart"  style={{color:"#2C5DAA"}}>BACK TO CART</a>

    </FlexBox>

      </Head>
    <Card1 mt={3} mb={3}>
    <FlexBox   alignItems="center" mb="0.5rem">
      <img src="/assets/images/checkout/processor.bmp" alt=""/>
      <Paragraph fontSize={13} color="#666666">Intel Core i9-9820X Skylake X Series Desktop Processor, 10-Core, 3.3 GHz (4.1 GHz Turbo), LGA 2066, 165W, Unlocked, Cooling device not included</Paragraph>

    </FlexBox>
    <div  style={{marginLeft:"85px"}}>
      <Paragraph mt={4} color="#E9590F" fontSize={18}>AED: 2,040.50 </Paragraph>
      <FlexBox   alignItems="center" justifyContent="space-between" mb="0.5rem">
       <Paragraph fontSize={14} color="#666666"> Model: BX80673I99820X</Paragraph>
       <Paragraph fontSize={14} color="#666666"> SKU: 25138</Paragraph>
    </FlexBox>
    <Paragraph fontSize={14} color="#666666"> Qty: 01</Paragraph>
    <Paragraph mt={3} fontSize={12} color="#666666">Expected Delivery on October 05, 2022<br/> When you order now</Paragraph>

    </div>
    </Card1>
    <Paragraph mb="1rem" style={{borderTop:"1px solid #D5D4D4"}}></Paragraph>
 
      <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
      <Typography color="text.hint">Sub Totla</Typography>
        <Typography color="text.hint">AED 1220.00</Typography>
      </FlexBox>
    <Paragraph  mb="1rem"mt="1rem" style={{borderTop:"1px solid #D5D4D4"}}></Paragraph>

      <FlexBox  justifyContent="space-between" alignItems="center" >
        <Typography color="text.hint">Delivery Charge</Typography>
        <Typography color="text.hint">Free</Typography>

      </FlexBox>
      <Paragraph mb="1rem"mt="1rem" style={{borderTop:"1px solid #D5D4D4"}}></Paragraph>

      <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
      <Typography fontSize="18px" fontWeight="600" >Total</Typography>
      <Typography fontSize="18px" fontWeight="600" lineHeight="1">
           AED 1220.00
      </Typography>
       </FlexBox>
    </div>
  );
};
export const Head = styled.div`
border-left: 10px solid #2C5DAA;
padding:18px;
background-color: #EAECEE;

`
export default CheckoutSummary;
