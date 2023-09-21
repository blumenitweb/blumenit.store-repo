import Image from "@component/Image";
import { Paragraph } from "@component/Typography";
import React from "react";
import { useSelector } from "react-redux";
import { selectPcbuilderItems } from "@redux/reducers/pcBuilderReducer";
import styled from "styled-components";

const StyledTable = styled.table`
  width: 100%;
   caption-side: top;
  border: none;
  border-collapse: collapse;
  /* border-collapse: separate; */
  /* border-spacing: 5px 10px; */

  caption-side: bottom;
  /* empty-cell: show | hide;  */
  /* empty-cell is a property of table or the cells themselves */

  /* vertical-align: baseline | sub | super | text-top | 
                text-bottom | middle | top | bottom | 
                <percentage> | <length> */

  /* tbody {
    vertical-align: top;
  }              */
  td,
  th {
    border: 1px solid;
  }
  /* td,
  th {
    border: 1px solid;
  } */

  td {
    padding: 5px 10px;
  }

  tbody tr {
    :nth-of-type(odd) {
      background-color: #efefef;
    }
  }
  thead > tr {
    border: 1px solid;
    background-color: #4caf50;
  }
  caption {
    font-size: 0.9em;
    padding: 5px;
    font-weight: bold;
  }
`;
export default () => {
  const { pcBuilderItems, totalCost } = useSelector(selectPcbuilderItems);
  const headers = ["Component", "Image", "Product Name", "Price"];
  const footers = ["", "", "Total Amount", "Price"];
  return (
    <StyledTable>
      <thead>
        <tr>
          {headers.map((item, index) => (
            <th key={index.toString()}>
              <Paragraph color="white">{item}</Paragraph>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {pcBuilderItems.map((item, index) => (
          <tr key={index}>
            {headers.map((title, index) =>
              title === "Image" ? (
                <td key={index.toString()}>
                  {item?.item && (
                    <StyledImage
                      width="70px"
                      height="70px"
                      p="5px"
                      src={item?.item?.imgUrl}
                    />
                  )}
                </td>
              ) : (
                <td key={index.toString()}>
                  {title === "Product Name"
                    ? item?.item?.name
                    : title === "Price"
                    ? item?.item?.price && "AED " + item?.item?.price
                    : item.title}
                </td>
              )
            )}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          {footers.map((title, index) => (
            <th key={index}>{index == 3 ? "AED " + totalCost : title}</th>
          ))}
        </tr>
      </tfoot>
    </StyledTable>
  );
};

const StyledImage = styled(Image)`
  object-fit: cover;
`;
