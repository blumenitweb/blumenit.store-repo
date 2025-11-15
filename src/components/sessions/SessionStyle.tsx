import styled from "styled-components";
import Card from "../Card";
export const StyledSessionCard = styled(Card)`
  box-shadow: 0px 10px 10px 0px #888888;
  border-radius: 15px;
  margin-top: -20px;
 
  .content {
    padding: 1rem 3.75rem 50px;
  }
  .errorInput {
    color: red;
    margin-top: 5px;
  }
  .signupInput{
    border-radius: 55px;
    
    border: 1px solid #e5e5e5;
    padding: 8px 12px;
    margin-bottom: 20px;
    width: 100%;
    height: 45px;
    outline: none;
  }
  .signupInput:focus{
    border-color: #F73F00;
  }
  .signupButton{
    border-radius: 55px;
    border: 1px solid #e5e5e5;
    background-color: #2C5DAA;
    color: #fff;
    padding: 8px 12px;
    margin-bottom: 20px;
    width: 100%;
    height: 45px;
    cursor: pointer;
  }
  .OTPButton{
    border-radius: 55px;
    border: 1px solid #e5e5e5;
    background-color: #F73F00;
    color: #fff;
    padding: 8px 12px;
    margin-bottom: 20px;
    width: 100%;
    height: 45px;
    cursor: pointer;
  }
  .loginButton{
    border-radius: 50px;
    border: 1px solid #e5e5e5;
    background-color: rgb(28, 171, 143);
    color: #fff;
    padding: 8px 12px;
    margin-bottom: 20px;
    width: 100%;
    height: 45px;
    cursor: pointer;
  }
  @media screen and (max-width: 462px) {
    display: 100%;
    .content{
      padding: 1rem 1.75rem 50px;
      margin-left: -10px;
    }
  .content-login{
   padding-left:0rem;
   padding-right:0rem;
     flex: 1;
    min-width: 0;
    width: 90%;

  }
    .signupInput{
      border-radius: 55px;
      
      border: 1px solid #e5e5e5;
      padding: 8px 12px;
      margin-bottom: 20px;
      width: 90%;
      height: 45px;
      outline: none;
    }
   .loginComponent{
   margin-left:1.75rem;
   }
    .loginButton{
      border-radius: 50px;
      border: 1px solid #e5e5e5;
      background-color: rgb(28, 171, 143);
      color: #fff;
      padding: 8px 12px;
      margin-bottom: 20px;
      width: 90%;
      height: 45px;
      cursor: pointer;
    }
    .OTPButton{
      border-radius: 55px;
      border: 1px solid #e5e5e5;
      background-color: #F73F00;
      color: #fff;
      padding: 8px 12px;
      margin-bottom: 20px;
      width: 80%;
      height: 45px;
      cursor: pointer;
    }
  }
  }
   .content {
   }
`;
export const LoginImg = styled.div`
  @media screen and (max-width: 750px) {
    display: none;
  }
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

  @media screen and (max-width: 750px) {
    width: 100%;
    padding: 40px;
    border-radius: 8px;
  }
`;
