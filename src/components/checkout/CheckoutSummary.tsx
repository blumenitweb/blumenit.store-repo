import React from "react";
import { Card1 } from "../Card1";
import { Small } from "../Typography";
import FlexBox from "../FlexBox";
import Typography from "../Typography";
import { Paragraph } from "../Typography";
import styled from "styled-components";
import { useAppSelector } from "@redux/hooks";
import { selectCart } from "@redux/reducers/cartReducer";

const CheckoutSummary: React.FC<any> = (lastAddress) => {
  const cartList = useAppSelector(selectCart);
  const coupon = useAppSelector((state: any) => state.coupon.coupon);

  const getTotalPrice = () => {
    return cartList
      ?.map((item: any) =>
        item?.warranty_real_price
          ? item?.warranty_real_price * item.qty +
            (item?.vat
              ? ((item?.warranty_real_price * item?.vat) / 100) * item?.qty
              : 0)
          : item.price * item.qty +
            (item?.vat ? ((item.price * item?.vat) / 100) * item?.qty : 0)
      )
      .reduce((a, b) => a + b, 0);
  };

  const getTotalPricewithdiscount = () => {
    return (
      // cartList.reduce(
      //   (accumulator, item) => accumulator + (item?.warranty_real_price ? ( item?.warranty_real_price * item.qty).toFixed(2) : (item.price * item.qty).toFixed(2)),
      //   0
      // ) - coupon.amount || 0
      cartList
        ?.map((item: any) =>
          item?.warranty_real_price
            ? item?.warranty_real_price * item.qty +
              (item?.vat
                ? ((item?.warranty_real_price * item?.vat) / 100) * item?.qty
                : 0)
            : item.price * item.qty +
              (item?.vat ? ((item.price * item?.vat) / 100) * item?.qty : 0)
        )
        .reduce((a, b) => a + b, 0) - coupon.amount || 0
    );
  };
  // const getVatPrice = () => {
  //   return cartList
  //     ?.map((item: any) =>
  //       item?.warranty_real_price ? (item?.warranty_real_price * item?.vat) / 100 * (item?.qty) : (item.price * item?.vat) / 100 * (item?.qty)
  //     )
  //     .reduce((a, b) => a + b, 0);
  // };

  return (
    <div>
      <Head>
        <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
          <Paragraph>Review Your Order</Paragraph>
          <a href="/cart" style={{ color: "#2C5DAA" }}>
            BACK TO CART
          </a>
        </FlexBox>
      </Head>
      {/* <Card1 mt={3} mb={3}>
        <FlexBox alignItems="center" mb="0.5rem">
          <img src="/assets/images/checkout/processor.bmp" alt="" />
          <Paragraph fontSize={13} color="#666666">Intel Core i9-9820X Skylake X Series Desktop Processor, 10-Core, 3.3 GHz (4.1 GHz Turbo), LGA 2066, 165W, Unlocked, Cooling device not included</Paragraph>

        </FlexBox>
        <div style={{ marginLeft: "85px" }}>
          <Paragraph mt={4} color="#E9590F" fontSize={18}>AED: 2,040.50 </Paragraph>
          <FlexBox alignItems="center" justifyContent="space-between" mb="0.5rem">
            <Paragraph fontSize={14} color="#666666"> Model: BX80673I99820X</Paragraph>
            <Paragraph fontSize={14} color="#666666"> SKU: 25138</Paragraph>
          </FlexBox>
          <Paragraph fontSize={14} color="#666666"> Qty: 01</Paragraph>
        </div>
      </Card1> */}

      <Card1 mt={3} mb={3}>
        {cartList?.map((item) => (
          <>
            <FlexBox alignItems="center" mb="0.5rem">
              <img src={item.imgUrl} alt="" width="20%" />
              <div
                style={{
                  marginLeft: "10px",
                  width: "70%",
                }}
              >
                <Paragraph fontSize={13} color="#666666">
                  {item.name}
                </Paragraph>

                <Paragraph color="#E9590F" fontSize={12}>
                  AED:{" "}
                  {(item?.warranty_real_price
                    ? item?.warranty_real_price
                    : parseInt(item.price)
                  ).toFixed(2)}{" "}
                </Paragraph>

                <Paragraph fontSize={14} color="#666666">
                  {" "}
                  Qty: {item.qty}
                </Paragraph>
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

      <Paragraph
        mb="1rem"
        style={{ borderTop: "1px solid #D5D4D4" }}
      ></Paragraph>

      <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
        <Typography color="text.hint">
          Sub Total{" "}
          <Small color="text.hint" fontWeight={100}>
            {" "}
            (Inclusive of VAT)
          </Small>
        </Typography>
        <Typography color="text.hint">
          AED {getTotalPrice().toFixed(2)}
        </Typography>
      </FlexBox>
      {/* <FlexBox justifyContent="space-between" alignItems="center" mb="0.5rem">
        <Typography color="text.hint">Vat</Typography>
        <Typography color="text.hint">AED {getVatPrice().toFixed(2)}</Typography>
      </FlexBox>
      <Paragraph mb="1rem" mt="1rem" style={{ borderTop: "1px solid #D5D4D4" }}></Paragraph> */}

      {coupon && coupon?.amount !== undefined && coupon?.amount !== null && (
        <>
          <Paragraph
            mb="1rem"
            mt="1rem"
            style={{ borderTop: "1px solid #D5D4D4" }}
          ></Paragraph>
          <FlexBox
            justifyContent="space-between"
            alignItems="center"
            mb="0.5rem"
          >
            <Typography color="text.hint">Coupon Discount</Typography>
            <Typography color="text.hint">AED {coupon.amount}</Typography>
          </FlexBox>
        </>
      )}

      <Paragraph
        mb="1rem"
        mt="1rem"
        style={{ borderTop: "1px solid #D5D4D4" }}
      ></Paragraph>
      <FlexBox justifyContent="space-between" alignItems="center">
        <Typography color="text.hint">Delivery Charge</Typography>
        <Typography color="text.hint">
          {" "}
          {lastAddress?.lastAddress?.shipping_cost
            ? "AED " + (lastAddress?.lastAddress?.shipping_cost).toFixed(2)
            : "Free"}
        </Typography>
      </FlexBox>
      {coupon && coupon?.amount !== undefined && coupon?.amount !== null ? (
        <>
          <Paragraph
            mb="1rem"
            mt="1rem"
            style={{ borderTop: "1px solid #D5D4D4" }}
          ></Paragraph>
          <FlexBox
            justifyContent="space-between"
            alignItems="center"
            mb="0.5rem"
          >
            <Typography fontSize="18px" fontWeight="600">
              Total
            </Typography>
            <Typography fontSize="18px" fontWeight="600" lineHeight="1">
              AED{" "}
              {(lastAddress?.lastAddress?.shipping_cost
                ? getTotalPricewithdiscount() +
                  lastAddress?.lastAddress?.shipping_cost
                : getTotalPricewithdiscount()
              ).toFixed(2)}
            </Typography>
          </FlexBox>
        </>
      ) : (
        <>
          <Paragraph
            mb="1rem"
            mt="1rem"
            style={{ borderTop: "1px solid #D5D4D4" }}
          ></Paragraph>
          <FlexBox
            justifyContent="space-between"
            alignItems="center"
            mb="0.5rem"
          >
            <Typography fontSize="18px" fontWeight="600">
              Total
              <Small color="text.hint" fontWeight={100}>
                {" "}
                (Inclusive of VAT)
              </Small>
            </Typography>
            <Typography fontSize="18px" fontWeight="600" lineHeight="1">
              AED{" "}
              {(lastAddress?.lastAddress?.shipping_cost
                ? getTotalPrice() + lastAddress?.lastAddress?.shipping_cost
                : getTotalPrice()
              ).toFixed(2)}
            </Typography>
          </FlexBox>
        </>
      )}
    </div>
  );
};

export const Head = styled.div`
  border-left: 10px solid #2c5daa;
  padding: 18px;
  background-color: #eaecee;
`;

export default CheckoutSummary;
