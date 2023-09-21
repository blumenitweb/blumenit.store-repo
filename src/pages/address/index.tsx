// import Button from "@component/buttons/Button";
import IconButton from "@component/buttons/IconButton";
import FlexBox from "@component/FlexBox";
import Hidden from "@component/hidden/Hidden";
import Icon from "@component/icon/Icon";
import DashboardLayout from "@component/layout/CustomerDashboardLayout";
import DashboardPageHeader from "@component/layout/DashboardPageHeader";
// import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import AddressListPagination from "@component/pagination/AddressListPagination";
import Spinner from "@component/Spinner";
import TableRow from "@component/TableRow";
import Typography, { H5 } from "@component/Typography";
import axios from "axios";
import { useRouter } from "next/router";
import { GetServerSideProps, InferGetServerSidePropsType } from "next/types";
import { API_BASE_URL } from "pages/api/hello";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { logoutAction } from "@redux/reducers/authReducer";
import { setHomeInfo } from "@redux/reducers/homeReducer";
import { AddressListProps, HomeApiProps } from "@redux/types/apiProps";

const AddressList = ({
  data,
}: // dataComPro,
  InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();
  const router = useRouter();
  // const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  const [addressList, setAddressList] = useState<AddressListProps>(null);
  const [loading, setLoading] = useState(false);
  var token = userInfo?.access_token;
  var apicalled = false;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  var page = window.location.href.split("page=")[1] || 1;
  var pagecount = Math.ceil(addressList?.count / 10);

  const getaddressInfo = async () => {

    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/customer/address-list/?page=${page}`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status == 401) {
        setLoading(false);
        toast.error("Your session has expired. Please login again");
        setTimeout(() => {
          dispatch(logoutAction())
          router.push("/login");
        }
          , 2000);
      }

      if (response.status === 200) {
        setLoading(false);
        if (apicalled === false) {
          setAddressList((prevState) => ({
            ...prevState,
            count: response.data.count,
            next: response.data.next,
            previous: response.data.previous,
            results: response.data.results,
          }));
          apicalled = true;
        }
      }
    }
    catch (error) {
      console.log(error);
      setLoading(false);
      toast.error("Your session has expired. Please login again");
      setTimeout(() => {
        dispatch(logoutAction())
        router.push("/login");
      }
        , 2000);
    }
  };

  const deleteHandler = async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/customer/address-delete/${id}/`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 401) {
        toast.error("Your session has expired. Please login again");
        setTimeout(() => {
          dispatch(logoutAction())
          router.push("/login");
        }
          , 2000);
      }

      if (response.status === 200) {
        getaddressInfo();
        toast && toast.success("Address Deleted Successfully");
      }
    }
    catch (error) {
      console.log(error);
      toast.error("Your session has expired. Please login again");
      setTimeout(() => {
        dispatch(logoutAction())
        router.push("/login");
      }
        , 2000);
    }
  };

  const AddressDetailsHandler = async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/customer/address-update/${id}/`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 401) {
        toast.error("Your session has expired. Please login again");
        setTimeout(() => {
          dispatch(logoutAction())
          router.push("/login");
        }
          , 2000);
      }

      if (response.status === 200) {
        localStorage.setItem("addressDetails1", JSON.stringify(response.data));
        // window.location.reload();
        router.push(`/address/${id}?id=${id}`);
      }
    }
    catch (error) {
      console.log(error);
      toast.error("Your session has expired. Please login again");
      setTimeout(() => {
        dispatch(logoutAction())
        router.push("/login");
      }
        , 2000);
    }
  };





  useEffect(() => {
    dispatch(setHomeInfo(data?.single_row_data_serializer))
    if (!token) {
      router.push("../login");
    } else {
      getaddressInfo();
    }
  }, []);



  return (
    <>
      {/* <ToastContainer containerId="checkout9Toast" draggable={false} /> */}
      <DashboardPageHeader title="My Addresses" />

      {loading ? (
        <div className="loader" style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 9999,

        }}>
          <Spinner />
        </div>
      ) : (
        <>


          {addressList?.results?.length > 0 ? (
            <div>
              {/* <DashboardPageHeader
        title="My Addresses"
        iconName="pin_filled"
        button={
          <Button color="primary" bg="primary.light" px="2rem">
            Add New Address
          </Button>
        }

      /> */}
              <Hidden down={769}>
                <TableRow padding="0px 18px" boxShadow="none" bg="none">
                  <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
                    Name
                  </H5>
                  <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
                    Address
                  </H5>
                  <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
                    Phone
                  </H5>
                  {/* <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
            edit 
          </H5>
          <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
            delete
          </H5> */}
                  {/* <H5
            flex="0 0 0 !important"
            color="text.muted"
            px="22px"
            my="0px"
          ></H5> */}
                </TableRow>
              </Hidden>

              {addressList && addressList.results ? addressList?.results?.map((item) => (
                <TableRow my="1rem" padding="6px 18px">
                  <Typography className="pre" m="6px" textAlign="left">
                    {item?.name}
                  </Typography>
                  <Typography flex="1 1 260px !important" m="6px" textAlign="left">
                    {item?.address}
                  </Typography>
                  <Typography className="pre" m="6px" textAlign="left">
                    {item?.phone}
                  </Typography>

                  <Typography className="pre" textAlign="center" color="text.muted">
                    <a>
                      <Typography as="a" color="inherit">
                        <IconButton size="small" onClick={() =>
                          AddressDetailsHandler(item?.id)}>
                          <Icon variant="small" defaultcolor="currentColor" >
                            edit
                          </Icon>
                        </IconButton>
                      </Typography>
                    </a>
                    <IconButton size="small" onClick={() => deleteHandler(item.id)}>
                      <Icon variant="small" defaultcolor="currentColor">
                        delete
                      </Icon>
                    </IconButton>
                  </Typography>
                </TableRow>
              ))
                : null}

              <FlexBox justifyContent="center" mt="2.5rem">
                <AddressListPagination
                  pageCount={pagecount}
                  addressList1={addressList}

                />
              </FlexBox>
            </div>
          ) : (<FlexBox
          alignItems="center"
          justifyContent="center"
          height="100%"
          flexDirection="column"
        >
          <H5 mt="1rem" mb="0.5rem" color="text.muted">
            No Address Found
          </H5>
        </FlexBox>)}
        </>
      )}
    </>
  );
};


AddressList.layout = DashboardLayout;

export default AddressList;


export const getServerSideProps: GetServerSideProps = async () => {
  const [res] = await Promise.all([fetch(`${API_BASE_URL}/topbar-data/`)]);

  const data: HomeApiProps = await res.json();

  return { props: { data } };
};