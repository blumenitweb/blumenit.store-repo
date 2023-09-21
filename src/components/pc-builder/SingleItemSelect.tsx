import React from "react";
import Image from "@component/Image";
import { Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";
import { useDispatch } from "react-redux";
import { setSelected } from "@redux/reducers/pcBuilderReducer";
import { useRouter } from "next/router";

export const SingleItemSelect = ({ item }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  return (
    <div key={item.id.toString()}>
      <Grid style={{ marginTop: "10px" }} container spacing={4}>
        <Grid item lg={10} md={9} xs={8}>
          <Grid container spacing={4}>
            <Grid item lg={1.5} md={2} xs={4}>
              <button className="chooseButton1" style={{ border: "none",padding:"8px" }}>
                <Image
                  src={item.icon}
                  size="35px"
                  style={{
                    color: "#707B9B",
                   }}
                />
              </button>
            </Grid>
            <Grid item lg={10.5} md={9} xs={8}>
              <div
                style={{
                  paddingRight: "40px",
                  borderRight: "1px solid lightGray",
                }}
              >
                <Paragraph>{item.title}</Paragraph>
                <Paragraph borderBottom="10px solid #E2E5EC"></Paragraph>
              </div>
            </Grid>
          </Grid>
        </Grid>
        <Grid item lg={2} md={3} xs={4}>
          <a
            onClick={() => {
              dispatch(setSelected(item));
              router.push(
                `/pc-builder/add?id=${item.id}&type=${item.type}&page=1`
              );
            }}
          >
            <Paragraph
              className="chooseButton"
              color="#234A9B"
              padding={2}
              borderRadius={4}
              textAlign="center"
              border="2px solid #234A9B"
            >
              Choose
            </Paragraph>
          </a>
        </Grid>
      </Grid>
      <Paragraph padding={2} borderBottom="1px solid #E2E5EC"></Paragraph>
    </div>
  );
};
