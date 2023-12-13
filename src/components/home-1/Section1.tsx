import Box from "@component/Box";
import CarouselCard1 from "@component/carousel-cards/CarouselCard1";
import Carousel from "@component/carousel/Carousel";
import Container from "@component/Container";

import Navbar from "@component/navbar/Navbar";
import Typography, { Paragraph } from "@component/Typography";
// import TextField from "@component/text-field/TextField";
import React, { Fragment } from "react";
import StyledSearchBox from "@component/search-box/SearchBoxStyle";
// import FlexBox from "@component/FlexBox";
import { StyledSection1 } from "./ProductCategoryStyle";
// import { AddtoCart,AddButton } from "@component/product-cards/ProductCard1";
import styled from "styled-components";
// import { FaSearch } from "react-icons/fa";
// import { ComProProps } from "@redux/types/apiProps";
import AsyncSelect from "react-select/async";
// import { color } from "styled-system";
import { useDispatch } from "react-redux";
import { addToCompare } from "@redux/reducers/productReducer";
import { toast } from "react-toastify";
import { getHomeData } from "@redux/reducers/homeReducer";
import { useSelector } from "react-redux";
import Spinner from "@component/Spinner";
// import { width } from "styled-system";
import Grid from "@component/grid/Grid";

import { FaSearch } from "react-icons/fa";

type Props = {
  className?: string;
  data?: any;
  data2?: any;
  data3?: any;
};
export interface ColourOption {
  readonly value: string;
  readonly label: string;
}

