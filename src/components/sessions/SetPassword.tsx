import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import styled from "@emotion/styled";
import FlexBox from "@component/FlexBox";
import { useForm, SubmitHandler } from "react-hook-form";
import { StyledOtpCard } from "./SessionStyle";
import { Paragraph, SemiSpan } from "@component/Typography";
import { setpasswordInfo } from "@redux/types/propsTypes";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";

const SetPassword = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<setpasswordInfo>();

  const handleLogin = () => {
    console.log("hello");
  };
  const onSubmit: SubmitHandler<setpasswordInfo> = async (data) => {
    if (data.password === data.password1) {
      try {
        // var token = JSON.parse(localStorage.getItem("token"));
        var userData = JSON.parse(localStorage.getItem("userData"));

        var form = {
          email: userData.email,
          phone: userData.phone,
          password: data.password,
        };

        const request = await fetch(
          `${API_BASE_URL}/set-password/`,
          {
            method: "POST",
            body: JSON.stringify(form),
            headers: {
              "Content-Type": "application/json",
              // Authorization: `Bearer ${token}`,
            },
          }
        );
        if (request.status === 201) {
          const response = await request.json();
          console.log(response);
          setTimeout(() => router.push("/"), 4000);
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
        console.log(err);
      }
    } else {
      toast(`password does not matched`, {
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
    <StyledOtpCard>
      <div>
        <form onSubmit={handleLogin}>
          <Paragraph m={2} fontWeight={800} fontSize={17}>
            SET PASSWORD
          </Paragraph>
          <input
            type="password"
            placeholder="Enter Password"
            {...register("password", {
              minLength: 8,
              required: {
                value: true,
                message: "password is Required",
              },
            })}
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
          {errors.password?.type === "minLength" && (
            <p className="errorInput">Password must be 8 characters minimum</p>
          )}
          {errors.password?.type === "required" && (
            <p className="errorInput">Password is required</p>
          )}
          <input
            type="password"
            placeholder="Re-enter Password"
            {...register("password1", {
              minLength: 8,
              required: {
                value: true,
                message: "password is Required",
              },
              validate: (val: string) => {
                if (watch("password") != val) {
                  return "password not matched";
                }
              },
            })}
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
          {errors.password?.type === "minLength" && (
            <p className="errorInput">Password must be 8 characters minimum</p>
          )}
          {errors.password?.type === "required" && (
            <p className="errorInput">Password is required</p>
          )}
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
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </button>
          <FlexBox>
            <Link href="/">
              <a>
                <SemiSpan ml="0.5rem" color="red">
                  SKIP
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

export default SetPassword;

