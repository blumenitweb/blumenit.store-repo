import React from "react";
import { H1, H2, H5 } from "@component/Typography";
import Typography from "@component/Typography";
import Grid from "@component/grid/Grid";
import { Paragraph } from "@component/Typography";
import FlexBox from "@component/FlexBox";
import Box from "@component/Box";
import Card from "@component/Card";
import { Small } from "@component/Typography";
import Icon from "@component/icon/Icon";
import Button from "@component/buttons/Button";
import Link from "next/link";
import { useRouter } from "next/router";
import { APP_URL } from "pages/api/hello";
import BlogComment from "./BlogComment";
const BlogDetails: React.FC<any> = (blogDetail) => {
  const blogDetails = blogDetail?.blogDetail;
  const router = useRouter();
  const shareUrl = `${APP_URL}/blogs/detail?${router.query.slug}`;

  return (
    <Typography>
      <FlexBox mt={4}>
        <Box flex="1 1 0" minWidth="0px">
          <Grid container spacing={6}>
            <Grid item lg={7} xl={8.4} sm={12} xs={12}>
              <Card pb={3} className="blog-details">
                <Typography mt="10px">
                  <img
                    width="100%"
                    height="100%"
                    src={blogDetails?.banner}
                    alt=""
                  />
                </Typography>

                <Typography px={3}>
                  <Typography>
                    <H1 color="#000000" m="10px" fontSize="25px">
                      {blogDetails?.title}
                    </H1>

                    <FlexBox m="10px" justifyContent="">
                      {blogDetails?.created_by_email && (
                        <Typography display="flex">
                          <Icon mt={1} size="25px">
                            user
                          </Icon>
                          <Small mt={2} fontSize={13} ml={1}>
                            {blogDetails?.created_by_email}{" "}
                          </Small>
                        </Typography>
                      )}
                      <Typography m="10px" mt={2} display="flex">
                        <Icon size="14px">calender</Icon>
                        <Small fontSize={13} ml={1}>
                          {" "}
                          {blogDetails?.created_at}{" "}
                        </Small>
                      </Typography>
                      <Typography m="9px" display="flex">
                        <Icon size="14px">eye</Icon>
                        <Small fontSize={13} ml={1}>
                          View : {`${blogDetails?.view_count}`}{" "}
                        </Small>
                      </Typography>
                    </FlexBox>
                  </Typography>
                </Typography>

                <FlexBox px={3} m="10px">
                  <Paragraph>Share On:</Paragraph>
                  <a href={`http://www.facebook.com/sharer.php?u=${shareUrl}`}>
                    <Icon mx={2} style={{ color: "white" }} size="30px">
                      fb
                    </Icon>
                  </a>
                  {/* <Icon mx={2} style={{ color: "white" }} size="30px">
                    tw
                  </Icon>
                  <Icon mx={2} style={{ color: "white" }} size="30px">
                    messenger
                  </Icon> */}
                  <a href={`https://api.whatsapp.com/send?text=${shareUrl}`}>
                    <Icon mx={2} style={{ color: "white" }} size="30px">
                      whatapp
                    </Icon>
                  </a>
                </FlexBox>
                <Paragraph
                  m="10px"
                  style={{ borderBottom: "1px solid lightgray" }}
                ></Paragraph>

                <Typography px={3} m="10px">
                  <H5 color="#000000">{blogDetails?.title}</H5>
                  <Paragraph>
                    {/* {blogDetails?.full_description} */}
                    <div
                      dangerouslySetInnerHTML={{
                        __html:
                          blogDetails?.full_description &&
                          blogDetails?.full_description.trim(),
                      }}
                    ></div>
                  </Paragraph>
                </Typography>
              </Card>
            </Grid>

            <Grid item lg={4} xl={3.6} sm={12} xs={12}>
              <Card p={3}>
                <Typography m="10px">
                  <Typography>
                    <H2 color="#000000">Popular Post</H2>
                    {blogDetails?.popular_blog?.map((item: any) => (
                      <>
                        <FlexBox mt={3}>
                          {/*<img
                            width="30%"
                            height="100px"
                            src={item?.thumbnail}
                            alt=""
                          />*/}

                          <H5 ml={2} color="#000000">
                            {item?.title}
                          </H5>
                        </FlexBox>

                        <FlexBox
                          alignItems={"center"}
                          mt={2}
                          justifyContent="space-between"
                        >
                          <FlexBox flexDirection={"column"}>
                            {item?.created_by_email && (
                              <Typography display="flex">
                                <Icon mt={1} size="25px">
                                  user
                                </Icon>
                                <Small mt={2} fontSize={13} ml={1}>
                                  {item?.created_by_email}{" "}
                                </Small>
                              </Typography>
                            )}
                            <Typography
                              my="10px"
                              mr="10px"
                              // mt={2}
                              ml={1}
                              display="flex"
                            >
                              <Icon size="14px">calender</Icon>
                              <Small fontSize={13} mt={-0.5} ml={2}>
                                {item?.created_at}
                              </Small>
                            </Typography>
                          </FlexBox>
                          <Typography display="flex">
                            <Link href={`/blogs/detail?slug=${item?.slug}`}>
                              <Button
                                style={{
                                  color: "#ffff",
                                  fontSize: "14px",
                                  fontWeight: "500",
                                }}
                                bg="#234A9B"
                              >
                                {" "}
                                Read More{" "}
                              </Button>
                            </Link>
                          </Typography>
                        </FlexBox>
                        <Paragraph
                          my={2}
                          style={{ borderBottom: "2px solid lightgray" }}
                        ></Paragraph>
                      </>
                    ))}
                  </Typography>
                </Typography>
              </Card>
            </Grid>
          </Grid>

          <Card mt={4}>
            <BlogComment {...blogDetails} />
          </Card>
        </Box>
      </FlexBox>
    </Typography>
  );
};

export default BlogDetails;
