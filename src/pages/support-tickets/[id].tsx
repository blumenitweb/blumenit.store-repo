// import Avatar from "@component/avatar/Avatar";
import Box from "@component/Box";
import Button from "@component/buttons/Button";
import Divider from "@component/Divider";
import FlexBox from "@component/FlexBox";
import DashboardLayout from "@component/layout/CustomerDashboardLayout";
import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import TextArea from "@component/textarea/TextArea";
import { H5, SemiSpan } from "@component/Typography";
import Link from "next/link";
import { API_BASE_URL } from "pages/api/hello";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAppSelector } from "@redux/hooks";
import { toast } from "react-toastify";
import { logoutAction } from "@redux/reducers/authReducer";
import { useDispatch } from "react-redux";

const PaymentMethodEditor = () => {
  const [supportTicketDetails, setSupportTicketDetails] = useState<any>();
  var ticketId = window.location.href.split("support-tickets/")[1];
  const router = useRouter();
  const dispatch = useDispatch();
  const [checkRequired, setCheckRequired] = useState(false);
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const [reply, setReply] = useState<any>("");
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }

  const handleFormSubmit = async () => {
    if (reply == "") {
      setCheckRequired(true);
    } else {
      setCheckRequired(false);
    try {
        const data = await fetch(`${API_BASE_URL}/support-ticket/customer-ticket-reply/`, {
          method: "POST",
          headers: {
            "Content-type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ticket: ticketId,
            conversation_text: reply,
          }),
        });
        const data1 = await data.json();
        console.log(data1);
        router.reload();
    } catch (error) {
      console.log(error);
    }
  };
  };
  useEffect(() => {
    if(!isLoggedIn){
      router.push("/login");
    }else{
      if (ticketId) {
        const getSupportTicketDetails = async () => {
          try {
            const data = await fetch(
              `${API_BASE_URL}/support-ticket/customer-ticket-details/${ticketId}`,
              {
                method: "GET",
                headers: {
                  "Content-type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
              }
            );
            if (data.status === 401) {
              toast.error("Your session has expired. Please login again");
              setTimeout(() => {
                dispatch(logoutAction());
                router.push("/login");
              }
              , 2000);
            }
            const data1 = await data.json();
            setSupportTicketDetails(data1);
          } catch (error) {
            console.log(error);
          }
        };
        getSupportTicketDetails();
      } else {
        router.back();
      }
    }
  }, [isLoggedIn]);

  return (
    <div>
      <DashboardPageHeader
        iconName="support"
        title="Support Ticket"
        button={
          <Link href="/support-tickets">
            <Button color="primary" bg="primary.light" px="2rem">
              Back to Support Ticket
            </Button>
          </Link>
        }
      />

      {supportTicketDetails && supportTicketDetails[0]?.ticket_conversation && (
        <>
          {supportTicketDetails[0]?.ticket_conversation.map((item, ind) => (
            <FlexBox mb="30px" key={ind}>
              {/* <Avatar src={item.imgUrl} mr="1rem" /> */}
              <Box>
                <H5 fontWeight="600" mt="0px" mb="0px">
                  {item.user_name}
                </H5>
                <SemiSpan>
                  {/* {format(new Date(item.date), "hh:mm:a | dd MMM yyyy")} */}
                  {item.created_at}
                </SemiSpan>
                <Box borderRadius="10px" bg="gray.200" p="1rem" mt="1rem">
                  {item.conversation_text}
                </Box>
              </Box>
            </FlexBox>
          ))}
        </>

      )}
      {supportTicketDetails && supportTicketDetails[1]?.ticket_conversation && (
        <>
          {supportTicketDetails[1]?.ticket_conversation.map((item, ind) => (
            <FlexBox mb="30px" key={ind}>
              {/* <Avatar src={item.imgUrl} mr="1rem" /> */}
              <Box>
                <H5 fontWeight="600" mt="0px" mb="0px">
                  {item.user_name}
                </H5>
                <SemiSpan>
                  {/* {format(new Date(item.date), "hh:mm:a | dd MMM yyyy")} */}
                  {item.created_at}
                </SemiSpan>
                <Box borderRadius="10px" bg="gray.200" p="1rem" mt="1rem">
                  {item.conversation_text}
                </Box>
              </Box>
            </FlexBox>
          ))}
        </>

      )}


      <Divider mb="2rem" bg="gray.300" />

      <TextArea
        placeholder="Write your message here..."
        rows={8}
        borderRadius={8}
        fullwidth
        mb="1.5rem"
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        required
      />
      {checkRequired && (
        <span className="error" style={{
          color: "red",
        }}>
          This field is required
        </span>
      )}

      <Button
        variant="contained"
        color="primary"
        ml="auto"
        onClick={handleFormSubmit}
      >
        Post message
      </Button>
    </div>
  );
};

PaymentMethodEditor.layout = DashboardLayout;

export default PaymentMethodEditor;
