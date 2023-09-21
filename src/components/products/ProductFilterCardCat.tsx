import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Slider,
} from "@mui/material";
import React, { useEffect } from "react";
// import Avatar from "../avatar/Avatar";
import Card from "../Card";
import CheckBox from "../CheckBox";
import Divider from "../Divider";
import FlexBox from "../FlexBox";
// import Rating from "../rating/Rating";
import TextField from "../text-field/TextField";
import { H5, H6, SemiSpan } from "../Typography";
import { MdExpandMore } from "react-icons/md";
import { useDispatch } from "react-redux";
import { API_BASE_URL } from "pages/api/hello";
import { useSelector } from "react-redux";
import {
  selectCategoryItems,
  setIds,
  setPrices,
} from "@redux/reducers/categoryReducer";
import { useRouter } from "next/dist/client/router";
import { setFilteredProducts } from "@redux/reducers/filteredProducts";

const ProductFilterCardCat = ({
  filterStart,
  setFilterStart,
  filterOption,
  titleData,
}: {
  filterStart: any;
  setFilterStart: any;
  filterOption: any;
  titleData: any;
}) => {
 
  const router = useRouter();
  const { page } = router.query;
  const dispatch = useDispatch();
  const { catselected, prices, ids, sortBy } = useSelector(selectCategoryItems);
  // const [filterStart, setFilterStart] = useState(false);
  const fetchFilteredPcBuilderItems = async (values) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/pc_builder/?component_id=${catselected?.id}&type=${
          catselected?.type
        }&filter_price=${values[0]}-${values[1]}&attr_value_ids=${ids.join(
          ","
        )}${sortBy === "1" ? "&price_low_to_high=1" : ""}${
          sortBy === "2" ? "&price_high_to_low=1" : ""
        }&page=${page}`,
        { method: "GET" }
      );
      return response.json();
    } catch {
      console.log("error");
    }
  };

  useEffect(() => {
    if (filterStart === true) {
      fetchFilteredPcBuilderItems(prices).then((d) => {
        dispatch(setFilteredProducts({ ...d, loading: false }));
      });
    }
  }, [prices, ids, page, catselected, sortBy]);

  const handleChange1 = (_event, newValue) => {
    dispatch(setPrices(newValue));
  };

  return (
    <Card p="18px 27px" elevation={5} key={titleData?.id?.toString()}>
      <H6 mb="16px">Price Range</H6>
      <Slider
        value={prices}
        onChange={handleChange1}
        valueLabelDisplay="auto"
        // getAriaValueText={(value2) => `${value3}`}
        min={0}
        step={10}
        max={100000}
        style={{
          color: "#FF6F00",
        }}
        disabled
        // color="orange"
      />
      <FlexBox justifyContent="space-between" alignItems="center">
        <TextField
          placeholder={`${prices[0]}`}
          type="number"
          fullwidth
          min={0}
          value={prices[0]}
          onChange={(e) => {
            let newArr = [...prices];
            if( Number(e.target.value) >= 0){
              newArr[0] = Number(e.target.value);

            }

             dispatch(setPrices(newArr));
          }}
        />
        <H5 color="text.muted" px="0.5rem">
          -
        </H5>
        <TextField
          placeholder={`${prices[1]}`}
          type="number"
          fullwidth
          min={0}
          value={prices[1]}
          onChange={(e) => {
            let newArr = [...prices];
            if( Number(e.target.value) >= 0){
              newArr[1] = Number(e.target.value);

            }

             setFilterStart(true);
            dispatch(setPrices(newArr));
          }}
        />
      </FlexBox>
      {!filterOption ? (
        ""
      ) : (
        <>
          <Divider my="24px" />
          <H6 mb="10px">{titleData?.title}</H6>
          {/* <Accordion
            style={{
              border: "1px solid #F6F9FC",
              borderRadius: "5px",
              padding: "0px 0px",
              margin: "0px 0px",
              marginBottom: "10px",
            }}
            defaultExpanded
          >
            <AccordionSummary
              style={{
                border: "0px solid #F6F9FC",
                boxShadow: "none",
                padding: "0px 0px",
                margin: "0px 0px",
                paddingLeft: "15px",
              }}
            >
              <SemiSpan className="cursor-pointer" mr="9px"
                color="#FF6F00"
                fontWeight="800"
              >
                {titleData?.title} <MdExpandMore />
              </SemiSpan>
            </AccordionSummary>
            <AccordionDetails
              style={{
                border: "1px solid #F6F9FC",
                boxShadow: "none",
                padding: "0px 0px",
                margin: "0px 0px",
                paddingLeft: "15px",
              }}
            > */}

          {filterOption &&
            filterOption.map((name) => (
              <div>
                <Accordion
                  key={name.attribute_title}
                  style={{
                    border: "0px solid #F6F9FC",
                    boxShadow: "none",
                    padding: "0px 0px",
                    margin: "0px 0px",
                  }}
                  defaultExpanded
                >
                  <AccordionSummary
                    style={{
                      boxShadow: "none",
                      padding: "0px 0px",
                      margin: "0px 0px",
                      paddingLeft: "15px",
                      borderBottom: "1px solid #F6F9FC",
                    }}
                  >
                    <SemiSpan className="cursor-pointer" mr="9px">
                      {name.attribute_title} <MdExpandMore />
                    </SemiSpan>
                  </AccordionSummary>
                  <AccordionDetails
                    style={{
                      borderBottom: "1px solid #F6F9FC",
                      boxShadow: "none",
                      padding: "0px 0px",
                      margin: "0px 0px",
                      paddingLeft: "15px",
                    }}
                  >
                    {name.attribute_values &&
                      name.attribute_values.map((option1) => (
                        <div>
                          <CheckBox
                            key={option1.value.toString()}
                            name={option1.value}
                            value={option1.id}
                            defaultChecked={ids.find((e) => e == option1.id)}
                            color="secondary"
                            label={
                              <SemiSpan color="inherit">
                                {option1.value}
                              </SemiSpan>
                            }
                            my="10px"
                            onChange={(e) => {
                              const value = Number(e.target.value);
                              const selected = e.target.checked;
                              let newArr = [...ids];
                              const indexFound = newArr.findIndex(
                                (e) => e === value
                              );
                              if (indexFound !== -1 && !selected) {
                                newArr.splice(indexFound, 1);
                              } else {
                                newArr.push(value);
                              }
                              setFilterStart(true);
                              dispatch(setIds(newArr));
                            }}
                          />
                        </div>
                      ))}
                  </AccordionDetails>
                </Accordion>
              </div>
            ))}
          {/* </AccordionDetails>
          </Accordion> */}
          <Divider mt="18px" mb="24px" />
        </>
      )}
    </Card>
  );
};

export default ProductFilterCardCat;
