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
  brandData?: any;
  offerData?: any;
  vendorProductData?: any;
  id?: any;
  onChange?: (data: { selected: number }) => void;
}

const BrandPagination: React.FC<PaginationProps> = ({
  pageCount,
  marginPagesDisplayed,
  pageRangeDisplayed,
  brandData,
  offerData,
  vendorProductData,

  id,
  onChange,
  ...props
}) => {
  var page4 = window.location.href.split("page=")[1] || "1";

  const handlePageChange = async (page) => {
    if (onChange) onChange(page.selected);
    var page1 = page.selected+1;
    onChange && onChange(page1);
    
    if(brandData){
      window.location.href = `/brands/brands-adata?id=${id}&page=${page1}`;
    } else if (offerData){
      window.location.href = `/product-offer/list?id=${id}&page=${page1}`;
    }
    else if (vendorProductData){
    window.location.href = `/vendor-product-list?id=${id}&page=${page1}`;
  }
    
  };

  const nextHandler = () => {
    if (brandData?.next != null) {
      var page1 = brandData.next.split("page=")[1];
      if(brandData){
        window.location.href = `/brands/brands-adata?id=${id}&page=${page1}`;
      } else if (offerData){
        window.location.href = `/product-offer/list?id=${id}&page=${page1}`;
      }
      else if (vendorProductData){
        window.location.href = `/vendor-product-list?id=${id}&page=${page1}`;
      }

    }
  };

  const prevHandler = () => {
    if (brandData.previous != null) {
      var page1 = brandData.previous.split("page=")[1];
      if(brandData){
        window.location.href = `/brands/brands-adata?id=${id}&page=${page1}`;
      }else if (offerData){
        window.location.href = `/product-offer/list?id=${id}&page=${page1}`;
      }
      else if (vendorProductData){
        window.location.href = `/vendor-product-list?id=${id}&page=${page1}`;
      }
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
        forcePage={parseInt(page4)-1}
      />
    </StyledPagination>
  );
};

export default BrandPagination;
