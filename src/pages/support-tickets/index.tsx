import Button from "@component/buttons/Button";
import IconButton from "@component/buttons/IconButton";
import { Chip } from "@component/Chip";
import FlexBox from "@component/FlexBox";
import Hidden from "@component/hidden/Hidden";
import Icon from "@component/icon/Icon";
import DashboardLayout from "@component/layout/CustomerDashboardLayout";
import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import SupportTicketPagination from "@component/pagination/SupportTicketPagination";
import TableRow from "@component/TableRow";
import Typography, { SemiSpan, Small } from "@component/Typography";
// import { format } from "date-fns";
// import { result } from "lodash";
import Link from "next/link";
import { API_BASE_URL } from "pages/api/hello";
import React, { useEffect, useState } from "react";
import { useAppSelector } from "@redux/hooks";
import { useRouter } from "next/router";
import Spinner from "@component/Spinner";
import { toast } from "react-toastify";
import { logoutAction } from "@redux/reducers/authReducer";
import { useDispatch } from "react-redux";

const TicketList = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [supportTicketList, setSupportTicketList] = useState<any>();
  const [loading, setLoading] = useState(false);
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  var page = window.location.href.split("page=")[1] || 1;

  const getSupportTicketList = async () => {
    try {
      setLoading(true);
      const data = await fetch(`${API_BASE_URL}/support-ticket/customer-ticket-list/?page=${page}`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
      if (data.status === 401) {
        toast.error("Your session has expired. Please login again");
        setTimeout(() => {
          dispatch(logoutAction());
          router.push("/login");
        }
        , 2000);
      }
      
    
      const data1 = await data.json();
      setSupportTicketList(data1);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
    
  };

  useEffect(() => {
    if(isLoggedIn){
      getSupportTicketList();
    }else{
      router.push("/login");
    }
  }, [isLoggedIn]);

  return (
    <>
    {loading ? (
      <div>
      {/* <DashboardPageHeader title="Support Ticket" iconName="support" /> */}
      <DashboardPageHeader
        iconName="support"
        title="Support Ticket"
        button={
          <Link href="/support-tickets/create">
            <Button color="primary" bg="primary.light" px="2rem">
              Create Support Ticket
            </Button>
          </Link>
        }
      />
      <Spinner style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
    
      }}/>
      </div>
    ) : supportTicketList && supportTicketList?.results ? (
      <div>
      {/* <DashboardPageHeader title="Support Ticket" iconName="support" /> */}
      <DashboardPageHeader
        iconName="support"
        title="Support Ticket"
        button={
          <Link href="/support-tickets/create">
            <Button color="primary" bg="primary.light" px="2rem">
              Create Support Ticket
            </Button>
          </Link>
        }
      />

      {supportTicketList && supportTicketList?.results.map((item) => (
        <Link href={`/support-tickets/${item?.id}`} key={item.id}>
          <TableRow
            as="a"
            href={`/support-tickets/${item?.id}`}
            my="1rem"
            padding="15px 24px"
          >
            <div>
              <span>{item.ticket_subject}</span>
              <FlexBox alignItems="center" flexWrap="wrap" pt="0.5rem" m="-6px">
                <Chip p="0.25rem 1rem" bg="primary.light" m="6px">
                  <Small color="primary.main">{item.status}</Small>
                </Chip>
                <Chip p="0.25rem 1rem" bg="success.light" m="6px">
                  <Small color="success.main">Open</Small>
                </Chip>
                <SemiSpan className="pre" m="6px">
                  {/* {format(new Date(`${item.created_at}`), "MMM dd, yyyy")} */}
                  {item.created_at}
                </SemiSpan>
                {/* <SemiSpan m="6px">Website Problem</SemiSpan> */}
              </FlexBox>
            </div>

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
      ))}

      <FlexBox justifyContent="center" mt="2.5rem">
        <SupportTicketPagination
          pageCount={supportTicketList?.count && Math.ceil(supportTicketList?.count / 10)}
          supportTicketList1={supportTicketList?.results && supportTicketList?.results}
        />
      </FlexBox>
    </div>
    ) : (
      <>
      <div>
      {/* <DashboardPageHeader title="Support Ticket" iconName="support" /> */}
      <DashboardPageHeader
        iconName="support"
        title="Support Ticket"
        button={
          <Link href="/support-tickets/create">
            <Button color="primary" bg="primary.light" px="2rem">
              Create Support Ticket
            </Button>
          </Link>
        }
      />
      </div>
      No Ticket Found
      </>
    )}
    </>
  );
};

TicketList.layout = DashboardLayout;

export default TicketList;
