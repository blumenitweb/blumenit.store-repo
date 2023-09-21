import React, { useRef, useState } from "react";
import Card from "@component/Card";
import Container from "@component/Container";
import FlexBox from "@component/FlexBox";
import Icon from "@component/icon/Icon";
import Link from "next/link";
import Image from "@component/Image";
import { Paragraph } from "@component/Typography";
import CheckBox from "@component/CheckBox";
import Grid from "@component/grid/Grid";
import { Header, Header2, HeaderIcon } from "./PcBuilderStyling";
import { useSelector } from "react-redux";
import { selectPcbuilderItems } from "@redux/reducers/pcBuilderReducer";
import { useDispatch } from "react-redux";
import { SingleItem } from "./SingleItem";
import ReactToPdf from "react-to-pdf";
import { addFromPcBuilder } from "@redux/reducers/cartReducer";
import { toast } from "react-toastify";
import { SingleItemSelect } from "./SingleItemSelect";
import { useRouter } from "next/dist/client/router";
import { API_BASE_URL } from "pages/api/hello";

import { useAppSelector } from "@redux/hooks";

const PcBuild: React.FC = () => {
  const [showResults, setShowResults] = useState(false);
  let { pcBuilderItems, totalCost, totalItem } =
    useSelector(selectPcbuilderItems);

  const onClick = () => setShowResults(!showResults);
  const dispatch = useDispatch();
  const printRef = useRef();

  const handleAddCart = () => {
    const cartItems = [];
    pcBuilderItems.map((e) => {
      if (e.item !== undefined && e.item !== null) {
        cartItems.push(e.item);
      }
    });
    toast(`Added to cart`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      toastId: "pcbuilder",
    });
    dispatch(addFromPcBuilder(cartItems));
  };
  const router = useRouter();
  const handlePrint = () => router.push("/pc-builder/print-pc");

  const stateAuth = useAppSelector((state) => state.auth);
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  
  
  const handleSave = async () => {
    if (stateAuth?.isLoggedIn) {
      var formdata = new FormData();
      formdata.append("title", "Pc Build");
      formdata.append("description", "Pc builder descrption");
      pcBuilderItems.map((e, i) => {
        formdata.append(`save_pc_items[${i}]sub_category`, e.id);
        formdata.append("save_pc_items[${i}]product", e.item?.id);
      });

      const saveReq = await fetch(`${API_BASE_URL}/customer/save-pc/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formdata,
      });
      const response = await saveReq.json();

      if (response.id) {
        toast.success("New Pc builder Saved", {
          position: "top-right",
          autoClose: 5000,
          toastId: "pcbuilder",
        });
      }
    }else{
      toast.error("Please Login to Save", {
        position: "top-right",
        autoClose: 5000,
        toastId: "pcbuilder",
      });
    }
  };
  return (
    <Container justifyContent="center" display="flex">
      {/* <ToastContainer containerId="pcbuilder" draggable={false} /> */}
      <ReactToPdf targetRef={printRef} filename="pc_builder.pdf">
        {({ toPdf }: { toPdf: any }) => (
          <Card width="65%" ref={printRef}>
            <Header>
              <Grid container spacing={4}>
                <Grid item lg={6} md={6} sm={12}>
                  <Link href="/">
                    <a>
                      <Image src="/assets/images/header_logo.png" alt="logo" />
                    </a>
                  </Link>
                </Grid>
                <Grid item lg={6} md={6} sm={12}>
                  <FlexBox style={{ float: "right" }}>
                    <HeaderIcon
                      onClick={handleAddCart}
                      className="chooseButton1"
                    >
                      <Icon
                        size="25px"
                        style={{
                          color: "#F26623",
                          marginLeft: "25px",
                        }}
                      >
                        pcCart
                      </Icon>
                      <Paragraph fontSize={13}>Add to Cart</Paragraph>
                    </HeaderIcon>
                    <HeaderIcon onClick={handleSave} className="chooseButton1">
                      <Icon
                        size="25px"
                        style={{
                          color: "#F26623",
                          marginLeft: "10px",
                        }}
                      >
                        save
                      </Icon>
                      <Paragraph fontSize={13}>Save PC</Paragraph>
                    </HeaderIcon>
                    <HeaderIcon onClick={handlePrint} className="chooseButton1">
                      <Icon
                        size="25px"
                        style={{
                          color: "#F26623",
                          marginLeft: "8px",
                        }}
                      >
                        prints
                      </Icon>
                      <Paragraph fontSize={13}>Print</Paragraph>
                    </HeaderIcon>
                    <HeaderIcon onClick={toPdf} className="chooseButton1">
                      <Icon
                        size="25px"
                        style={{
                          color: "#F26623",
                          marginLeft: "20px",
                        }}
                      >
                        screnshot
                      </Icon>
                      <Paragraph fontSize={13}>ScreenShot</Paragraph>
                    </HeaderIcon>
                  </FlexBox>
                </Grid>
              </Grid>
            </Header>
            <Paragraph borderBottom="2px solid #ECEDF1"></Paragraph>
            <Header>
              <Grid container spacing={4}>
                <Grid item lg={8} md={8} xs={12}>
                  <Paragraph mt={3} color="#234A9B">
                    PC Builder - Build Your Own Computer - Blumen IT
                  </Paragraph>
                  <FlexBox>
                    <CheckBox onClick={onClick} />
                    Hide Unconfigured Components
                  </FlexBox>
                </Grid>
                <Grid item lg={4} md={4} xs={12}>
                  <Grid container spacing={4}>
                    <Grid item lg={6} md={6} xs={12}>
                      <Paragraph mt={3} textAlign="center">
                        Total Amount
                      </Paragraph>
                    </Grid>
                    <Grid item lg={6} md={6} xs={12}>
                      <Paragraph
                        className="chooseButton1"
                        padding={2}
                        borderRadius={4}
                        textAlign="center"
                        color="#ffff"
                        bg="#234A9B"
                      >
                        AED {totalCost.toFixed(2)} <br />
                        <span style={{ fontSize: "12px" }}>
                          {totalItem} items
                        </span>
                      </Paragraph>
                      {/* <Paragraph
                        className="chooseButton1"
                        mt={3}
                        color="#234A9B"
                        padding={2}
                        borderRadius={4}
                        textAlign="center"
                        border="2px solid #234A9B"
                      >
                        Get a Quote
                      </Paragraph> */}
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Header>

            {showResults ? (
              <>
               <Header2>
                  <Paragraph mb={3} pl={3} color="#ffff" bg="#1CAB8F">
                    Core Components
                  </Paragraph>
                  {pcBuilderItems &&
                    pcBuilderItems?.map((pc) =>
                      !pc.item ? (
                        <></>
                        // <SingleItemSelect item={pc} key={pc.id.toString()} />
                      ) : (
                        
                         <SingleItem item={pc} key={pc.id.toString()} />
                      )
                    )}
                </Header2>
                </>
            ) : (
              <>
                <Header2>
                  <Paragraph mb={3} pl={3} color="#ffff" bg="#1CAB8F">
                    Core Components
                  </Paragraph>
                  {pcBuilderItems &&
                    pcBuilderItems?.map((pc) =>
                      !pc.item ? (
                        <SingleItemSelect item={pc} key={pc.id.toString()} />
                      ) : (
                        <SingleItem item={pc} key={pc.id.toString()} />
                      )
                    )}
                </Header2>
              </>
            )}
          </Card>
        )}
      </ReactToPdf>
    </Container>
  );
};

export default PcBuild;