const Section1: React.FC<Props> = ({ className, data, data2, data3 }) => {
  const { compares } = useSelector(getHomeData);
  const [option1, setOption1] = React.useState<any>(null);
  const [option2, setOption2] = React.useState<any>(null);
  console.log(option1?.value?.id, option2?.value?.id);

  const colourOptions = compares?.map((item: any) => {
    return {
      value: item,
      label: item.title,
      // color: item.color,
    };
  });

  const filterColors = (inputValue: string) => {
    return colourOptions.filter((i) =>
      i.label.toLowerCase().includes(inputValue.toLowerCase())
    );
  };

  const loadOptions = (inputValue: string, callback: (options) => void) => {
    setTimeout(() => {
      callback(filterColors(inputValue));
    }, 1);
  };

  const dispatch = useDispatch();

  const compareHandler = () => {
    if (option1 && option2) {
      dispatch(addToCompare(option1.value?.id));
      dispatch(addToCompare(option2.value?.id));
      toast.success("Products added to compare list");
      setTimeout(() => {
        window.location.href = "/product-compare";
      }, 1000);
    } else {
      toast.error("Please select two products to compare");
    }
  };

  const customStyles = {
    control: (base, state) => ({
      ...base,
      background: "white",
      // border: `1px solid ${state.isFocused ? '#666' : '#e5e5e5'}`,
      boxShadow: "none",
      "&:hover": {
        border: `1px solid ${state.isFocused ? "#666" : "#e5e5e5"}`,
      },

      borderRadius: "5px",
      height: "24px",
      minHeight: "24px",

      "@media (max-width: 768px)": {
        height: "32px",
        minHeight: "32px", // increase the height on screens wider than 768px
      },

      "@media (max-width: 400px)": {
        height: "22px",
        minHeight: "22px", // increase the height on screens wider than 768px
      },

      padding: "0px 10px",
      fontSize: "14px",
      color: "#333",
      "&:focus": {
        // border: `1px solid ${state.isFocused ? '#666' : '#e5e5e5'}`,
      },
    }),
    input: (base) => ({
      ...base,
      margin: 0,
      padding: 0,
    }),
    placeholder: (base) => ({
      ...base,
      color: "#a0a0a0",
      fontSize: "12px",
      width: "105%",

      whiteSpace: "nowrap", // prevent text from wrapping
      textOverflow: "ellipsis", // display ellipsis for truncated text
      overflow: "hidden",
    }),

    dropdownIndicator: (provided) => ({
      ...provided,
      // color: '#999',
      // cursor: 'pointer',
      // marginTop: '-4px',
      display: "none", // remove the dropdown indicator
    }),

    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none", // remove the separator
    }),
  };

  const SearchIcon = () => {
    return (
      <div
        style={{ display: "flex", alignItems: "center", paddingLeft: "5px" }}
      >
        <FaSearch size={12} />
      </div>
    );
  };

  return (
    <Fragment>
      <StyledSection1 className={className}>
        <Navbar navListOpen={true} />
        <Box>
          <Container>
            {data && (
              <Carousel
                interval={5000}
                totalSlides={data?.length}
                visibleSlides={1}
                infinite={true}
                autoPlay={true}
                showDots={true}
                showArrow={false}
                spacing="0px"
              >
                {data.map((item: any, ind: any) => (
                  <CarouselCard1 key={ind} item={item} />
                ))}
              </Carousel>
            )}

            <Typography className="banner4">
              <Grid container spacing={2}>
                <Grid item lg={3} md={4} sm={6} xs={6}>
                  <Typography>
                    <Carousel
                      interval={3000}
                      totalSlides={data3?.length}
                      visibleSlides={1}
                      autoPlay={true}
                      showDots={false}
                      showArrow={false}
                    >
                      {data3.map((item: any, ind: any) => (
                        <a
                          href={item?.image_url}
                          target="_blank"
                          key={ind}
                          style={{
                            cursor: "pointer",
                          }}
                        >
                          <img
                            style={{ maxWidth: "100%" }}
                            key={ind}
                            src={
                              item ? item?.image : "/assets/images/poster2.png"
                            }
                          />
                        </a>
                      ))}
                    </Carousel>
                  </Typography>
                </Grid>

                <Grid item lg={3} md={4} sm={6} xs={6}>
                  <Typography>
                    <a
                      href={data2[0]?.image_url}
                      style={{
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src={
                          data2 ? data2[0]?.image : "/assets/images/poster2.png"
                        }
                        style={{ maxWidth: "100%" }}
                      />
                    </a>
                  </Typography>
                </Grid>

                <Grid item lg={3} md={4} sm={6} xs={6}>
                  <Typography>
                    <a
                      href={data2[1]?.image_url}
                      style={{
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src={
                          data2 ? data2[1]?.image : "/assets/images/poster2.png"
                        }
                        style={{ maxWidth: "100%" }}
                      />
                    </a>
                  </Typography>
                </Grid>

                <Grid item lg={3} md={4} sm={6} xs={6}>
                  <Typography className="bannerImg">
                    <div className="compareitem" style={{ maxWidth: "100%" }}>
                      <Compare>
                        <Paragraph
                          fontSize={14}
                          paddingBottom="2px"
                          fontWeight={800}
                        >
                          Compare Products
                        </Paragraph>
                        <Paragraph
                          className="chooseComp"
                          fontSize={12}
                          fontWeight={400}
                          paddingBottom="2px"
                        >
                          Choose Two Products to Compare
                        </Paragraph>

                        <StyledSearchBox>
                          <div
                            style={{
                              alignItems: "center",
                              textAlign: "center",
                              marginLeft: "10%",
                              marginBottom: "2px",
                              width: "80%",
                            }}
                          >
                            {compares.length > 0 ? (
                              <AsyncSelect
                                value={option1}
                                onChange={(e) => setOption1(e)}
                                placeholder="Search & Select "
                                cacheOptions
                                loadOptions={loadOptions}
                                defaultOptions
                                components={{
                                  IndicatorSeparator: null,
                                  DropdownIndicator: null,
                                  IndicatorsContainer: SearchIcon,
                                }}
                                styles={customStyles}
                              />
                            ) : (
                              <CenteredDiv>
                                <Spinner />
                              </CenteredDiv>
                            )}
                          </div>
                        </StyledSearchBox>
                        <StyledSearchBox>
                          <div
                            style={{
                              alignItems: "center",
                              textAlign: "center",
                              marginLeft: "10%",
                              marginBottom: "-4px",
                              width: "80%",
                            }}
                          >
                            {compares.length > 0 ? (
                              <AsyncSelect
                                value={option2}
                                onChange={(e) => setOption2(e)}
                                placeholder="Search & Select  "
                                cacheOptions
                                loadOptions={loadOptions}
                                defaultOptions
                                components={{
                                  IndicatorSeparator: null,
                                  DropdownIndicator: null,
                                  IndicatorsContainer: SearchIcon,
                                }}
                                styles={customStyles}
                              />
                            ) : (
                              <CenteredDiv>
                                <Spinner />
                              </CenteredDiv>
                            )}
                          </div>
                        </StyledSearchBox>
                        <CompareButton onClick={compareHandler}>
                          View Comparison
                        </CompareButton>
                      </Compare>
                    </div>
                  </Typography>
                </Grid>
              </Grid>
            </Typography>

            {/* < >
              <Typography className="banner4"   >
                <Typography
                className="banner5"
                 >
                  <Typography width="32%"  className="bannerImg" >

                  <Carousel
                   totalSlides={data3?.length}
                      visibleSlides={1}
                       autoPlay={true}
                        showDots={false}

                        showArrow={false}
                     >
                      {data3.map((item: any, ind: any) => (
                        <img
                        key={ind}
                      src={item? item?.image : "/assets/images/poster2.png"}
                      style={{  maxWidth: "100%" }}
                    />
                      ))}
                    </Carousel>
                     
                  </Typography>
                  <Typography width="32%" className="bannerImg">
                    <img
                      src={data2 ? data2[0]?.image : "/assets/images/poster2.png"}
                      style={{ maxWidth: "100%", }}
                    />
                  </Typography>
                  <Typography width="32%" className="bannerImg">
                    <img
                      src={data2 ? data2[1]?.image : "/assets/images/poster2.png"}
                      style={{  maxWidth: "100%",  }}
                    />
                  </Typography>
                  <Typography  className="bannerImg">
                  <div className="compareitem"   style={{ width: "200px", lineHeight: "1" }}>
                    <Compare   >
                      <Paragraph fontSize={14} fontWeight={800} paddingTop="4px" paddingBottom="2px">
                        Compare Products
                      </Paragraph>
                      <Paragraph fontSize={12} fontWeight={400} paddingBottom="6px" >
                      Choose Two Products to Compare
                      </Paragraph>
                      
                  
                      <StyledSearchBox>
                        
                        <div
                          style={{
                            alignItems: "center",
                            textAlign: "center",
                            marginLeft: "10%",
                            marginBottom: "0.5px",
                            width: "80%",
                            
                          }}
                        >
                          {compares.length > 0 ? (
                          
                            <AsyncSelect
                            value={option1}
                            onChange={(e) => setOption1(e)}
                             placeholder="Search and Select "
                            cacheOptions
                            loadOptions={loadOptions}
                            defaultOptions
                            components={{
                              IndicatorSeparator: null,
                              DropdownIndicator: null,
                              IndicatorsContainer: SearchIcon,
                            }}  
                            styles={customStyles}
                          />



                           
                            
                          ) : (
                            <CenteredDiv>
                              <Spinner />
                            </CenteredDiv>
                          )}
                        </div>
                        
                      </StyledSearchBox>
                      <StyledSearchBox>
                        
                        <div
                          style={{
                            alignItems: "center",
                            textAlign: "center",
                            marginLeft: "10%",
                            marginBottom: "-5px",
                            width: "80%",
                           }}
                        >
                          {compares.length > 0 ? (


                            <AsyncSelect
                            value={option2}
                            onChange={(e) => setOption2(e)}
                             placeholder="Search and Select "
                            cacheOptions
                            loadOptions={loadOptions}
                            defaultOptions
                            components={{
                              IndicatorSeparator: null,
                              DropdownIndicator: null,
                              IndicatorsContainer: SearchIcon,
                            }}  
                            styles={customStyles}
                            />

                           
                          ) : (
                            <CenteredDiv>
                              <Spinner />
                            </CenteredDiv>
                          )}
                        </div>
                        
                      </StyledSearchBox>
                      <CompareButton onClick={compareHandler}>
                        View Comparison
                      </CompareButton>
                    </Compare>
                  </div>
                  </Typography>
                </Typography>
              </Typography>
            </> */}
          </Container>
        </Box>
      </StyledSection1>
      <br />
    </Fragment>
  );
};

export const CenteredDiv = styled.div`
 display: flex,
 align-items: center,
 justify-content: center,
`;

export const Compare = styled.div`
  background-color: #ffcc3a;
  width: 100%;
  border-radius: 5px;
  text-align: center;
`;
export const CompareButton = styled.button`
  width: 80%;
  font-size: 12px;
  background-color: #f73f00;
  border: none;
  border-radius: 5px;
  padding: 5px;
  color: #ffff;
  margin-bottom: 5px;
  margin-top: 7px;
  cursor: pointer;
  hover-effect: true;

  @media (max-width: 375px) {
    padding: 2px;
  }
`;

export default Section1;
