import styled from "styled-components";
import { getTheme } from "../../utils/utils";

export const StyledNavbar = styled.div`
  position: relative;
  height: 60px;

  background-color: #e6e6e6;
  padding-top: 10px;

  .desktop-nav {
    /* margin-right:120px; */
  }

  .nav-link {
    font-size: 14px;
    margin-right: 32px;
    cursor: pointer;
    @media only screen and (max-width: 1320px) {
      font-size: 12px;
    }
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

  .dropdown-icon {
    color: ${getTheme("colors.text.muted")};
  }
  @media only screen and (max-width: 1072px) {
    display: none;
    .desktop_nav {
      display: none;
    }
    .mobile_nav {
      display: block;
    }
  }

  @media only screen and (max-width: 1199px) {
    .desktop-nav {
      margin-right: 0px;
    }
  }
`;

export const MobileNav = styled.div`
  .dropdown .dropbtn {
    font-size: 16px;
    border: none;
    outline: none;
    color: black;
    padding: 14px 16px;
    background-color: inherit;
    font-family: inherit;
    margin: 0;
  }

  .navbar a:hover,
  .dropdown:hover .dropbtn {
    color: #f73f00;
  }

  .dropdown-content {
    display: none;
    position: absolute;
    background-color: #f9f9f9;
    min-width: 260px;
    box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
    z-index: 1;
  }

  .dropdown-content a {
    float: none;
    color: black;
    padding: 12px 16px;
    text-decoration: none;
    display: block;
    text-align: left;
  }

  .dropdown-content a:hover {
    background-color: #ffbd9e;
  }

  .dropdown:hover .dropdown-content {
    display: block;
  }
`;
export const Div = styled.div``;
