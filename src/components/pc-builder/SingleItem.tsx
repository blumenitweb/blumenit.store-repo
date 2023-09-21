import React from "react";
import FlexBox from "@component/FlexBox";
import Icon from "@component/icon/Icon";
import Image from "@component/Image";
import { Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";
import { SemiSpan } from "@component/Typography";
import { useDispatch } from "react-redux";
import {
  removeItemToPcBuilder,
  setSelected,
} from "@redux/reducers/pcBuilderReducer";
import { useRouter } from "next/router";

export const SingleItem = ({ item }) => {
  const product = item.item;
  const router = useRouter();
  const dispatch = useDispatch();
  return (
    <div key={item.id.toString()}>
      <Grid style={{ marginTop: "10px" }} container spacing={4}>
        <Grid item lg={10} md={10} sm={9}>
          <Grid container spacing={4}>
            <Grid item lg={1.5} md={2} sm={3}>
              <Image
                size="50px"
                style={{
                  color: "#707B9B",
                  marginLeft: "10px",
                }}
                src={product.imgUrl}
              />
            </Grid>
            <Grid item lg={10.5} md={10} sm={9}>
              <div
                style={{
                  paddingRight: "40px",
                  borderRight: "1px solid lightGray",
                }}
              >
                <Paragraph>{product.name}</Paragraph>
                <FlexBox justifyContent="space-between">
                  <Paragraph width="70%" m={1}>
                    {product.description}
                  </Paragraph>
                  <Paragraph>
                    AED{" "}
                    <SemiSpan color="#000000" fontSize={16} fontWeight={800}>
                      {product.price}
                    </SemiSpan>
                  </Paragraph>
                </FlexBox>
              </div>
            </Grid>
          </Grid>
        </Grid>
        <Grid item lg={2} md={2} sm={3}>
          <FlexBox mt={2} justifyContent="space-around">
            <Icon
              onClick={() => dispatch(removeItemToPcBuilder(item.id))}
              padding={1}
              size="20px"
              style={{
                color: "#DF5A1B",
                backgroundColor: "#FEE5DA",
                borderRadius: "6px",
                marginLeft: "10px",
                cursor: "pointer",
              }}
            >
              delete
            </Icon>

            <Icon
              onClick={() => {
                dispatch(setSelected(item));
                dispatch(removeItemToPcBuilder(item.id));
                router.push(
                  `/pc-builder/add?id=${item.id}&type=${item.type}&page=1`
                );
              }}
              padding={1}
              size="20px"
              style={{
                color: "#DF5A1B",
                backgroundColor: "#FEE5DA",
                borderRadius: "6px",
                marginLeft: "10px",
                cursor: "pointer",
              }}
            >
              choose
            </Icon>
          </FlexBox>
        </Grid>
      </Grid>
      <Paragraph padding={2} borderBottom="1px solid #E2E5EC"></Paragraph>
    </div>
  );
};
