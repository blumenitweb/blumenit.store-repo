import React from "react";
import { Card1 } from "../Card1";
import { Paragraph } from "../Typography";
import FlexBox from "../FlexBox";
import styled from "styled-components";
import Icon from "@component/icon/Icon";
import Link from "next/link";
import Button from "@component/buttons/Button";
import { APP_URL } from "pages/api/hello";
import { useRouter } from "next/router";
// import { addOrderDetails } from "@redux/reducers/orderReducer";
// import { useDispatch } from "react-redux";
const OrderSummary: React.FC<any> = (checkoutDetails1) => {
  const checkoutDetails = checkoutDetails1?.checkoutDetails1;
  const handlePrint = () => router.push("/order_details_print");
  const router = useRouter();
  const shareUrl = `${APP_URL}/order-detail?${router.query.orderId}`;
  // useEffect(() => {
  //   dispatch(addOrderDetails(checkoutDetails1)) ;
  // }, [checkoutDetails1]);
  const iconList = [
    {
      iconName: "facebook",
      url: `http://www.facebook.com/sharer.php?u=${shareUrl}`,
    },
    {
      iconName: "whatsapp",
      url: `https://api.whatsapp.com/send?text=${shareUrl}`,
    },
    // {
    //   iconName: "youtube",
    //   url: "https://www.youtube.com/channel/UCsIyD-TSO1wQFz-n2Y4i3Rg",
    // },
    // { iconName: "google", url: "/" },
    // { iconName: "instagram", url: "/" },
  ];
  return (
    <div>

      <Card1 mt={3} mb={3}>
        <Paragraph fontSize={15} fontWeight={900}>Thank  you for your purchase </Paragraph>
        <Paragraph mt={3} fontSize={13} color="#666666">Your order reference is {checkoutDetails && checkoutDetails.id}.</Paragraph>
        <Paragraph fontSize={13} color="#666666"> You will receive a confirmation e-mail in a moment</Paragraph>
        <Paragraph fontSize={13} color="#666666">Email : {checkoutDetails?.user_email}</Paragraph>


      </Card1>
      <Card1 mt={3} mb={3}>
        <Paragraph>Order Summary</Paragraph>
        {checkoutDetails?.order_items && checkoutDetails?.order_items?.map((item: any) => (
          <>
           
         
          <FlexBox alignItems="center" mb="0.5rem">
            <img src={item.product_thumb} alt="" width="20%" />
            <div style={{
              marginLeft: "10px",
              width: "70%"

            }}>
              <Paragraph fontSize={13} color="#666666">{item.product_title}</Paragraph>

              <div style={{
                display: "flex",
                justifyContent: "space-between"

              }}><Paragraph color="#E9590F" fontSize={12}>AED: {item?.unit_price_after_add_warranty !== 0 ? (item?.unit_price_after_add_warranty) : (item?.unit_price)} </Paragraph>
              <Paragraph color="#E9590F" fontSize={12}>VAT: {item?.product_vat ? (item?.product_vat) : 0 }% </Paragraph></div>
              <Paragraph fontSize={14} color="#666666"> SKU: {item.product_sku}</Paragraph>
              <Paragraph fontSize={14} color="#666666"> Qty: {item.quantity}</Paragraph>
            </div>
          </FlexBox>
          {/* <div style={{ marginLeft: "85px" }}>
          
          <FlexBox alignItems="center" justifyContent="space-between" mb="0.5rem">
            <Paragraph fontSize={14} color="#666666"> Model: BX80673I99820X</Paragraph>
            <Paragraph fontSize={14} color="#666666"> SKU: 25138</Paragraph>
          </FlexBox>
          
        </div> */}
        </>
        ))}
      </Card1>

      <FlexBox marginTop={3}>
        <IConButton onClick={handlePrint} style={{ fontSize: "11px", marginRight: "18px" }} ><Icon variant="large" style={{ marginBottom: "10px" }}>print</Icon>print</IConButton>
        {iconList.map((item) => (
          <IConButton style={{ fontSize: "11px" , marginRight: "18px" }} >
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer noopenner"
              key={item.iconName}
            >
              <Icon size="30px" defaultcolor="auto">
                {item.iconName}
              </Icon>
            </a>
          </IConButton>
        ))}
      </FlexBox>

      <div style={{ float: "right", marginTop: "20px" }}>
        <Link href="/">
          <Button style={{ backgroundColor: "#127DC6", color: "white", }} variant="contained" type="submit" fullwidth>
            CONTINUE SHOPPING
          </Button>
        </Link>
      </div>
    </div>
  );
};
export const Head = styled.div`
border-left: 10px solid #2C5DAA;
padding:18px;
background-color: #EAECEE;

`

export const IConButton = styled.a`
 border: none;
 background:none
 hover-effect: true;
 cursor: pointer;
  
`
export default OrderSummary;
