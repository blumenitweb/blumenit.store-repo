import styled from "styled-components";

const StyledTopbar = styled.div`
  background-color: #E8E8E8;
  color: black;
  height: 40px;
  font-size: 12px;
  width:100%;

  .CallBut{
    /* width:160px; */
     
  }

  .CallBut span{
    margin-left:12%;
  }

 

  .topbar-left {
    .logo {
      display: none;
      img {
        display: block;
        height: 36px;
        width: 160px;
      }
    }
    span {
      margin-left: 10px;
    }
    @media only screen and (max-width: 900px) {

      .logo {
        display: block;
      }
      *:not(.logo) {
        display: none;
      }
    }
  }

  .topbar-right {
    .link {
      padding-right: 30px;
      color: white;
    }
    .dropdown-handler {
      cursor: pointer;
      img {
        height: 14px;
        border-radius: 4px;
      }
      span {
        margin-right: 0.25rem;
        margin-left: 0.5rem;
      }
    }
    @media only screen and (max-width: 900px) {
      .link {
        display: block;
      }
      .callus{
        marginLeft: "10px",
        color: "#333E48",
        fontSize: "10px",
      }
    }
  }
  


 

`;

export default StyledTopbar;
