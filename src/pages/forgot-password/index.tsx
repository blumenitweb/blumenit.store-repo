// import Link from "next/link";
// import { useRouter } from "next/router";
import React, { useState } from "react";
//  import FlexBox from "@component/FlexBox";
// import { useForm, SubmitHandler } from "react-hook-form";
import { Paragraph } from "@component/Typography";
// import { setpasswordInfo } from "@redux/types/propsTypes";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import styled from "styled-components";
import Card from "@component/Card";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (email) {
        const sendEmail = async () => {
          const res = await fetch(
            `${API_BASE_URL}/forgot-password-for-customer/`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ email }),
            }
          );
          const data = await res.json();
          if (res.status === 200) {
            toast.success(data.message);
          }
          if (res.status === 400) {
            toast.error(data.message);
          }
        };
        sendEmail();
      } else {
        toast.error("Please enter your email address.");
      }
    } catch (err) {
      console.log(err);
    }
  };
  //   const {
  //     register,
  //     handleSubmit,
  //     watch,
  //     formState: { errors },
  //   } = useForm<setpasswordInfo>();

  //   const handleLogin = () => {
  //     console.log("hello");
  //   };
  //   const onSubmit: SubmitHandler<setpasswordInfo> = async (data) => {
  //     if (data.password === data.password1) {
  //       try {
  //          var userData = JSON.parse(localStorage.getItem("userData"));

  //         var form = {
  //           email: userData.email,
  //           phone: userData.phone,
  //           password: data.password,
  //         };

  //         const request = await fetch(
  //           `${API_BASE_URL}/set-password/`,
  //           {
  //             method: "POST",
  //             body: JSON.stringify(form),
  //             headers: {
  //               "Content-Type": "application/json",
  //              },
  //           }
  //         );
  //         if (request.status === 201) {
  //           const response = await request.json();
  //           console.log(response);
  //           setTimeout(() => router.push("/"), 4000);
  //         }else{
  //           const response = await request.json();
  //           toast(`${response.data.message}`, {
  //             position: "top-right",
  //             autoClose: 5000,
  //             hideProgressBar: false,
  //             closeOnClick: true,
  //             pauseOnHover: true,
  //             draggable: true,
  //             progress: undefined,
  //           });
  //         }
  //       } catch (err) {
  //         console.log(err);
  //       }
  //     } else {
  //       toast(`password does not matched`, {
  //         style: {
  //           color: "#F85633",
  //         },
  //         position: "top-right",
  //         autoClose: 5000,
  //         hideProgressBar: false,
  //         closeOnClick: true,
  //         pauseOnHover: true,
  //         draggable: true,
  //         progress: undefined,
  //       });
  //     }
  //   };
  localStorage.setItem("shouldExclude", "true");
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "5%" }}>
      <StyledOtpCard>
        <form noValidate autoComplete="off" onSubmit={handleSubmit}>
          <Paragraph textAlign="center" m={2} fontWeight={800} fontSize={17}>
            Forgot Password? 🔒
          </Paragraph>
          <Paragraph mb={2} textAlign="center">
            Enter your email and we′ll send you instructions to reset your
            password
          </Paragraph>
          <input
            type="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email"
            style={{
              width: "100%",
              height: "50px",
              borderRadius: "10px",
              border: "1px solid grey",
              padding: "0 20px",
              marginBottom: "5%",
              marginLeft: "10px",
              marginRight: "10px",
            }}
          />

          <button
            style={{
              width: "100%",
              height: "40px",
              borderRadius: "10px",
              border: "1px solid grey",
              padding: "0 20px",
              marginBottom: "20px",
              marginLeft: "10px",
              marginRight: "10px",
              backgroundColor: "#2C5DAA",
              color: "white",
              cursor: "pointer",
            }}
          >
            Send reset link
          </button>
          <a href="/login">
            <Paragraph textAlign="center" color="#2C5DAA">
              Back to login
            </Paragraph>
          </a>
        </form>
      </StyledOtpCard>
    </div>
  );
};

export const OtpButton = styled.div`
  float: right;
  margin-top: 7px;
  text-transform: uppercase;
`;

export const StyledOtpCard = styled(Card)`
  box-shadow: 0px 10px 10px 0px #888888;
  border-radius: 25px;
  width: 30%;
  padding: 60px;

  .errorInput {
    margin-left: 1.5rem;
    color: red;
    margin-top: 5px;
  }

  @media screen and (max-width: 750px) {
    width: 100%;
    padding: 40px;
    border-radius: 8px;
  }
`;

export default ForgotPassword;
