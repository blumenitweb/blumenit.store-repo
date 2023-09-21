import OrderListPagination from "@component/pagination/OrderListPagination";
import React from "react";
import FlexBox from "../FlexBox";
import Hidden from "../hidden/Hidden";
import DashboardPageHeader from "../layout/DashboardPageHeader";
import TableRow from "../TableRow";
import { H5 } from "../Typography";
import OrderRow from "./OrderRow";

export interface CustomerOrderListProps { }

const CustomerOrderList: React.FC<any> = (orderList) => {
  console.log(orderList);
  const orderList1 = orderList.orderList;
  var pagecount = Math.ceil(orderList1.count / 10);
  return (
    <div>
      <DashboardPageHeader title="My Orders" iconName="bag_filled" />

      {orderList1?.results?.length > 0 ? (
        <>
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
              <H5 flex="0 0 0 !important" color="text.muted" px="22px" my="0px">
                &nbsp;
              </H5>
            </TableRow>
          </Hidden>
          {orderList1?.results?.map((item, ind) => (
            <OrderRow item={item} key={ind} />
          ))}
          <FlexBox justifyContent="center" mt="2.5rem">
            <OrderListPagination pageCount={pagecount} orderList1={orderList1} />
          </FlexBox>
        </>
      ) : (
        <FlexBox
          alignItems="center"
          justifyContent="center"
          height="100%"
          flexDirection="column"
        >
          <H5 mt="1rem" mb="0.5rem" color="text.muted">
            No orders found
          </H5>
          <p color="text.muted">
            Looks like you haven't made any orders yet.
          </p>
        </FlexBox>
      )}
    </div>
  );
};

export default CustomerOrderList;

