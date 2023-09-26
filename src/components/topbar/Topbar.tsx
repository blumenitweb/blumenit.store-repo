import { API_BASE_URL } from "pages/api/hello";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@redux/hooks";
import { setHomeInfo } from "@redux/reducers/homeReducer";
import Container from "../Container";
import FlexBox from "../FlexBox";
import Icon from "../icon/Icon";
import Image from "../Image";
import Menu from "../Menu";
import MenuItem from "../MenuItem";

import styled from "styled-components";
// import NavLink from "../nav-link/NavLink";
import Typography, { Small } from "../Typography";
import StyledTopbar from "./Topbar.style";

const Topbar: React.FC = () => {
  // const [currency, setCurrency] = useState(currencyList[0]);
  const [language, setLanguage] = useState(languageList[0]);
  const dispatch = useDispatch();
  const callApis = async () => {
    try {
      const [resCate] = await Promise.all([
        fetch(`${API_BASE_URL}/topbar-data/`),
      ]);

      const data: any = await resCate.json();
      dispatch(setHomeInfo(data?.single_row_data_serializer));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    callApis();
  }, []);

  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  // const homeinfo = JSON.parse(localStorage.getItem("HomeInfo"));

  // console.log(homeinfo);
  const homeinfo = useAppSelector((state: any) => state.homeData.homeInfo);

  // const handleCurrencyClick = (curr) => () => {
  //   setCurrency(curr);
  // };

  const handleLanguageClick = (lang) => () => {
    setLanguage(lang);
  };

  useEffect(() => {
    // get language from browser
    // console.log(navigator.language);
  }, []);

  return (
    <StyledTopbar>
      <Container
        display="flex"
        className="topbarCallItem"
        justifyContent="space-between"
        alignItems="center"
        height="99%"
      >
        <FlexBox className="topbar-left">
          {/* <a href="/" className="logo">
            <img src={homeinfo[0]?.header_logo} alt="logo" />
          </a> */}

          {/* <FlexBox alignItems="center">
            <img src="/assets/images/location3.png" height="13px" />
            <span>Store Location</span>
          </FlexBox> */}

          {userInfo && isLoggedIn && (
            <a href="/orders">
              <FlexBox alignItems="center" ml="20px" mt="13px" mr="20px">
                <Icon size="14px">truck</Icon>
                <span>Track Your Order</span>
              </FlexBox>
            </a>
          )}
          <Menu
            direction="right"
             handler={
              <FlexBox
                className="dropdown-handler"
                alignItems="center"
                height="40px"
                mr="1.25rem"
                cursor="pointer"
              >
                <Image src={language.imgUrl} alt={language.title} />
                <Small fontWeight="600">{language.title}</Small>
                <Icon size="1rem">chevron-down</Icon>
              </FlexBox>
            }
          >
            {languageList.map((item) => (
              <MenuItem  key={item.title} onClick={handleLanguageClick(item)}>
                <Image
                  src={item.imgUrl}
                  borderRadius="2px"
                  mr="0.5rem"
                  alt={item.title}
                />
                <Small fontWeight="600">{item.title}</Small>
              </MenuItem>
            ))}
          </Menu>
         
        </FlexBox>
        <Typography  className="topbarCall" >
          <FlexBox  >
            <img height="20px" src="/assets/images/call.png" alt="phone" />

            <Span  className="callus CallBut">
              {homeinfo && (
                <a href= {`tel:${homeinfo[0]?.phone && homeinfo[0]?.phone}`}>{homeinfo[0]?.phone && homeinfo[0]?.phone}<span style={{visibility:"hidden"}}>23456</span></a>
              )}
            </Span>
          </FlexBox>
        </Typography>
      </Container>
    </StyledTopbar>
  );
};

const languageList = [
  {
    title: "EN",
    imgUrl: "/assets/images/flags/usa.png",
  },
  {
    title: "AED",
    imgUrl: "/assets/images/flags/aed3.png",
  },
];

// const currencyList = [
//   {
//     title: "AED",
//     imgUrl: "/assets/images/flags/dubai.jpg",
//   },
// ];


export const Span = styled.span`
   font-size: 14px;
    margin-left: 10px;

    @media (max-width: 450px) {
      font-size: 11px;
      margin-left: 2px;


`;
export default Topbar;
