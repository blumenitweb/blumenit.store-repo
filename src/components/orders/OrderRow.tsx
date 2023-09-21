// import { format } from "date-fns";
import Link from "next/link";
import React from "react";
import Box from "../Box";
import IconButton from "../buttons/IconButton";
import { Chip } from "../Chip";
import Hidden from "../hidden/Hidden";
import Icon from "../icon/Icon";
import TableRow from "../TableRow";
import Typography, { H5, Small } from "../Typography";

export interface OrderRowProps {
  item: {
    id: any;
    order_status: string;
    order_date: string | Date;
    total_price: number;
  };
}


const OrderRow: React.FC<any> = ({ item }) => {
  const getColor = (order_status) => {
    switch (order_status) {
      case "PENDING":
        return "secondary";
      case "CONFIRMED":
        return "secondary";
      case "PICKED-UP":
        return "secondary";
      case "DELIVERED":
        return "success";
      case "RETURN":
        return "error";
      case "CANCEL":
        return "error";
      default:
        return "";
    }
  };

  return (
    <Link href={`/orders/${item.id}?id=${item.id}`}>
      <TableRow as="a" href={`/orders/${item.id}?id=${item.id}`} my="1rem" padding="6px 18px">
        <H5 m="6px" textAlign="left">
          {item.id}
        </H5>
        <Box m="6px">
          
            {item?.order_status==="PICKED-UP" ?(<Chip p="0.25rem 1rem" bg="#F0F2A4"> <Small color="#848804">{item.order_status}</Small></Chip>) : (<Chip p="0.25rem 1rem" bg={`${getColor(item.order_status)}.light`}><Small color={`${getColor(item.order_status)}.main`}>{item.order_status}</Small></Chip>)}
          
        </Box>
        <Typography className="flex-grow pre" m="6px" textAlign="left">
          {/* {format(new Date(item.order_date), "DD-MM-YYYY")} */}
          {item.order_date}
        </Typography>
        <Typography m="6px" textAlign="left">
          AED {item.total_price.toFixed(2)}
        </Typography>

        <Hidden flex="0 0 0 !important" down={769}>
          <Typography textAlign="center" color="text.muted">
            <IconButton size="small">
              <Icon variant="small" defaultcolor="currentColor">
                arrow-right
              </Icon>
            </IconButton>
          </Typography>
        </Hidden>
      </TableRow>
    </Link>
  );
};

export default OrderRow;
