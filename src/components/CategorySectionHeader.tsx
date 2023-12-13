import Link from "next/link";
import React from "react";
import FlexBox from "./FlexBox";
import Icon from "./icon/Icon";
import { H2, SemiSpan } from "./Typography";
import styled from "styled-components";
export interface CategorySectionHeaderProps {
  title?: string;
  seeMoreLink?: string;
  iconName?: string;
}

const CategorySectionHeader: React.FC<CategorySectionHeaderProps> = ({
  title,
  seeMoreLink,
  iconName,
}) => {
  return (
    <FlexBox justifyContent="space-between" alignItems="center" mb="1.5rem">
      <FlexBox alignItems="center">
        {iconName && (
          <Icon defaultcolor="auto" mr="0.5rem">
            {iconName}
          </Icon>
        )}
        <h1
          style={{
            lineHeight: "1px",
            fontSize: "25px",
            fontFamily: "montserrat",
            fontWeight: "bold",
          }}
          className="featureHEader"
        >
          {title}
        </h1>
      </FlexBox>
      {seeMoreLink && (
        <Link href={seeMoreLink}>
          <a>
            <TitleHead>
              <SemiSpan style={{ color: "red" }} mr={3}>
                {" "}
                All
              </SemiSpan>
              <h1
                style={{
                  fontSize: "25px",
                  fontWeight: 500,
                  marginBottom: 0,
                  marginTop: 0,
                  marginRight: 3,
                }}
              >
                Laptop
              </h1>

              <h1
                style={{
                  fontSize: "25px",
                  fontWeight: 500,
                  marginBottom: 0,
                  marginTop: 0,
                  marginRight: 3,
                }}
              >
                Processor (CPU)
              </h1>

              <SemiSpan mr={3}>Graphics Card</SemiSpan>

              <SemiSpan mr={3}>SSD</SemiSpan>
              <SemiSpan mr={3}>Monitor</SemiSpan>
              <SemiSpan mr={3}>Camera</SemiSpan>
              <SemiSpan mr={3}>Power Supply</SemiSpan>
            </TitleHead>
          </a>
        </Link>
      )}
    </FlexBox>
  );
};

export const TitleHead = styled.div`
  align-items: center;
  margin-left: 10px;
  width: 600px;
`;

export default CategorySectionHeader;
