import React from "react";
import ReactPaginate from "react-paginate";
import { SpaceProps } from "styled-system";
import Button from "../buttons/Button";
import Icon from "../icon/Icon";
import { StyledPagination } from "./PaginationStyle";

export interface PaginationProps extends SpaceProps {
  pageCount: number;
  marginPagesDisplayed?: number;
  pageRangeDisplayed?: number;
  categoriesData?: any;
  id?: number;
  type?: string;
  page3?: string;
  onChange?: (data: { selected: number }) => void;
}

const PCPagination: React.FC<PaginationProps> = ({
  pageCount,
  marginPagesDisplayed,
  pageRangeDisplayed,
  categoriesData,
  id,
  type,
  page3,
  onChange,
  ...props
}) => {

  const handlePageChange = async (page) => {
    if (onChange) onChange(page.selected);
    var page1 = page.selected+1;
    onChange && onChange(page1);
    window.location.href = `/pc-builder/add?id=${id}&type=${type}&page=${page1}`
  };

  const nextHandler = () => {
    if (categoriesData.next != null) {
      var page1 = parseInt(page3) + 1;
      window.location.href = `/pc-builder/add?id=${id}&type=${type}&page=${page1}`;
    }
  };

  const prevHandler = () => {
    if (categoriesData.previous != null) {
      var page1 = parseInt(page3) - 1;
      window.location.href = `/pc-builder/add?id=${id}&type=${type}&page=${page1}`;
    }
  };

  return (
    <StyledPagination {...props}>
      <ReactPaginate
        previousLabel={
          <Button
          className="control-button"
          color="primary"
          overflow="hidden"
          height="auto"
          padding="6px"
          borderRadius="50%"
            onClick={() => {
              prevHandler();
            }
            }
          >
            <Icon defaultcolor="currentColor" variant="small">
              chevron-left
            </Icon>
          </Button>
        }
        nextLabel={
          <Button
            className="control-button"
            color="primary"
            overflow="hidden"
            height="auto"
            padding="6px"
            borderRadius="50%"
            onClick={() => {
              nextHandler();
            }}
          >
            <Icon defaultcolor="currentColor" variant="small">
              chevron-right
            </Icon>
          </Button>
        }
        breakLabel={
          <Icon defaultcolor="currentColor" variant="small">
            triple-dot
          </Icon>
        }
        pageCount={pageCount}
        marginPagesDisplayed={marginPagesDisplayed}
        pageRangeDisplayed={pageRangeDisplayed}
        onPageChange={handlePageChange}
        containerClassName="pagination"
        // subContainerClassName="pages pagination"
        activeClassName="active"
        disabledClassName="disabled"
        forcePage={parseInt(page3) - 1}
      />
    </StyledPagination>
  );
};

export default PCPagination;
