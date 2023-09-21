import Box from "@component/Box";
import Button from "@component/buttons/Button";
import { Card1 } from "@component/Card1";
import Grid from "@component/grid/Grid";
import DashboardLayout from "@component/layout/CustomerDashboardLayout";
import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import styled from "@emotion/styled";
import Link from "next/link";
import { API_BASE_URL } from "pages/api/hello";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { useRouter } from "next/router";
import TextArea from "@component/textarea/TextArea";
import axios from "axios";

const CreateSupportTickets = () => {
    const router = useRouter();

    const userInfo = useAppSelector((state: any) => state.auth.userInfo);
    const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
    var token = userInfo?.access_token;
    if (!userInfo?.access_token) {
        token = userInfo?.data?.access_token;
    }
    const [conversationText, setConversationText] = useState("");
    const [checkRequired, setCheckRequired] = useState(false);
    useEffect(() => {
        if (!isLoggedIn) {
            router.push("/login");
        }
    }, [isLoggedIn]);


    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<any>();

    const onSubmit = async (data: any) => {
        if (conversationText == "") {
            setCheckRequired(true);
        }else{
            setCheckRequired(false);
            try {
                data.ticket_conversation = [{conversation_text: conversationText}];
                const response = await axios.post(`${API_BASE_URL}/support-ticket/customer-ticket-create/`, data, {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (response.status === 201) {
                    toast("Support Ticket created successfully", {
                        position: "top-right",
                        autoClose: 5000,
                        type: "success",
                    });
                    setTimeout(() => router.push("/support-tickets"), 3000);
                }
                else{
                    toast("Support Ticket create failed ", {
                        style: {
                            color: "red7",
                        },
                        position: "top-right",
                        autoClose: 5000,
                        type: "error",
                    });
                }
            } catch (err) {
                console.log(err);
            }
        }
    };


    return (
        <div>
            {/* <><ToastContainer containerId="tryta" draggable={false} /></> */}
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

            <Card1>
                {/* <FlexBox alignItems="flex-end" mb="22px">
          <Avatar src="/assets/images/faces/ralph.png" size={64} />

          <Box ml="-20px" zIndex={1}>
            <label htmlFor="profile-image">
              <Button
                as="span"
                size="small"
                bg="gray.300"
                color="secondary"
                height="auto"
                p="6px"
                borderRadius="50%"
              >
                <Icon>camera</Icon>
              </Button>
            </label>
          </Box>
          <Hidden>
            <input
              className="hidden"
              onChange={(e) => console.log(e.target.files)}
              id="profile-image"
              accept="image/*"
              type="file"
            />
          </Hidden>
        </FlexBox> */}


                <form>
                    <Box mb="30px">
                        <Grid container horizontal_spacing={6} vertical_spacing={4}>
                            <Grid item md={12} xs={12}>
                                <Label>Subject</Label>
                                <AddressInput
                                    {...register("ticket_subject", {
                                        required: "This field is required",
                                    })}
                                    placeholder="Enter Subject"
                                />
                                {errors.ticket_subject && (
                                    <span className="error" style={{
                                        color: "red",
                                    }}>
                                        This field is required
                                    </span>
                                )}
                            </Grid>
                            <Grid item md={12} xs={12}>
                                <Label>Conversation Text</Label>
                                <TextArea
                                    rows={5} cols={60}
                                    onChange={(e) => setConversationText(e.target.value)}
                                    required
                                />
                                {checkRequired &&(
                                    <span className="error" style={{
                                        color: "red",
                                    }}>
                                        This field is required
                                    </span>
                                )}
                            </Grid>
                        </Grid>
                    </Box>

                    <Button type="submit" variant="contained" color="primary" onClick={handleSubmit(onSubmit)}>
                        Create
                    </Button>
                </form>

            </Card1>
        </div >
    );
};


CreateSupportTickets.layout = DashboardLayout;

export const AddressInput = styled.textarea`
border-radius: 5px;
border: 1px solid #DAE1E7;
padding: 8px 5px;
width: 100%;
height: 40.5px;
outline: none;
&:focus{
  border-color: #F26623;
}
`
export const Label = styled.label`
 font-size:13px;
 font-weight:bold;
 margin-bottom:65px;

 .required:after {
  color: #e32;
  content: ' *';
  display:inline;
}

`

export default CreateSupportTickets;
