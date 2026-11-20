import ReactPaginate from "react-paginate";
import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import styled from "styled-components";
import Icon from "@component/icon/Icon";

const Pagination = ({
                      pageCount,
                      categoriesData,
                      slug,
                      page3,
                      onChange,
                      disableUrlChange = false,
                    }: any) => {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);

  // react-paginate 8.x hardcodes role="navigation" + aria-label on its <ul>,
  // which turns the list into a landmark and leaves its <li>s orphaned
  // (Lighthouse "listitem" / "aria-allowed-role"). The <nav> wrapper below is
  // the landmark now, so strip those attributes from the <ul> after mount.
  useEffect(() => {
    const ul = containerRef.current?.querySelector("ul.pagination");
    ul?.removeAttribute("role");
    ul?.removeAttribute("aria-label");
  });

  const isCategoryRoute = disableUrlChange || (typeof slug === "string" && (slug === "category" || slug.startsWith("category/")));

  const handlePageChange = (selected) => {
    const newPage = selected.selected + 1;
    onChange && onChange(newPage);

    if (isCategoryRoute) return;

    const url = newPage === 1 ? `/${slug}` : `/${slug}?page=${newPage}`;
    router.push(url);
  };

  const nextHandler = () => {
    if (!categoriesData?.next) return;

    const nextPage = (page3 || 1) + 1;
    onChange && onChange(nextPage);

    if (isCategoryRoute) return;

    const url = nextPage === 1 ? `/${slug}` : `/${slug}?page=${nextPage}`;
    router.push(url);
  };

  const prevHandler = () => {
    if (!categoriesData?.previous) return;

    const prevPage = (page3 || 1) - 1;
    onChange && onChange(prevPage);

    if (isCategoryRoute) return;

    const url = prevPage === 1 ? `/${slug}` : `/${slug}?page=${prevPage}`;
    router.push(url);
  };

  return (
      <StyledPaginateContainer as="nav" aria-label="Pagination" ref={containerRef}>
        <button className="prev-btn" onClick={prevHandler} aria-label="Previous page">
          <Icon variant="small">chevron-left</Icon>
        </button>

        <ReactPaginate
            previousLabel={null}
            nextLabel={null}
            breakLabel="..."
            pageCount={pageCount}
            forcePage={(page3 || 1) - 1}
            marginPagesDisplayed={2}
            pageRangeDisplayed={3}
            onPageChange={handlePageChange}
            containerClassName={"pagination"}
            activeClassName={"active"}
        />

        <button className="next-btn" onClick={nextHandler} aria-label="Next page">
          <Icon variant="small">chevron-right</Icon>
        </button>
      </StyledPaginateContainer>
  );
};

export default Pagination;

// ---- Styled Components (can customize further)
const StyledPaginateContainer = styled.div`
  display: flex;
  align-items: center;
  .pagination {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0 1rem;
    li {
      margin: 0 4px;
      a {
        cursor: pointer;
        padding: 0.5rem 0.75rem;
        border-radius: 4px;
        border: 1px solid #ccc;
        color: #333;
        font-size: 0.875rem;
      }
      &.active a {
        background-color: #0070f3;
        color: #fff;
        border-color: #0070f3;
      }
    }
  }
  .prev-btn,
  .next-btn {
    background: none;
    border: none;
    cursor: pointer;
  }
`;
