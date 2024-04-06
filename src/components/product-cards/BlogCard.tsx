import Link from "next/link";
import React from "react";
import FlexBox from "@component/FlexBox";
import Card from "../Card";
import Icon from "../icon/Icon";
import Button from "@component/buttons/Button";
import { StyledBlogCard } from "./ProductCardStyle";
import Typography, { H3, Paragraph, Small } from "@component/Typography";
import styled from "styled-components";

const BlogCard: React.FC<any> = (item) => {
  return (
      <Link href={`/blogs/detail?slug=${item?.slug}`}>
        <StyledBlogCard>
          <Card className="blog-card-box">
            <FlexBox
                style={{
                  backgroundImage: `url(${item?.banner && item?.banner})`,
                  backgroundRepeat: "no-repeat",
                  borderRadius: "6px",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "280px",
                  cursor: "pointer",
                }}
            ></FlexBox>
            <Typography mb={4}>
              <FlexBox m="10px" justifyContent="space-between">
                {item?.created_by_email && (
                    <Typography display="flex">
                      <Icon mt={1} size="25px">
                        user
                      </Icon>
                      <Small mt={2} fontSize={13} ml={1}>
                        {/* {item?.created_by_email}{" "} */}
                        Blumenit Team
                      </Small>
                    </Typography>
                )}
                <Typography m="10px" mt={2} display="flex">
                  <Icon size="14px">eye</Icon>
                  <Small fontSize={13} ml={1}>
                    View : {`${item?.view_count}`}{" "}
                  </Small>
                </Typography>
              </FlexBox>
              <Typography m="10px" mt={2} display="flex">
                <Icon size="14px">calender</Icon>
                <Small fontSize={13} ml={1}>
                  {" "}
                  {item?.created_at}{" "}
                </Small>
              </Typography>
              <BlogTitle className="blog-title">
                <H3 color="#000000">{item?.title && item?.title}</H3>
              </BlogTitle>
              <Paragraph mt={2} borderBottom="1px solid #DCDCDC"></Paragraph>
              <Typography style={{ display: "flex", justifyContent: "center" }}>
                <Link href={`/blogs/detail?slug=${item?.slug}`}>
                  <Button
                      mt={3}
                      className="blog-btn"
                  >
                    {" "}
                    Read More{" "}
                  </Button>
                </Link>
              </Typography>
            </Typography>
          </Card>
        </StyledBlogCard>
      </Link>
  );
};

BlogCard.defaultProps = {
  id: "324321",
  title:
      "lLExar 512gb Micro Sd Card.<br />(32Gb/56gb/128gb)SDXC/SDHC Flash Memory Card",
  imgUrl: "/assets/images/products/macbook.png",
  off: 50,
  price: 450,
  rating: 0,
};

export const BlogTitle = styled.div`
  height: 60px;
  margin: 10px;

  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export default BlogCard;
