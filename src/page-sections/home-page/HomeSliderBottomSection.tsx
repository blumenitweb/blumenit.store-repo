import { FC } from "react";
import Grid from "@component/grid/Grid";
import Container from "@component/Container";
import { BannerCard1 } from "@component/new-home-page/banners";
import styled from "styled-components";
import Box from "@component/Box";
import { Paragraph } from "@component/Typography";
import StyledSearchBox from "@component/new-home-page/search-box/styled";

// custom styled components
const CardWrapper = styled(Box)({
  maxHeight: 240,
  height: "100%",
  overflow: "hidden",
  borderRadius: "10px",
  position: "relative",
  backgroundColor: "#0F4569",
  display: "flex",
  flexDirection: "column",
  // alignItems:"center",
  justifyContent: "center",
});

const CompareButton = styled.button`
  width: 80%;
  font-size: 12px;
  background-color: #f73f00;
  border: none;
  border-radius: 5px;
  margin-left: 10%;
  padding: 5px;
  color: #ffff;
  margin-bottom: 5px;
  margin-top: 7px;
  cursor: pointer;
  @media (max-width: 375px) {
    padding: 2px;
  }
`;

const customStyles = {
  control: (base, state) => ({
    ...base,
    background: "white",
    // border: `1px solid ${state.isFocused ? '#666' : '#e5e5e5'}`,
    // boxShadow: 'none',
    "&:hover": {
      border: `1px solid ${state.isFocused ? "#666" : "#e5e5e5"}`,
    },

    borderRadius: "5px",
    height: "24px",
    minHeight: "24px",

    "@media (max-width: 768px)": {
      height: "32px",
      minHeight: "32px", // increase the height on screens wider than 768px
    },

    "@media (max-width: 400px)": {
      height: "22px",
      minHeight: "22px", // increase the height on screens wider than 768px
    },

    padding: "0px 10px",
    fontSize: "14px",
    color: "#333",
    "&:focus": {
      // border: `1px solid ${state.isFocused ? '#666' : '#e5e5e5'}`,
    },
  }),
  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
  }),
  placeholder: (base) => ({
    ...base,
    color: "#a0a0a0",
    fontSize: "12px",
    width: "105%",

    whiteSpace: "nowrap", // prevent text from wrapping
    textOverflow: "ellipsis", // display ellipsis for truncated text
    overflow: "hidden",
  }),

  dropdownIndicator: (provided) => ({
    ...provided,
    // color: '#999',
    // cursor: 'pointer',
    // marginTop: '-4px',
    display: "none", // remove the dropdown indicator
  }),

  indicatorSeparator: (provided) => ({
    ...provided,
    display: "none", // remove the separator
  }),
};

