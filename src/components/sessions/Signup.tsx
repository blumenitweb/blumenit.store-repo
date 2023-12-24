import React, { useState } from "react";
import FlexBox from "../FlexBox";
import { H3, SemiSpan } from "../Typography";
import { StyledSessionCard } from "./SessionStyle";
import { LoginImg } from "./SessionStyle";
import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/router";
import Link from "next/link";
import { userInfo } from "@redux/types/propsTypes";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import { IconButton, InputAdornment, Typography } from "@mui/material";
import { TextField } from "@mui/material";
import { Button } from "@mui/material";
import axios from "axios";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";

const Signup = () => {
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<userInfo>();
  const router = useRouter();

  const [is_login, setIsLogin] = useState<boolean>(false);
  console.log(setIsLogin);

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  // const handleSubmit = e => {
  //   e.preventDefault()
  //   try {
  //     if (password) {
  //       const sendEmail = async () => {
  //         const res = await fetch(`${API_BASE_URL}/reset-password/`, {
  //           method: 'PATCH',
  //           headers: {
  //             'Content-Type': 'application/json'
  //           },
  //           body: JSON.stringify({ password })
  //         })
  //         const data = await res.json()
  //         if (res.status === 200) {
  //           toast.success(data.message)
  //           router.push('/login')
  //         }
  //         if (res.status === 400) {
  //           toast.error(`token is invalid or expired`)
  //         }
  //       }
  //       sendEmail()
  //     } else {
  //       toast.error('Please enter your email address.')
  //     }
  //   } catch (err) {
  //     console.log(err)
  //   }
  // }

  const onSubmit: SubmitHandler<userInfo> = async (data) => {
    const formData = new FormData();
    formData.append("is_login", JSON.stringify(is_login));
    formData.append("email", data.email);
    formData.append("name", data.full_name);
    formData.append("phone", data.phone);
    formData.append("password", password);

    try {
      const response = await axios.post(`${API_BASE_URL}/sign-up/`, formData);

      if (response.status === 201) {
        var data1 = {
          email: data.email,
          phone: data.phone,
          otp: response.data.sent_otp,
          user_id: response.data.user_id,
        };
        localStorage.setItem("userData", JSON.stringify(data1));
        toast(`Signup successful`, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        setTimeout(() => router.push("/login"), 2000);
      } else {
        toast(`${response.data.details}`, {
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
    } catch (error) {
      toast(`Something is wrong try again different email or phone number`, {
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
  };

  return (
    <StyledSessionCard className="signUpTop">
      <FlexBox>
        <LoginImg style={{ width: "500px", borderRadius: "15px" }}>
          <img
            style={{ borderRadius: "15px 0px 0px 15px" }}
            src="/assets/images/auth/sing_up.jpg"
            height="100%"
            width="100%"
          />
        </LoginImg>
        <form className="content">
          <FlexBox justifyContent="center">
            <img src="/assets/images/auth/signupLogo.svg" height="100px" />
          </FlexBox>
          <H3 textAlign="center" mb="0.5rem">
            Create an account with Blumenit
          </H3>

          <form noValidate autoComplete="off">
            <TextField
              type="text"
              label="Full Name"
              sx={{ display: "flex", mt: 2 }}
              InputProps={{
                style: {
                  borderRadius: "50px",
                  height: "50px",
                },
              }}
              id="name"
              {...register("full_name", { required: false })}
            />

            <TextField
              type="email"
              id="email"
              label="Enter Email"
              sx={{ display: "flex", mt: 2 }}
              InputProps={{
                style: {
                  borderRadius: "50px",
                  height: "50px",
                },
              }}
              {...register("email", {
                required: {
                  value: true,
                  message: "Email is Required",
                },
                pattern: {
                  value:
                    /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
                  message: "Please enter valid email",
                },
              })}
            />
            {errors.email?.type === "required" && (
              <p className="errorInput">Email is required</p>
            )}
            {errors.email?.type === "pattern" && (
              <p className="errorInput">Please enter valid email</p>
            )}

            <TextField
              type="text"
              id="phone"
              label="Phone Number"
              sx={{ display: "flex", mt: 2 }}
              InputProps={{
                style: {
                  borderRadius: "50px",
                  height: "50px",
                },
              }}
              {...register("phone", {
                required: {
                  value: true,
                  message: "Phone number is Required",
                },
              })}
            />

            {errors.phone?.type === "required" && (
              <p className="errorInput">Phone number is required</p>
            )}

            <TextField
              type={showPassword ? "text" : "password"}
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ display: "flex", mt: 2 }}
              InputProps={{
                style: {
                  borderRadius: "50px",
                  height: "50px",
                },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword(!showPassword)}
                      onMouseDown={(e) => e.preventDefault()}
                      edge="end"
                    >
                      {showPassword ? (
                        <MdVisibility />
                      ) : (
                        <MdVisibilityOff color="primary" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {password.length < 8 && password.length > 0 ? (
              <Typography color="red">
                Password must be at least 8 characters
              </Typography>
            ) : null}
            <TextField
              type={showConfirmPassword ? "text" : "password"}
              label="Confirm Password"
              sx={{ display: "flex", mt: 2 }}
              InputProps={{
                style: {
                  borderRadius: "50px",
                  height: "50px",
                },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      onMouseDown={(e) => e.preventDefault()}
                      edge="end"
                    >
                      {showConfirmPassword ? (
                        <MdVisibility />
                      ) : (
                        <MdVisibilityOff color="primary" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
              onClick={handleSubmit(onSubmit)}
              disabled={
                password.length < 8 ||
                confirmPassword.length < 8 ||
                password !== confirmPassword
              }
              style={{
                borderRadius: "50px",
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
              SIGN UP
            </Button>
          </form>

          {/* <div>
            <div
              style={{
                color: "#000",
                fontSize: "14px",

                marginBottom: "6px",
              }}
            >
              Full Name
            </div>
            <input
              type="text"
              placeholder="Full Name"
              id="name"
              className="signupInput"
              {...register("full_name", { required: false })}
            />
            <div
              style={{
                color: "#000",
                fontSize: "14px",

                marginBottom: "6px",
              }}
            >
              Email
            </div>
            <input
              type="email"
              id="email"
              className="signupInput"
              placeholder="Email"
              {...register("email", {
                required: {
                  value: true,
                  message: "Email is Required",
                },
                pattern: {
                  value:
                    /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
                  message: "Please enter valid email",
                },
              })}
            />
            {errors.email?.type === "required" && (
              <p className="errorInput">Email is required</p>
            )}
            {errors.email?.type === "pattern" && (
              <p className="errorInput">Please enter valid email</p>
            )}
            <div
              style={{
                color: "#000",
                fontSize: "14px",

                marginBottom: "6px",
              }}
            >
              Phone
            </div>
            <input
              type="text"
              id="phone"
              className="signupInput"
              placeholder="Phone"
              {...register("phone", {
                required: {
                  value: true,
                  message: "Phone number is Required",
                },
                
              })}
            />
            
            {errors.phone?.type === "required" && (
              <p className="errorInput">Phone number is required</p>
            )}

             
            

            <button className="signupButton" onClick={handleSubmit(onSubmit)}>
              SIGN UP
            </button>
          </div> */}

          <FlexBox justifyContent="center">
            <SemiSpan>Already have account?</SemiSpan>
            <Link href="/login">
              <a>
                <SemiSpan color="#FF0000" ml="0.5rem">
                  Log in
                </SemiSpan>
              </a>
            </Link>
          </FlexBox>
        </form>
      </FlexBox>
    </StyledSessionCard>
  );
};

export default Signup;
