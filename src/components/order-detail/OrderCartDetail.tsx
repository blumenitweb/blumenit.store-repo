import React from "react";
import { Paragraph } from "../Typography";
import FlexBox from "../FlexBox";
import Typography from "../Typography";
import styled from "styled-components";
const OrderCartDetail: React.FC<any> = (checkoutDetails1) => {
  const checkoutDetails = checkoutDetails1?.checkoutDetails1;
  return (
    <div>
      {/* <Paragraph fontSize={16} fontWeight={800}>Shipment Address:</Paragraph>
        <Paragraph mt={3} fontSize={12}>Mr. Zakir Hossain</Paragraph>
        <Paragraph fontSize={12}>Al Baraha Street 7a Building, 1st Floor, 201 Room. Post code/zip: 22241Al Barsha, Dubai, UAE</Paragraph> */}
      {checkoutDetails?.delivery_address &&
        checkoutDetails?.delivery_address?.map((item: any) => (
          <>
            <div>
              <Paragraph mt={4} fontSize={16} fontWeight={800}>
                Shipment Address:
              </Paragraph>
              <Paragraph mt={3} fontSize={12}>
                {item.name}
              </Paragraph>
              <Paragraph fontSize={12}>
                {item?.address},{item?.zip_code ? " Zip code:" : ""}&nbsp;
                {item?.zip_code},&nbsp;{item?.city},&nbsp;{item?.state},&nbsp;
                {item?.country}.
              </Paragraph>
            </div>
            <div>
              <Paragraph mt={3} fontSize={16} fontWeight={800}>
                Contact Number:
              </Paragraph>
              <Paragraph fontSize={14}>{item.phone}</Paragraph>
            </div>
          </>
        ))}
      <div>
        <Paragraph mt={3} fontSize={16} mb="1rem">
          Order Details
        </Paragraph>
        <Paragraph
          mb="1rem"
          style={{ borderTop: "1px solid #D5D4D4" }}
        ></Paragraph>

       

        <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
          {checkoutDetails?.warranty_price >0 ? (
            <Typography color="text.hint">Sub Total (Inclusive of warranty)</Typography>
          ) : (
            <Typography color="text.hint">Sub Total</Typography>
          )}
          <Typography color="text.hint">
            AED {Number(checkoutDetails?.sub_total).toFixed(2)}
          </Typography>
        </FlexBox>

        {checkoutDetails?.discount_amount >= 0 && (
          <>
            <Paragraph
              mb="1rem"
              style={{ borderTop: "1px solid #D5D4D4" }}
            ></Paragraph>
            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              <Typography color="text.hint">Discount Price</Typography>
              <Typography color="text.hint">
                AED {Number(checkoutDetails?.discount_amount).toFixed(2)}
              </Typography>
            </FlexBox>
          </>
        )}
        <Paragraph
          mb="1rem"
          style={{ borderTop: "1px solid #D5D4D4" }}
        ></Paragraph>
        {checkoutDetails?.coupon_discount_amount && (
          <>
            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              <Typography color="text.hint">Coupon Discount Price</Typography>
              <Typography color="text.hint">
                AED {(checkoutDetails?.coupon_discount_amount).toFixed(2)}
              </Typography>
            </FlexBox>
            <Paragraph
              mb="1rem"
              style={{ borderTop: "1px solid #D5D4D4" }}
            ></Paragraph>
          </>
        )}

        {/* <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
          <Typography color="text.hint">{product_warranty}</Typography>
          <Typography color="text.hint">AED {unit_price_after_add_warranty}</Typography>
        </FlexBox> */}
        {/* <Paragraph mb="1rem" style={{ borderTop: "1px solid #D5D4D4" }}></Paragraph> */}

        <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
          <Typography color="text.hint">VAT</Typography>
          <Typography color="text.hint">
            AED{" "}
            {checkoutDetails?.vat_amount
              ? (checkoutDetails?.vat_amount).toFixed(2)
              : 0}
          </Typography>
        </FlexBox>
        <Paragraph
          mb="1rem"
          style={{ borderTop: "1px solid #D5D4D4" }}
        ></Paragraph>

        {/* <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
          <Typography color="text.hint">Sub Total</Typography>
          <Typography color="text.hint">
            AED {Number(checkoutDetails?.sub_total).toFixed(2)}
          </Typography>
        </FlexBox> 
        
        <Paragraph
          mb="1rem"
          mt="1rem"
          style={{ borderTop: "1px solid #D5D4D4" }}
        ></Paragraph>*/}

        <FlexBox justifyContent="space-between" alignItems="center">
          <Typography color="text.hint">Delivery Charges</Typography>
          <Typography color="text.hint">
            AED{" "}
            {checkoutDetails?.shipping_cost
              ? (checkoutDetails?.shipping_cost).toFixed(2)
              : 0}
          </Typography>
        </FlexBox>
        <Paragraph
          mb="1rem"
          mt="1rem"
          style={{ borderTop: "1px solid #D5D4D4" }}
        ></Paragraph>

        <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
          <Typography fontSize="18px" fontWeight="600" >Total</Typography>
          <Typography fontSize="18px" fontWeight="600" lineHeight="1">
            AED {Number(checkoutDetails?.total_price).toFixed(2)}
          </Typography>
        </FlexBox>
      </div>
    </div>
  );
};
export const Head = styled.div`
border-left: 10px solid #2C5DAA;
padding:18px;
background-color: #EAECEE;

`
export default OrderCartDetail;
