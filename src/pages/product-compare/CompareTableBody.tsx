import React from "react";
import Icon from "@component/icon/Icon";
// import Button from "@component/buttons/Button";
import { RatingValue } from "../../utils/data";
import {
  Review,
  TableBody,
  TableData,
  TableRow,
  // TableButton
} from "../../utils/compareStyling";
// import Typography from "@component/Typography";
import { useAppSelector } from "@redux/hooks";
import { compareState } from "@redux/reducers/productReducer";
// import CompareInfo from "./CompareInfo";

const CompareTableBody = () => {
  const CompareproductList = useAppSelector(compareState);

  return (
    <>
    <TableBody>
      {/* <TableRow style={{ height: "40px" }}>
        <TableData>Model</TableData>
        {CompareproductList.map((item) => (
          <TableData>{item.model}</TableData>
        ))}
      </TableRow> */}

      <TableRow>
        <TableData>Brand</TableData>
        {CompareproductList.map((item) => (
          <TableData>{item?.brand?.title} </TableData>
        ))}
      </TableRow>
      <TableRow>
        <TableData>Availability</TableData>
        {CompareproductList.map((item) => (
          <TableData>{item.quantity > 0 ? "IN STOCK" : "OUT OF STOCK"}</TableData>
        ))}
      </TableRow>
      <TableRow>
        <TableData>Rating</TableData>
        {CompareproductList.map((item) => (
          <>
            <TableData>
              {RatingValue.map(() => (
                <div
                  style={{
                    display: "inline-block",
                  }}
                >
                  <Icon mr={1} mt={3} style={{ color: "#FFA62A" }} variant="small">
                    star
                  </Icon>
                </div>
              ))}
              <br />
              <Review>Based On {item.qty} reviews</Review>
            </TableData>

          </>
        ))}
      </TableRow>
      
      

      

    </TableBody>

     {/* <TableBody>
     <TableRow>
        <Typography pt={5} mt={5}> </Typography>
        {CompareproductList.map(() => (
          <TableButton><Button style={{ width: "90%", color: "white", fontSize: "12px", fontWeight: "500" }} bg="#4CAF50">Buy Now</Button></TableButton>
        ))}
      </TableRow>
     </TableBody> */}
    </>
  );
};
export default CompareTableBody;
