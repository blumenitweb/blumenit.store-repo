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
        <H2 fontWeight="bold" lineHeight="1">
          {title}
        </H2>
      </FlexBox>
      {seeMoreLink && (
        <Link href={seeMoreLink}>
          <a>
            <TitleHead>
            <SemiSpan style={{color:"red"}} mr={3}> All</SemiSpan>
              <SemiSpan mr={3}>Laptop</SemiSpan>
              <SemiSpan mr={3}>Processor (CPU)</SemiSpan>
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
 align-items:center;
 margin-left:10px;
 width:600px;
`

export default CategorySectionHeader;
