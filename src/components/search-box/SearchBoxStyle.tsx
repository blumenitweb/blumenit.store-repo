import styled from "styled-components";
import { getTheme } from "../../utils/utils";

const StyledSearchBox = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  .searchicon {
    z-index: 1;
  }
  .search-icon {
    position: absolute;
    color: ${getTheme("colors.text.hint")};
    left: 1rem;
    z-index: 1;
  }

  .search-field {
    flex: 1 1 0;

    height: 44px;
    border-radius: 3px;
    /* border-color: #f73f00; */
  }

  .search-field1 {
    flex: 1 1 0;

    height: 44px;
    border-radius: 300px;
  }
  .search-button {
    position: absolute;
    height: 100%;
    right: 0px;
    border-radius: 0 3px 3px 0;
    padding-left: 25px;
    padding-right: 25px;
    cursor: pointer;
    border: 0;
    color: white;
    background-color: #f73f00;
    z-index: 1;
  }
  .search-button1 {
    position: absolute;
    height: 100%;
    right: 0px;
    font-size: 13px;
    font-weight: bold;
    border-radius: 0 300px 300px 0;
    padding-left: 25px;
    padding-right: 25px;
    cursor: pointer;
    border: 0;
    color: white;
    background-color: #f73f00;
  }
  .category-dropdown {
    position: absolute;
    right: 0px;
    color: ${getTheme("colors.text.hint")};
  }
  .dropdown-handler {
    height: 40px;
    cursor: pointer;
    min-width: 90px;
    padding-left: 1.25rem;
    padding-right: 1rem;
    border-left: 1px solid ${getTheme("colors.text.disabled")};
    span {
      margin-right: 0.75rem;
    }
  }
  .menu-button {
    display: none;
  }

  @media only screen and (max-width: 400px) {
    .search-button {
      /* border-radius: 0 100px 100px 0; */
      padding: 0px;
      margin-right: -15px;
      height: 40px;
      padding-top: 5px;
      padding-right: 50px;
    }

    .search-field {
      width: 100% !important;
      font-size: 12px;
      margin-left: 0px;
      margin-right: 20px;
    }

    .search-field1 {
      font-size: 12px;
      margin-right: 20px;
    }
  }

  @media only screen and (max-width: 900px) {
    .category-dropdown {
      display: none;
    }
    .search-icon {
      left: 1rem;
    }
    .search-field {
      font-size: 12px;
      height: 40px;
      border-radius: 3px;
    }
    .search-button {
      padding-left: 1.25rem;
      padding-right: 1.25rem;
    }
    .search-button1 {
      padding-left: 1.25rem;
      padding-right: 1.25rem;
    }
    .menu-button {
      display: unset;
    }
  }
`;

export default StyledSearchBox;
