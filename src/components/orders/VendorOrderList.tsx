import React, { Fragment } from "react";
import FlexBox from "../FlexBox";
import Hidden from "../hidden/Hidden";
import Pagination from "../pagination/Pagination";
import TableRow from "../TableRow";
import { H5 } from "../Typography";
import OrderRow from "./OrderRow";

export interface VendorOrderListProps {}

const VendorOrderList: React.FC<any> = () => {
  return (
    <Fragment>
      <Hidden down={769}>
        <TableRow padding="0px 18px" boxShadow="none" bg="none">
          <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
          Order Id
          </H5>
          <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
            Status
          </H5>
          <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
            Date purchased
          </H5>
          <H5 color="text.muted" my="0px" mx="6px" textAlign="left">
            Total
          </H5>
          <H5
            flex="0 0 0 !important"
            color="text.muted"
            px="22px"
            my="0px"
          ></H5>
        </TableRow>
      </Hidden>

      {orderList.map((item, ind) => (
        <OrderRow item={item} key={ind} />
      ))}

      <FlexBox justifyContent="center" mt="2.5rem">
        <Pagination
          pageCount={5}
          onChange={(data) => {
            console.log(data.selected);
          }}
        />
      </FlexBox>
    </Fragment>
  );
};

const orderList = [
  {
    id: "1050017AS",
    status: "Pending",
    order_date: new Date(),
    total_price: 350,
    // href: "/vendor/orders/5452423",
  },
  {
    id: "1050017AS",
    order_status: "Processing",
    order_date: new Date(),
    total_price: 500,
    // href: "/vendor/orders/5452423",
  },
  {
    id: "1050017AS",
    order_status: "Delivered",
    order_date: "2020/12/23",
    total_price: 700,
    // href: "/vendor/orders/5452423",
  },
  {
    id: "1050017AS",
    order_status: "Delivered",
    order_date: "2020/12/23",
    total_price: 700,
    // href: "/vendor/orders/5452423",
  },
  {
    id: "1050017AS",
    order_status: "Cancelled",
    order_date: "2020/12/15",
    total_price: 300,
    // // href: "/vendor/orders/5452423",
  },
];

export default VendorOrderList;
