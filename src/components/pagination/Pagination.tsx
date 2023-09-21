import React, { useEffect } from "react";
import ReactPaginate from "react-paginate";
import { SpaceProps } from "styled-system";
import Button from "../buttons/Button";
import Icon from "../icon/Icon";
import { StyledPagination } from "./PaginationStyle";
import { useRouter } from "next/router";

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

const Pagination: React.FC<PaginationProps> = ({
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
  const router = useRouter();
  useEffect(() => {

    if (categoriesData == undefined) {
      router.push(`/category?id=${id}&type=${type}&page=1`);
    }
  }, [categoriesData]);
  const handlePageChange = async (page) => {
    if (onChange) onChange(page.selected);
    var page1 = page.selected + 1;
    onChange && onChange(page1);
    router.push(`/category?id=${id}&type=${type}&page=${page1}`);
  };

  const nextHandler = () => {

    if (categoriesData == undefined) {
      router.push(`/category?id=${id}&type=${type}&page=1`);
    } else if (categoriesData?.next != null) {
      var page1 = parseInt(page3) + 1;
      router.push(`/category?id=${id}&type=${type}&page=${page1}`);
    } else {
      router.push(`/category?id=${id}&type=${type}&page=1`);
    }
  };

  const prevHandler = () => {
    if (categoriesData == undefined) {
      router.push(`/category?id=${id}&type=${type}&page=1`);
    } else if (categoriesData?.previous != null) {
      var page1 = parseInt(page3) - 1;
      router.push(`/category?id=${id}&type=${type}&page=${page1}`);
    } else {
      router.push(`/category?id=${id}&type=${type}&page=1`);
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
            }}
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

export default Pagination;
