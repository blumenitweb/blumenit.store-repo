// import Avatar from "@component/avatar/Avatar";
import Box from "@component/Box";
import Button from "@component/buttons/Button";
import Card from "@component/Card";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import DashboardLayout from "@component/layout/CustomerDashboardLayout";
import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import TableRow from "@component/TableRow";
import { H3, Small } from "@component/Typography";
import Link from "next/link";
import Router, { useRouter } from "next/router";
import { API_BASE_URL } from "pages/api/hello";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { logoutAction } from "@redux/reducers/authReducer";

const Profile = () => {
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const router = useRouter();
  const dispatch = useDispatch()
  var userId = userInfo?.user_id;
  if (!userInfo?.user_id) {
    userId = userInfo?.data?.user_id;
  }
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }

  const [userDetails, setUserDetails] = React.useState<any>(null);

  useEffect(() => {
    if(isLoggedIn){
      const getUserDetails = async () => {
        const response = await fetch(
          `${API_BASE_URL}/customer/dashboard-data/`,
          {
            method: "GET",
            headers: {
              "Content-type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response.status === 401) {
          toast.error("Your session has expired. Please login again");
          setTimeout(() => {
            dispatch(logoutAction());
            router.push("/login");
          }
          , 2000);
        }
        const data = await response.json();
        setUserDetails(data);
      };
      getUserDetails();
      const getUserDetails1 = async () => {
        const response = await fetch(
          `${API_BASE_URL}/customer/profile/${userId}/`,
          {
            method: "GET",
            headers: {
              "Content-type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await response.json();
        localStorage.setItem("userDetails1", JSON.stringify(data));
      };
      getUserDetails1();
    }else{
      Router.push("/login")
    }

  }, []);
  console.log(userDetails)



  return (
    <div>
      {/* <ToastContainer containerId="ayy" draggable={false} /> */}
      <DashboardPageHeader
        iconName="user_filled"
        title="My Profile"
        button={
          <Link href="/profile/edit">
            <Button color="primary" bg="primary.light" px="2rem">
              Edit Profile
            </Button>
          </Link>
        }
      />

      <Box mb="30px">
        <Grid container spacing={6}>
          {/* <Grid item lg={6} md={6} sm={12} xs={12}>
            <FlexBox as={Card} p="14px 32px" height="100%" alignItems="center">
              <Avatar src="/assets/images/faces/ralph.png" size={64} />
              <Box ml="12px" flex="1 1 0">
                <FlexBox
                  flexWrap="wrap"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <div>
                    <H5 my="0px">{userDetails?.name && userDetails?.name}</H5>
                    <FlexBox alignItems="center">
                      <Typography fontSize="14px" color="text.hint">
                        Balance:
                      </Typography>
                      <Typography ml="4px" fontSize="14px" color="primary.main">
                        $500
                      </Typography>
                    </FlexBox>
                  </div>

                  <Typography
                    ontSize="14px"
                    color="text.hint"
                    letterSpacing="0.2em"
                  >
                    SILVER USER
                  </Typography>
                </FlexBox>
              </Box>
            </FlexBox>
          </Grid> */}
          

          <Grid item lg={12} md={12} sm={12} xs={12}>
            <Grid container spacing={4}>
              <Grid item lg={3} sm={6} xs={6} >
                <FlexBox
                  as={Card}
                  flexDirection="column"
                  alignItems="center"
                  height="100%"
                  p="1rem 1.25rem"
                >
                  <H3 color="primary.main" my="0px" fontWeight="600">
                    {userDetails?.all_orders_count ? userDetails?.all_orders_count : 0}
                  </H3>
                  <Small color="text.muted" textAlign="center">
                    All Orders
                  </Small>
                </FlexBox>
              </Grid>

              <Grid item lg={3} sm={6} xs={6} >
                <FlexBox
                  as={Card}
                  flexDirection="column"
                  alignItems="center"
                  height="100%"
                  p="1rem 1.25rem"
                >
                  <H3 color="primary.main" my="0px" fontWeight="600">
                    {userDetails?.awaiting_payments_count ? userDetails?.awaiting_payments_count : 0}
                  </H3>
                  <Small color="text.muted" textAlign="center">
                    Awaiting Payments
                  </Small>
                </FlexBox>
              </Grid>

              <Grid item lg={3} sm={6} xs={6} >
                <FlexBox
                  as={Card}
                  flexDirection="column"
                  alignItems="center"
                  height="100%"
                  p="1rem 1.25rem"
                >
                  <H3 color="primary.main" my="0px" fontWeight="600">
                    {userDetails?.awaiting_shipment_count ? userDetails?.awaiting_shipment_count : 0}
                  </H3>
                  <Small color="text.muted" textAlign="center">
                    Awaiting Shipment
                  </Small>
                </FlexBox>
              </Grid>

              <Grid item lg={3} sm={6} xs={6} >
                <FlexBox
                  as={Card}
                  flexDirection="column"
                  alignItems="center"
                  height="100%"
                  p="1rem 1.25rem"
                >
                  <H3 color="primary.main" my="0px" fontWeight="600">
                    {userDetails?.awaiting_delivery_count ? userDetails?.awaiting_delivery_count : 0}
                  </H3>
                  <Small color="text.muted" textAlign="center">
                    Awaiting Delivery
                  </Small>
                </FlexBox>
              </Grid>
            </Grid>
          </Grid>
          
        </Grid>
      </Box>

      {userDetails?.customer_profile?.map((item: any) => (
        <>
          <TableRow p="0.75rem 1.5rem">
            {item?.name && item?.name ? (
              <FlexBox flexDirection="column" p="0.5rem">
                <Small color="text.muted" mb="4px" textAlign="left">
                  Full Name
                </Small>
                <span>{item?.name && item?.name}</span>
              </FlexBox>
            )
              : (" ")
            }

            <FlexBox flexDirection="column" p="0.5rem">
              <Small color="text.muted" mb="4px" textAlign="left">
                Email
              </Small>
              <span>{item?.email && item?.email}</span>
            </FlexBox>
            <FlexBox flexDirection="column" p="0.5rem">
              <Small color="text.muted" mb="4px" textAlign="left">
                Phone
              </Small>
              <span>{item?.phone && item?.phone}</span>
            </FlexBox>
            {item?.birth_date && item?.birth_date ? (
              <FlexBox flexDirection="column" p="0.5rem">
                <Small color="text.muted" mb="4px">
                  Birth date
                </Small>
                <span className="pre">
                  {item?.birth_date && item?.birth_date}
                </span>
              </FlexBox>
            ) : (" ")}
          </TableRow>
        </>
      ))
      }
    </div>
  );
};



Profile.layout = DashboardLayout;

export default Profile;
