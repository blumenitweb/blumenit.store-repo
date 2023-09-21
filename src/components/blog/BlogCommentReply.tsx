import React from "react";
import { BlogReviews } from "@redux/types/apiProps";
import { getDateDifference } from "../../utils/utils";
// import Avatar from "../avatar/Avatar";
import Box from "../Box";
import FlexBox from "../FlexBox";
import Rating from "../rating/Rating";
import { H5, H6, Paragraph, SemiSpan } from "../Typography";

export interface ProductCommentProps {
  name;
  imgUrl: string;
  rating: number;
  date: string;
  comment: string;
}

const BlogCommentReply: React.FC<BlogReviews> = ({ ...item }) => {

  return (
    <Box mb="20px" maxWidth="600px">
      <FlexBox alignItems="center">
        <Box ml="1rem">
          <H5 mb="4px">{item.reviewer_name}</H5>
          <FlexBox alignItems="center">
            <Rating value={item.rating_number} color="warn" readonly />
            <H6 mx="10px">{item.rating_number}</H6>
            <SemiSpan>{getDateDifference(item.created_at)}</SemiSpan>
          </FlexBox>

          <Paragraph color="gray.700">{item.review_text}</Paragraph>
          <br />
        </Box>
      </FlexBox>

      {item?.replies && (
        <>
          {item?.replies?.map((item, ind) => (
            <FlexBox
              borderRadius={3}
              py={2}
              mt={3}
              style={{ backgroundColor: "#f8f8f8" }}
              ml="10%"
              key={ind}
              alignItems="center"
            >
              {/* <Avatar src={item.user.avatar && (item.user.avatar)} /> */}
              <Box ml="1rem">
                <H5 mb="4px">Blumen IT</H5>
                <FlexBox alignItems="center">
                  <Paragraph>{item?.review_text}</Paragraph>
                  <br />
                </FlexBox>
                <SemiSpan fontSize={10}>
                  {getDateDifference(item?.created_at)}
                </SemiSpan>

                <br />
              </Box>
            </FlexBox>
          ))}
        </>
      )}
    </Box>
  );
};

export default BlogCommentReply;
