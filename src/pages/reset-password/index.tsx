import { useRouter } from "next/router";
import React, { useState } from "react";
import Button from "@mui/material/Button";
import Typography, { Paragraph } from "@component/Typography";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import styled from "styled-components";
import Card from "@component/Card";
import { TextField } from "@mui/material";

const ReSetPassword = () => {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const token = router.query.token;
  const encoded_uid = router.query.encoded_uid;

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (password) {
        const sendEmail = async () => {
          const res = await fetch(
            `${API_BASE_URL}/reset-password/?encoded_uid=${encoded_uid}&token=${token}`,
            {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ password }),
            }
          );
          const data = await res.json();
          if (res.status === 200) {
            toast.success(data.message);
            router.push("/login");
          }
          if (res.status === 400) {
            toast.error(`token is invalid or expired`);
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
  //      watch,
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
    <div
      style={{ display: "flex", justifyContent: "center", marginTop: "2.5%" }}
    >
      <StyledOtpCard>
        <form noValidate autoComplete="off" onSubmit={handleSubmit}>
          <Paragraph textAlign="center" m={2} fontWeight={800} fontSize={17}>
            Reset Your Password 🔒
          </Paragraph>
          <Paragraph mb={3} textAlign="center">
            Enter your new password and we′ll reset your password with the new
            password
          </Paragraph>
          <TextField
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ display: "flex", borderRadius: "60px" }}
          />
          {password.length < 8 && password.length > 0 ? (
            <Typography color="red">
              Password must be at least 8 characters
            </Typography>
          ) : null}
          <TextField
            type="password"
            label="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            sx={{ display: "flex", mt: 2 }}
          />
          {confirmPassword.length < 8 && confirmPassword.length > 0 ? (
            <Typography color="red">
              Password must be at least 8 characters
            </Typography>
          ) : null}
          {confirmPassword.length > 0 && password !== confirmPassword ? (
            <Typography color="red">Passwords do not match</Typography>
          ) : null}

          <Button
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            sx={{ mb: 5.25, mt: 2 }}
            disabled={
              password.length < 8 ||
              confirmPassword.length < 8 ||
              password !== confirmPassword
            }
            style={{
              backgroundColor:
                password.length < 8 ||
                confirmPassword.length < 8 ||
                password !== confirmPassword
                  ? "#7f92c7"
                  : "#3f51b5",
              cursor:
                password.length < 8 ||
                confirmPassword.length < 8 ||
                password !== confirmPassword
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            Reset Password
          </Button>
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
  width: 35%;
  padding: 60px;

  .errorInput {
    margin-left: 1.5rem;
    color: red;
    margin-top: 5px;
  }

  @media screen and (max-width: 1050px) {
    width: 50%;
  }

  @media screen and (max-width: 650px) {
    width: 80%;
    padding: 40px;
    border-radius: 8px;
  }
`;

export default ReSetPassword;
