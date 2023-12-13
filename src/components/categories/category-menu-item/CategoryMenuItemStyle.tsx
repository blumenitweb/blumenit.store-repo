import styled from "styled-components";
import { getTheme } from "../../../utils/utils";

export const StyledCategoryMenuItem = styled.div`
  .category-dropdown-link {
    cursor: pointer;
    z-index: 1000;
    display: flex;
    align-items: center;
    padding: 0px 1rem;
    height: 37px;
    min-width: 290px;
    white-space: pre;
    transition: all 250ms ease-in-out;

    .title {
      padding-left: 0.75rem;
      flex-grow: 1;
      font-size: 14px;
      font-family: montserrat;
    }
  }

  :hover {
    & > .category-dropdown-link {
      /* color: ${getTheme("colors.primary.main")}; */
      /* background: ${getTheme("colors.primary.light")}; */
      color: white;
      background: #F73F00;
    }

    & > .mega-menu {
      display: block;
    }
  }
`;
