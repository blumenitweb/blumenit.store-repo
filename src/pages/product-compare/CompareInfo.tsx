import React from "react";
import {
  TableBody,
  TableData,
  TableRow,
  Table,
} from "../../utils/compareStyling";
import Accordion from "@component/accordion/Accordion";
import AccordionHeader from "@component/accordion/AccordionHeader";
import { Paragraph } from "@component/Typography";
import { useAppSelector } from "@redux/hooks";
import { compareState } from "@redux/reducers/productReducer";

const CompareInfo = () => {
  const CompareproductList = useAppSelector(compareState);

  return (
    <div>
      <Accordion expanded>
        <AccordionHeader>
          <Paragraph mt={4} color="#234A9B" fontSize={18}>
            Key Feature
          </Paragraph>
        </AccordionHeader>
        <Table width="100%">
          <TableBody>
            {CompareproductList.map((item) => (
              <TableRow style={{ height: "40px" }}>
                {item?.product_specification?.map((spec) => (
                  spec?.title_name === "Key Features" && (
                    spec?.specification_values.map((spe) => (
                      <>
                        <TableData style={{ width: "240px" }}>{spe.key}</TableData>
                        <TableData>{spe.value}</TableData>
                      </>
                    ))
                  )
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Accordion>
      <Accordion expanded>
        <AccordionHeader>
          <Paragraph color="#234A9B" fontSize={18}>
            Basic Information
          </Paragraph>
        </AccordionHeader>
        <Table width="100%">
          <TableBody>
            <TableRow style={{ height: "40px" }}>
              {CompareproductList.map((item) => (
                <TableData>{item.short_description && item.short_description}</TableData>
              ))}
            </TableRow>

          </TableBody>
        </Table>
      </Accordion>

      <Accordion expanded>
        <AccordionHeader>
          <Paragraph color="#234A9B" fontSize={18}>
            Specification
          </Paragraph>
        </AccordionHeader>
        <Table width="100%">
          <TableBody>
          {CompareproductList.map((item) => (
              <TableRow style={{ height: "40px" }}>
                {item?.product_specification?.map((spec) => (
                    spec?.specification_values.map((spe, ind) => (
                      <>
                        <TableData key={ind} style={{ width: "240px" }}>{spe.key}</TableData>
                        <TableData>{spe.value}</TableData>
                      </>
                    ))
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Accordion>

      {/* <Accordion expanded>
        <AccordionHeader>
          <Paragraph color="#234A9B" fontSize={18}>
            Warranty
          </Paragraph>
        </AccordionHeader>
        <Table width="100%">
          <TableBody>
            <TableRow style={{ height: "40px" }}>
              <TableData style={{ width: "240px" }}>Model</TableData>
              {CompareproductList.map((item) => (
                <TableData>{item.model}</TableData>
              ))}
            </TableRow>

            <TableRow>
              <TableData>Brand</TableData>
              {CompareproductList.map((item) => (
                <TableData>{item.brand} </TableData>
              ))}
            </TableRow>
            <TableRow>
              <TableData>Availability</TableData>
              {CompareproductList.map((item) => (
                <TableData>{item.availability}</TableData>
              ))}
            </TableRow>
          </TableBody>
        </Table>
      </Accordion> */}
    </div>
  );
};

export default CompareInfo;
