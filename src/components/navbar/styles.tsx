import { getTheme } from "@utils/utils";
import styled from "styled-components";

const StyledNavbar = styled.div`
  position: relative;
  height: 60px;
  background: ${getTheme("colors.body.paper")};
  box-shadow: ${getTheme("shadows.regular")};

  .nav-link {
    font-size: 14px;
    /* margin-right: 32px; */
    cursor: pointer;
    :hover {
      color: ${getTheme("colors.primary.main")};
    }
  }
  .nav-link:last-child {
    margin-right: 0px;
  }

  .root-child {
    display: none;
    position: absolute;
    left: 0;
    top: 100%;
    z-index: 5;
  }
  .root:hover {
    .root-child {
      display: block;
    }
  }

  .child {
    display: none;
    position: absolute;
    top: 0;
    left: 100%;
    z-index: 5;
  }
  .parent:hover > .child {
    display: block;
  }


  .gaming-button{
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 10px;
   outline:none;
   border: none;
    /* background: linear-gradient(rgb(38, 71, 236) 40%, rgb(149, 67, 230) 100%); */
    padding: 11px 1.2rem;
    font-weight: 600;
background-color:#1E99F8;
    transition: all 150ms ease-in-out 0s;
    font-size: 15px;
    border-radius: 5px;
    
    .injected-svg{
      fill: white;
    /* width: 25px; */
    /* height: 25px; */
  }
 span{
    margin-left:5px;
    font-size: 15px;
    font-weight:600;
    color: white;
  }


  :hover{
    background-color:${getTheme("colors.primary.main")}
  }
  }
  .login-button{
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 10px;
   outline:none;
   border: none;
    /* background: linear-gradient(rgb(38, 71, 236) 40%, rgb(149, 67, 230) 100%); */
    padding: 11px 1.2rem;
    font-weight: 600;
background-color:#0F4569;
    transition: all 150ms ease-in-out 0s;
    font-size: 15px;
    border-radius: 5px;
 span{
    margin-left:5px;
    font-size: 15px;
    font-weight:600;
    color: white;
  }


  :hover{
    background-color:${getTheme("colors.primary.main")}
  }
  }
  .gaming-pc-button{
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 10px;
   outline:none;
   border: none;
    /* background: linear-gradient(rgb(38, 71, 236) 40%, rgb(149, 67, 230) 100%); */
    padding: 11px 1.2rem;
    font-weight: 600;
background-color:${getTheme("colors.primary.main")};
    transition: all 150ms ease-in-out 0s;
    font-size: 15px;
    border-radius: 5px;

    .injected-svg{
      fill: white;
    /* width: 25px; */
    /* height: 25px; */
  }
 span{
    margin-left:5px;
    font-size: 15px;
    font-weight:600;
    color: white;
  }
  .dropdown-icon {
    color: ${getTheme("colors.text.muted")};
  }
 
  :hover{
    background-color:#0F4569;
  }


  }
 
 @media only screen and (max-width: 900px) {
    display: none;
  }
  
  

`;

export default StyledNavbar;
