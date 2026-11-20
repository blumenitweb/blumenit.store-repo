import Card from "@component/Card";
import { Span } from "@component/Typography";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Box from "../Box";
import FlexBox from "../FlexBox";
// import Icon from "../icon/Icon";
// import Menu from "../Menu";
import MenuItem from "../MenuItem";
import TextField from "../text-field/TextField";
import StyledSearchBox from "./SearchBoxStyle";
import { FaSearch } from "react-icons/fa";

export interface SearchBoxProps {}

const SearchBox: React.FC<SearchBoxProps> = () => {
  const [resultList, setResultList] = useState([]);

  const [search, setSearch] = useState("")

  const handleDocumentClick = () => {
    setResultList([]);
  };

  useEffect(() => {

    const searchParams = new URLSearchParams(window.location.search);
    const searchQuery = searchParams.get("search");
    setSearch(searchQuery || "");


    window.addEventListener("click", handleDocumentClick);
    return () => {
      window.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    // Fetch search results here and update the resultList state
    // You can use useEffect and debounce for better performance
  };

  return (
    <Box position="relative" flex="1 1 0" maxWidth="95%"  >
      <StyledSearchBox>
        <TextField
          className="search-field"
          placeholder="Search Products"
          fullwidth
          value={search}
        onChange={handleSearch}
          onKeyUp={(e) => {
            if (e.key === "Enter") {
              window.location.href = `/search?search=${search}&page=1`;
            }
          }}
        />
        <FlexBox alignItems="center">
        <Link href={search!=="" ? `/search?search=${search}&page=1` : "/" }>
          <button className="search-button" aria-label="Search">
            <FaSearch />
          </button>
        </Link>
        </FlexBox>
        
      </StyledSearchBox>

      {!!resultList.length && (
        <Card
          position="absolute"
          top="100%"
          py="0.5rem"
          width="100%"
          boxShadow="large"
          zIndex={99}
        >
          {resultList.map((item) => (
            <Link href={`/product/search/${item}`} key={item}>
              <MenuItem key={item}>
                <Span fontSize="14px">{item}</Span>
              </MenuItem>
            </Link>
          ))}
        </Card>
      )}
    </Box>
  );
};

// const categories = [
//   "All Categories",
//   "Car",
//   "Clothes",
//   "Electronics",
//   "Laptop",
//   "Desktop",
//   "Camera",
//   "Toys",
// ];

export default SearchBox;
