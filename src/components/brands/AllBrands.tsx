import React from "react";
import Container from "@component/Container";
import { H2, Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";

import Card from "@component/Card";

import Typography from "@component/Typography";
// import { ToastContainer } from "react-toastify";


import Link from "next/link";

const AllBrands: React.FC<any> = (data) => {
  const brandlist = data?.data;
  //capitalize first letter
  brandlist.map((item) => {
    item.title = item.title.charAt(0).toUpperCase() + item.title.slice(1);
  });
  
  const other = brandlist.filter((item) => {
    return (
      item.title.charAt(0) !== "A" &&    
      item.title.charAt(0) !== "B" &&
      item.title.charAt(0) !== "C" &&
      item.title.charAt(0) !== "D" &&
      item.title.charAt(0) !== "E" &&
      item.title.charAt(0) !== "F" &&
      item.title.charAt(0) !== "G" &&
      item.title.charAt(0) !== "H" &&
      item.title.charAt(0) !== "I" &&
      item.title.charAt(0) !== "J" &&
      item.title.charAt(0) !== "K" &&
      item.title.charAt(0) !== "L" &&
      item.title.charAt(0) !== "M" &&
      item.title.charAt(0) !== "N" &&
      item.title.charAt(0) !== "O" &&
      item.title.charAt(0) !== "P" &&
      item.title.charAt(0) !== "Q" &&
      item.title.charAt(0) !== "R" &&
      item.title.charAt(0) !== "S" &&
      item.title.charAt(0) !== "T" &&
      item.title.charAt(0) !== "U" &&
      item.title.charAt(0) !== "V" &&
      item.title.charAt(0) !== "W" &&
      item.title.charAt(0) !== "X" &&
      item.title.charAt(0) !== "Y" &&
      item.title.charAt(0) !== "Z"
    );
  });

  const brandlist1 = brandlist.filter((item) => {
    return (
      item.title.charAt(0) === "A" ||
      item.title.charAt(0) === "B" ||
      item.title.charAt(0) === "C" ||
      item.title.charAt(0) === "D" ||
      item.title.charAt(0) === "E" ||
      item.title.charAt(0) === "F" ||
      item.title.charAt(0) === "G" ||
      item.title.charAt(0) === "H" ||
      item.title.charAt(0) === "I" ||
      item.title.charAt(0) === "J" ||
      item.title.charAt(0) === "K" ||
      item.title.charAt(0) === "L" ||
      item.title.charAt(0) === "M" ||
      item.title.charAt(0) === "N" ||
      item.title.charAt(0) === "O" ||
      item.title.charAt(0) === "P" ||
      item.title.charAt(0) === "Q" ||
      item.title.charAt(0) === "R" ||
      item.title.charAt(0) === "S" ||
      item.title.charAt(0) === "T" ||
      item.title.charAt(0) === "U" ||
      item.title.charAt(0) === "V" ||
      item.title.charAt(0) === "W" ||
      item.title.charAt(0) === "X" ||
      item.title.charAt(0) === "Y" ||
      item.title.charAt(0) === "Z"
    );
  });

  const firstLetter = brandlist1.map((item) => item.title.charAt(0));
  const uniqueLetter = [...new Set(firstLetter)];
  const sortedLetter = uniqueLetter.sort();
  const finalsortedBrand = sortedLetter.map((item: any) => {
    return {
      id: `id${item}`,
      letter: item,
      brand: brandlist.filter((brand) => brand.title.charAt(0) === item),
    };
  });

  
 
  return (
    <>
      <link rel="stylesheet" type="text/css" href="../css/style.css" />
      <Container mb={5} >
        {/* <ToastContainer containerId="cuponmessage" draggable={false} /> */}
        <Typography
            className="custom-brands"
            style={{
            backgroundRepeat: "no-repeat",
            borderRadius: "3px",
            marginTop: "-20px",
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
            textAlign: "center",
          }}

        >
          <Paragraph padding="17%" textAlign="center" color="#ffff" fontWeight={800} fontSize={40}> </Paragraph>

        </Typography>

        <Typography mt={3} style={{ display: "flex", justifyContent: "space-between" }}>
          <H2>Find Your Favorite Brand</H2>


          <Typography>
            <Typography display="flex">
            </Typography>
          </Typography>

        </Typography>
        <Card mt={2}>
          <Typography p={3}>
            <Grid container width="100%" spacing={6}>
              <Typography m={2} fontSize="16px">
                Brands Index :
              </Typography>

              {finalsortedBrand?.map((item, ind) => (
                <Grid item lg={0.4} md={0.8} sm={1.3} xs={1.6}>
                  <a href={`#${item.id}`}>
                    <Typography key={ind} width="30PX" textAlign="center" borderRadius="12px" border="1px solid lightgray" fontSize="16px">
                      {item?.letter}
                    </Typography>
                  </a>


                </Grid>
              ))}
            </Grid>
          </Typography>
        </Card>

        {other?.length > 0 && (
          <>
            <Card>
              <Typography>
                <H2 m={3}>0 - 9</H2>
                <Paragraph style={{ borderBottom: "1px solid lightgray" }}></Paragraph>
                <Typography m={3}>


                  <Grid container width="100%" spacing={6}>
                    {other?.map((item) => (
                      <Grid item lg={2} md={2.39} sm={4} xs={4}>
                        <Link href={`/brands/brands-adata?id=${item?.id}&page=1`}>
                          <a>
                            <Card
                              display="block"
                              textAlign="center"
                              backgroundColor="#F3F3F3"
                              alignItems="center"
                              p="0.75rem"
                              boxShadow="small"
                              height="111px"
                              width="168px"
                              borderRadius={5}
                              hoverEffect
                            >
                              {/* <StyledImage
                      src={item.icon}
                      alt="fashion"
                      height="52px"
                      width="52px"
                      objectFit="contain"
                    /> */}
                              <img
                                // style={{ marginTop: "25px" }}
                                src={item.logo}
                                alt="fashion"
                                width="100%"
                                height="100%"


                              />

                            </Card>
                            <Typography textAlign="center" fontWeight="600" fontSize="16px">
                              {item.title}
                            </Typography>
                          </a>
                        </Link>
                      </Grid>
                    ))}
                  </Grid>

                </Typography>
              </Typography>


            </Card>

          </>
        )}

        {finalsortedBrand?.map((item) => (
          <Card id={`${item.id}`}>

            <Typography>

              <>
                <H2 m={3}>{item?.letter}</H2>
                <Paragraph style={{ borderBottom: "1px solid lightgray" }}></Paragraph>
                <Typography m={3}>


                  <Grid container spacing={6}>
                    {item?.brand?.map((item1) => (
                      <Grid   item lg={2} md={2.39} sm={4} xs={4}>
                        <Link href={`/brands/brands-adata?id=${item1?.id}&page=1`}>
                          <a>
                            <Card
                              display="block"
                              textAlign="center"
                              backgroundColor="#F3F3F3"
                              alignItems="center"
                              p="0.75rem"
                              boxShadow="small"
                              height="111px"
                              width="168px"
                              borderRadius={5}

                               hoverEffect
                            >
                              {/* <StyledImage
                        src={item.icon}
                        alt="fashion"
                        height="52px"
                        width="52px"
                        objectFit="contain"
                      /> */}
                              <img
                                // style={{ objectFit: "contain"}}
                                src={item1.logo}
                                alt="fashion"
                                width="100%"
                                height="100%"

                              />

                            </Card>
                            {/*<Typography textAlign="center" fontWeight="600" fontSize="16px">
                              {item1.title}
                            </Typography>*/}
                          </a>
                        </Link>
                      </Grid>
                    ))}
                  </Grid>

                </Typography>
              </>
            </Typography>


          </Card>
        ))}
      </Container>
    </>
  );
};



export default AllBrands;
