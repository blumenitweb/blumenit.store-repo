import Spinner from "@component/Spinner";
import CustomerDashboardLayout from "@component/layout/CustomerDashboardLayout";
import CustomerOrderList from "@component/orders/CustomerOrderList";
import axios from "axios";
import { useRouter } from "next/router";
import { API_BASE_URL } from "pages/api/hello";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { logoutAction } from "@redux/reducers/authReducer";
import { OrderListProps } from "@redux/types/apiProps";

const Orders = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  // const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  const [orderList, setOrderList] = useState<OrderListProps>(null);
  const [loading, setLoading] = useState(false);
  var token = userInfo?.access_token;
  var apicalled = false;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  var page = window.location.href.split("page=")[1] || 1;

  const getorderInfo = async () => {
    try{
      setLoading(true);
 
    const response = await axios.get(`${API_BASE_URL}/customer/orders-list/?page=${page}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status == 401) {
      toast.error("Your session has expired. Please login again");
      setTimeout(() => {
        dispatch(logoutAction());
        router.push("/login");
      }, 2000);
    }

    if (response.status === 200) {
      setLoading(false);
      // setOrderList(response.data);
      // setState(state => ({ ...state, a: props.a }));
      if (apicalled === false) {
        setOrderList((prevState) => ({
          ...prevState,
          count: response.data.count,
          next: response.data.next,
          previous: response.data.previous,
          results: response.data.results,
        }));
        apicalled = true;
      }
    }

    } catch (error) {
      console.log(error);
      toast.error("Your session has expired. Please login again");
      setTimeout(() => {
        dispatch(logoutAction());
        router.push("/login");
      }, 2000);
    }
    // try{
    //   const response = await fetch(`${API_BASE_URL}/customer/orders-list/`, config);
    //   const data = await response.json();
    //   if (data) {
    //     orderList1 = data;
    //     console.log(orderList1)
    //   }

    // }
    // catch(error){
    //   console.log(error);
    // }
  };

  useEffect(() => {
    if (!token) {
      router.push("../login");
    }else{
      getorderInfo();
    }
  }, []);

  return (<>{loading ? ( <div> 
    <Spinner style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      
    }}/>
  </div>) : (
    <>
    {orderList ? <CustomerOrderList orderList={orderList} /> : (
      <div className="container my-3">
            <div className="row">
              <div className="col-12">
                <div className="alert alert-danger text-center">
                  No Order Found
                </div>
              </div>
            </div>
          </div>
      
    )} 
    </>
  )
  }</>);
};

Orders.layout = CustomerDashboardLayout;

export default Orders;
