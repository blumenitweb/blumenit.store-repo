import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import styled from "@emotion/styled";
import FlexBox from "@component/FlexBox";
import { useForm, SubmitHandler } from "react-hook-form";
import { StyledOtpCard } from "./SessionStyle";
import { Paragraph, SemiSpan } from "@component/Typography";
import { useDispatch } from "react-redux";
import { changeLoginState, changeUserInfoState } from "@redux/reducers/authReducer";
import { otpInfo } from "@redux/types/propsTypes";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";

const Otp1 = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<otpInfo>();

  const dispatch = useDispatch();
  const handleLogin = () => {
    console.log("hello");
  };
  const onSubmit: SubmitHandler<otpInfo> = async (data) => {
    try {
      var userData = JSON.parse(localStorage.getItem("userData"));
      var form = {
        contact_number: userData.phone,
        otp_number: data.otp_number,
      };
      const request = await fetch(`${API_BASE_URL}/otp-verify/`, {
        method: "POST",
        body: JSON.stringify(form),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (request.status === 200) {
        const response = await request.json();

        dispatch(changeLoginState(true));
        dispatch(changeUserInfoState(response));
        setTimeout(() => router.push('/'), 4000);
      }else if (request.status === 400) {
      
        
        const response = await request.json();
       
        toast(`${response.details}`, {
          style: {
            color: "#F85633",
          },
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }else if (request.status === 408) {
        const response = await request.json();
        toast(`${response.result}`, {
          style: {
            color: "#F85633",
          },
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }else{
        toast(`something went wrong! try again`, {
          style: {
            color: "#F85633",
          },
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const reOTPHandler = async () => {
    try {
      var userData = JSON.parse(localStorage.getItem("userData"));
      var form = {
        contact_number: userData.phone,
      };
      const request = await fetch(`${API_BASE_URL}/resend-otp/`, {
        method: "POST",
        body: JSON.stringify(form),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (request.status === 201) {
        const response = await request.json();
        console.log(response);
      }else{
        const response = await request.json();
        toast(`${response.data.message}`, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }
    } catch (err) {
     
      toast(`${err}`, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };


  return (
    <StyledOtpCard>
      <div>
        <form onSubmit={handleLogin}>
          <Paragraph m={2} fontWeight={800} fontSize={17}>
            OTP
          </Paragraph>
          <input
            type="text"
            placeholder="OTP"
            {...register("otp_number", {
              required: {
                value: true,
                message: "otp is Required",
              },
            })}
            style={{
              width: "90%",
              height: "50px",
              borderRadius: "50px",
              border: "1px solid grey",
              padding: "0 20px",
              marginBottom: "5%",
              marginLeft: "10px",
              marginRight: "10px",
            }}
          />
          {errors.otp_number?.type === "required" && (
            <p className="errorInput">otp number is required</p>
          )}
          <button
            style={{
              width: "90%",
              height: "40px",
              borderRadius: "50px",
              border: "1px solid grey",
              padding: "0 12px",
              marginBottom: "20px",
              marginLeft: "10px",
              marginRight: "10px",
              backgroundColor: "#2C5DAA",
              color: "white",
              cursor: "pointer",
            }}
            onClick={handleSubmit(onSubmit)}
          >
            Send
          </button>
          <FlexBox>
            <Link href="">
              <a onClick={reOTPHandler}>
                <SemiSpan ml="0.5rem" color="red">
                  Resend Otp
                </SemiSpan>
              </a>
            </Link>
          </FlexBox>
        </form>
      </div>
    </StyledOtpCard>
  );
};

export const OtpButton = styled.div`
  float: right;
  margin-top: 7px;
  text-transform: uppercase;
`;

export default Otp1;

