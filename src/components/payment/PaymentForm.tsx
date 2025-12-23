import React, { Fragment, useState,useEffect } from "react";
import Button from "../buttons/Button";
import Link from "next/link";
import Radio from "../radio/Radio";
import Typography, { Paragraph, SemiSpan } from "../Typography";
import TextArea from "@component/textarea/TextArea";
import styled from "styled-components";
import EditCheckoutForm from "@component/checkout/EditCheckoutForm";
import { Card2 } from "../Card1";
import { OrderProps, PaymentMethodprops } from "@redux/types/apiProps";
import { useForm } from "react-hook-form";
import { useAppSelector } from "@redux/hooks";
import { clearCart, selectCart } from "@redux/reducers/cartReducer";
import { CartItem } from "@redux/types/reduxTypes";
import { API_BASE_URL } from "pages/api/hello";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { clearCoupon } from "@redux/reducers/couponReducer";
import { logoutAction } from "@redux/reducers/authReducer";
 

const PaymentForm = ({ data }: { data: PaymentMethodprops[] }) => {
  // const [paymentMethod, setPaymentMethod] = useState(0);
  var orderAddress = localStorage.getItem("orderAddress");
  var orderAddressParsed = JSON.parse(orderAddress);
  
  const {
    // register,
    handleSubmit,
    // getValues,
    // formState: { errors },
  } = useForm<OrderProps>();
  const dispatch = useDispatch();
  const [comment, setComment] = useState("");
  const [block, setBlock] = useState(false);
  const cartList = useAppSelector(selectCart);


  const router = useRouter();

  useEffect(() => {
    if (cartList.length === 0) {
      setBlock(true)
      router.push("/");  
    }
  }, [cartList, router]);




  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  const coupon = useAppSelector((state: any) => state.coupon.coupon);
  const [tabIndex, setTabIndex] = useState(1);
  console.log(setTabIndex);
  const [payment_type, setPayment_type] = useState(null);
  var order_items: {
    product: number;
    quantity: number;
    unit_price: number;
    product_warranty?: number;
    offer?: number;
  }[] = [];
 

  const onSubmit = async (data: OrderProps) => {
    console.log(data);
    setBlock(true);
    setTimeout(() => {
      setBlock(false);
    }, 10000);


    try{
      if (payment_type === null) {
        setBlock(false);
        toast("Please select a payment method", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }
      else {
        cartList?.map((item: CartItem) => {
          if (item.product_warranty === null) {
            if (item?.offer_product) {
              order_items.push({
                product: item.id,
                quantity: item.qty,
                unit_price: item.real_price? item.real_price : item.price,
                offer: item?.offer_product? item.offer_product : null,
              });
            } else {
              order_items.push({
                product: item.id,
                quantity: item.qty,
                unit_price: item.real_price? item.real_price : item.price,
              });
            }
  
          }else{
            if (item?.offer_product) {
              order_items.push({
                product: item.id,
                quantity: item.qty,
                unit_price: item.real_price? item.real_price : item.price,
                product_warranty: parseInt(item.product_warranty),
                offer: item?.offer_product? item.offer_product : null,
              });
            } else {
              order_items.push({
                product: item.id,
                quantity: item.qty,
                unit_price: item.real_price? item.real_price : item.price,
                product_warranty: parseInt(item.product_warranty),
              });
            }
          }
        });
  
  
  
  
        var total_price = cartList.reduce(
          (acc: number, item: CartItem) => acc + item.qty * item.price,
          0
        );
  
       
        
        const product_count = parseInt(
          cartList.reduce((acc: number, item: CartItem) => acc + Number(item.qty), 0)
        );
  
        const orderData = {
          comment: comment,
          order_items,
          total_price,
          product_count,
          coupon_status: coupon && coupon?.amount !== undefined && coupon?.amount !== null ? true : false,
          payment_type,
          coupon: coupon && coupon && coupon?.amount !== undefined && coupon?.amount !== null && coupon.coupon_id || null,
          coupon_discount_amount: coupon && coupon && coupon?.amount !== undefined && coupon?.amount !== null && coupon?.amount || null,
          delivery_address: orderAddressParsed?.id || null,
          shipping_class: orderAddressParsed?.shipping_class || null,
          shipping_cost: orderAddressParsed?.shipping_cost || null,
        };
        const response = await fetch(`${API_BASE_URL}/checkout/`, {
          method: "POST",
          headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(orderData),
        });
        const data1 = await response.json();
        const orderId = data1.id;
        if (response.status == 201) {


          // payment_type 5 is online payment
          if (payment_type == 5) {
            const payment_response = await fetch(`${API_BASE_URL}/utap-checkout/${orderId}`, {
              method: "GET",
              headers: {
                "Content-type": "application/json",
                "Authorization": `Bearer ${token}`,
              },
              // body: JSON.stringify(orderData),
            });
            const payment_data = await payment_response.json();
            // dispatch(clearCart());
            // dispatch(clearCoupon());
            router.push(`${payment_data.link}`);
          }else if(payment_type == 6){
              const payment_response = await fetch(`${API_BASE_URL}/payment/${orderId}`,{
                method:"GET",
                headers:{
                "Content-type": "application/json",
                "Authorization": `Bearer ${token}`,
              },
              });
          const payment_data = await payment_response.json();
            // dispatch(clearCart());
            // dispatch(clearCoupon());
              if(payment_data.link){
              router.push(`${payment_data.link}`);
                        sessionStorage.setItem("paymentSuccess", orderId);
            } 
              else{
              toast("Sorry this method is temporary unavailable", {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
              }
          } else if (payment_type == 7) {
            router.push(`${data1.paypal_approval_url}`);
          } else {
            dispatch(clearCart());
            dispatch(clearCoupon());
            toast("Checkout Successful", {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });


            setTimeout(() => router.push(`/order-detail?orderId=${orderId}`), 3000);
          }


        } else if (response.status == 400) {
          toast(`Checkout Failed, Try again `, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        } else if (response.status == 401) {
          toast(`Your login session expired!`, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          dispatch(logoutAction());
          router.push(`/login`)
          window.location.reload();
        }
        else {
          toast("Checkout Failed", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        }
      };
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Fragment>
      <Card2 mb={3}>
        <Paragraph color="#939393">01. Signed in with email address: <SemiSpan color="#666666"> {userInfo?.email}</SemiSpan> <br />
          {/* <a href="/login" style={{ color: "#127DC6" }} > (Already Registered?)</a> */}
        </Paragraph>
      </Card2>

      {
        tabIndex === 1 && (

          <Card2 mb={3}>


            <div>
              <Paragraph>02. Where do you want us to deliver?</Paragraph>
              {orderAddress == "{}" ? (
                <>
                  <div style={{ marginBottom: "10px", marginTop: "10px", lineHeight: "30px" }}><Paragraph color="#939393">Self pickup <SemiSpan color="#666666"> </SemiSpan> </Paragraph> </div>


                </>
              ) : (
                <div style={{ marginBottom: "10px", marginTop: "30px", lineHeight: "30px" }}>
                  <Div>
                    <Paragraph>{orderAddressParsed?.name && orderAddressParsed?.name}</Paragraph>
                    <Paragraph style={{ lineHeight: "15px" }}>{orderAddressParsed?.address && orderAddressParsed.address}
                    </Paragraph>
                    <Paragraph>{orderAddressParsed?.phone && orderAddressParsed?.phone}</Paragraph>
                  </Div>
                  <ActionButton>

                    {/* <a onClick={() => setTabIndex(2)} style={{ color: "#127DC6", paddingRight: "10px", borderRight: "1px solid black" }} href="javascript:void(0)">Edit</a>
                      <a style={{ color: "#127DC6", paddingLeft: "10px" }} href="/checkout">Add</a> */}

                  </ActionButton>
                </div>
              )
              }
            </div>
            {/* <div style={{ marginBottom: "10px", marginTop: "30px", lineHeight: "30px" }}>
                    <Div>
                      <Paragraph>{orderAddress.name}</Paragraph>
                      <Paragraph style={{ lineHeight: "15px" }}>{orderAddress.shipping}
                      </Paragraph>
                      <Paragraph>{orderAddress.phone}</Paragraph>
                    </Div>
                    <ActionButton>

                      <a onClick={() => setTabIndex(2)} style={{ color: "#127DC6", paddingRight: "10px", borderRight: "1px solid black" }} href="javascript:void(0)">Edit</a>
                      <a style={{ color: "#127DC6", paddingLeft: "10px" }} href="/checkout">Add</a>

                    </ActionButton>
                  </div> */}



          </Card2>
        )
      }

      {
        tabIndex === 2 && (
          <EditCheckoutForm />

        )
      }

      <Card2 mb={3}>
        <TextArea
          style={{ height: "84px" }}
          onChange={(e) => setComment(e.target.value)}
          label="Order Comment"
          fullwidth
          mb="1rem"
        />
      </Card2>

      <Card2 mb={3}>
        <Paragraph color="#127DC6">03. How do you want to pay?</Paragraph>
        <br />


        {/* <PaymentOption style={{ marginTop: "30px" }}>
          <Radio m={3}
            name="pay-online"
            color="secondary"
            checked={paymentMethod === "pay-online"}
            label={
              <Typography ml="6px" fontWeight="regular" fontSize="14px">
                Pay Online (PaytabV2)
              </Typography>
            }
            onChange={handlePaymentMethodChange}
          />
        </PaymentOption> */}
        {data && data.map((item) => (
            <PaymentOption key={item.id}>
              <Radio
                  m={3}
                  name="payment-method"
                  color="secondary"
                  disabled={item.id === 5} // disable payment method with ID 5
                  onClick={() => item.id !== 5 && setPayment_type(item.id)} // prevent setting it
                  label={
                    <Typography ml="6px" fontWeight="regular" fontSize="14px" color={item.id === 5 ? "gray" : "inherit"}>
                      {item.type_name} {item.id === 5 && "(Temporary Unavailable)"}
                    </Typography>
                  }
              />

              {item.id === 4 && payment_type === 4 && (
                  <Typography mt={2} pl={50} pb={20} fontSize="14px" color="#000" lineHeight="32px">
                    {item.note.split('\r\n').map((line, index) => (
                        <div key={index}>{line}</div>
                    ))}
                  </Typography>
              )}
            </PaymentOption>
        ))}

        {/* <PaymentOption>
          <Radio m={3}
            name="credit-card"
            color="secondary"
            checked={paymentMethod === "credit-card"}
            label={
              <Typography ml="6px" fontWeight="regular" fontSize="14px">
                Cash On Delivery
              </Typography>
            }
            onChange={handlePaymentMethodChange}
          />
        </PaymentOption>
        <PaymentOption>
          <Radio m={3}
            name="cod"
            color="secondary"
            checked={paymentMethod === "cod"}
            label={
              <Typography ml="6px" fontWeight="regular" fontSize="14px">
                Debit card / Credit card
              </Typography>
            }
            onChange={handlePaymentMethodChange}
          />
        </PaymentOption> */}
      </Card2>

      <div style={{ float: "right", marginTop: "20px" }}>
        {payment_type === 7 ? (
            // PayPal → NO Link wrapper
            <Button
                disabled={block}
                style={{ backgroundColor: "#127DC6", color: "white" }}
                variant="contained"
                type="submit"
                fullwidth
                onClick={handleSubmit(onSubmit)}
            >
              PLACE ORDER
            </Button>
        ) : (
            // Other payment methods → WITH Link
            <Link href="/order-detail">
              <Button
                  disabled={block}
                  style={{ backgroundColor: "#127DC6", color: "white" }}
                  variant="contained"
                  type="submit"
                  fullwidth
                  onClick={handleSubmit(onSubmit)}
              >
                PLACE ORDER
              </Button>
            </Link>
        )}
      </div>


    </Fragment>
  );
};


// export const shippinAddress = [
//   {
//     user: "abdur.razzak@gmail.com",
//     name: "Abdur Razzak",
//     shipping: "Mr. Zakir Hossainn Al Baraha Street 7a Building, 1st Floor, 201 Room. Post code/zip: 22241Al Barsha, Dubai, UAE",
//     phone: "01734360072",

//   },
// ];


export const ActionButton = styled.div`

float: right;
 margin-bottom: 20px;
 margin-top: 30px;

`
export const Div = styled.div`
 margin-left:25px;
font-size: 12px;
font-weight: regular;


`
export const PaymentOption = styled.div`
 border: 1px solid lightgray;
  margin-bottom: 10px;


`


export const Headline = styled.div`
display:flex;
justify-content:space-between;
 margin-bottom:30px;

`
export const Checkboxed = styled.div`
display:flex;
justify-content:space-between;
 

`

export const Label = styled.label`
 font-size:15px;
 font-weight:bold;

`
export const ContButton = styled.div`
float: right ;
margin-top: 20px;
text-transform: uppercase;


`

export default PaymentForm;