const HomeSliderBottomSection: FC = () => {
  const compares = [];

  const options = [
    { value: "Spring", label: "Spring" },
    { value: "Summer", label: "Summer" },
    { value: "Autumn", label: "Autumn" },
    { value: "Winter", label: "Winter" },
  ];

  const loadOptions = (inputValue) => {
    return new Promise((resolve, reject) => {
      // using setTimeout to emulate a call to server
      setTimeout(() => {
        resolve(filter(inputValue));
      }, 2000);
    });
  };

  const filter = (inputValue) =>
    options.filter((option) =>
      option.label.toLowerCase().includes(inputValue.toLowerCase())
    );
  return (
    <Container mt="1.2rem" mb={"3rem"}>
      <Grid container spacing={5}>
        <Grid item lg={4.5} md={6} xs={12}>
          <BannerCard1
            url="#"
            title="For Men's"
            subTitle="Starting At $29"
            img="/assets/images/sub-carusel1.png"
            style={{ borderRadius: 0 }}
          />
        </Grid>

        <Grid item lg={4.5} md={6} xs={12}>
          <BannerCard1
            url="#"
            subTitle="25% Off"
            title="For Women's"
            contentPosition="right"
            img="/assets/images/sub-carusel2.png"
            style={{ borderRadius: 0 }}
          />
        </Grid>
        <Grid item lg={3} md={6} xs={12} flexGrow={1}>
          <CardWrapper>
            <Paragraph
              fontSize={16}
              textAlign="center"
              color="white"
              paddingBottom="2px"
              fontWeight={800}
            >
              Compare Products
            </Paragraph>
            <Paragraph
              className="chooseComp"
              fontSize={14}
              fontWeight={400}
              paddingBottom="2px"
              textAlign="center"
              color="white"
            >
              Choose Two Products to Compare
            </Paragraph>

            <StyledSearchBox>
              <div
                style={{
                  alignItems: "center",
                  // textAlign: "center",
                  marginLeft: "10%",
                  padding: "7px 20px",
                  marginBottom: "2px",
                  width: "80%",
                  backgroundColor: "white",
                  borderRadius: 5,
                  display: "flex",
                  gap: 10,
                }}
              >
                <input
                  style={{
                    flexGrow: 1,
                    textAlign: "center",
                    border: 0,
                    outline: "none",
                    fontSize: 16,
                    color: "#716565",
                  }}
                  placeholder="Search & Select"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M17.5 8.74682C17.5 13.5775 13.5825 17.4937 8.74996 17.4937C3.91745 17.4937 0 13.5776 0 8.74682C0 3.91606 3.91749 -5.72205e-06 8.75 -5.72205e-06C13.5825 -5.72205e-06 17.5 3.91611 17.5 8.74682ZM2.50001 8.74682C2.50001 12.1974 5.29821 14.9945 8.75 14.9945C12.2018 14.9945 15 12.1974 15 8.74682C15 5.29629 12.2018 2.4991 8.75 2.4991C5.29821 2.4991 2.50001 5.29633 2.50001 8.74682Z"
                    fill="black"
                  />
                  <path
                    d="M20 18.7432C20.0019 19.0754 19.8715 19.3946 19.6375 19.6304C19.1513 20.1204 18.3599 20.1236 17.8697 19.6376C17.8673 19.6352 17.8649 19.6328 17.8625 19.6304L13.1625 14.9321C12.6723 14.4249 12.6863 13.6165 13.1937 13.1265C13.7011 12.6365 14.5098 12.6505 15 13.1577L19.6375 17.856C19.8715 18.0918 20.0019 18.4111 20 18.7432Z"
                    fill="black"
                  />
                </svg>
              </div>
            </StyledSearchBox>
            <StyledSearchBox>
              <div
                style={{
                  alignItems: "center",
                  // textAlign: "center",
                  marginLeft: "10%",
                  padding: "7px 20px",
                  marginBottom: "2px",
                  width: "80%",
                  backgroundColor: "white",
                  borderRadius: 5,
                  display: "flex",
                  gap: 10,
                  marginTop: 5,
                }}
              >
                <input
                  style={{
                    flexGrow: 1,
                    textAlign: "center",
                    border: 0,
                    outline: "none",
                    fontSize: 16,
                    color: "#716565",
                  }}
                  placeholder="Search & Select"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M17.5 8.74682C17.5 13.5775 13.5825 17.4937 8.74996 17.4937C3.91745 17.4937 0 13.5776 0 8.74682C0 3.91606 3.91749 -5.72205e-06 8.75 -5.72205e-06C13.5825 -5.72205e-06 17.5 3.91611 17.5 8.74682ZM2.50001 8.74682C2.50001 12.1974 5.29821 14.9945 8.75 14.9945C12.2018 14.9945 15 12.1974 15 8.74682C15 5.29629 12.2018 2.4991 8.75 2.4991C5.29821 2.4991 2.50001 5.29633 2.50001 8.74682Z"
                    fill="black"
                  />
                  <path
                    d="M20 18.7432C20.0019 19.0754 19.8715 19.3946 19.6375 19.6304C19.1513 20.1204 18.3599 20.1236 17.8697 19.6376C17.8673 19.6352 17.8649 19.6328 17.8625 19.6304L13.1625 14.9321C12.6723 14.4249 12.6863 13.6165 13.1937 13.1265C13.7011 12.6365 14.5098 12.6505 15 13.1577L19.6375 17.856C19.8715 18.0918 20.0019 18.4111 20 18.7432Z"
                    fill="black"
                  />
                </svg>
              </div>
            </StyledSearchBox>

            <StyledSearchBox>
              <button
                style={{
                  textAlign: "center",
                  marginLeft: "10%",
                  padding: "7px 20px",
                  marginBottom: "2px",
                  width: "80%",
                  backgroundColor: "#1E99F8",
                  borderRadius: 5,
                  border: "none",
                  marginTop: 5,
                  color: "white",
                  fontSize: "18px",
                }}
              >
                View Comparison
              </button>
            </StyledSearchBox>
          </CardWrapper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default HomeSliderBottomSection;
