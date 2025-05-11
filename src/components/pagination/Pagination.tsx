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
  pageType?: string;
  slug?: string;
  page3?: string;
  onChange?: (data: { selected: number }) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  pageCount,
  marginPagesDisplayed,
  pageRangeDisplayed,
  categoriesData,
  id,
  pageType,
  slug,
  page3,
  onChange,
  ...props
}) => {
  const router = useRouter();
  useEffect(() => {
    if (categoriesData == undefined) {
      router.push(`/${slug}?page=1`);
    }
  }, [categoriesData]);

  const handlePageChange = async (page) => {
    if (onChange) onChange(page.selected);
    var page1 = page.selected + 1;
    onChange && onChange(page1);
    router.push(`/${slug}?page=${page1}`);
  };

  const extractPathFromUrl = (fullUrl: string) => {
    try {
      const urlObj = new URL(fullUrl);
      const path = urlObj.pathname.replace('/api/page', ''); // removes `/api/page`
      return `${path}${urlObj.search}`; // returns e.g., `/all-in-one-pc/?page=2`
    } catch {
      return '/';
    }
  };

  const nextHandler = () => {
    if (!categoriesData?.next) {
      router.push(`/${slug}?page=1`);
    } else {
      const nextPath = extractPathFromUrl(categoriesData.next);
      router.push(nextPath);
    }
  };

  const prevHandler = () => {
    if (!categoriesData?.previous) {
      router.push(`/${slug}?page=1`);
    } else {
      const prevPath = extractPathFromUrl(categoriesData.previous);
      router.push(prevPath);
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
