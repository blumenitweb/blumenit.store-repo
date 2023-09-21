import Box from "@component/Box";
import Card from "@component/Card";
import Container from "@component/Container";
 import Image from "@component/Image";
import Table from "@component/table/table";
import Typography, { H2, Paragraph, Span } from "@component/Typography";
import Grid from "@component/grid/Grid";
import React, { useRef, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import { useAppSelector } from "@redux/hooks";
import styled from "@emotion/styled";

const index = () => {
  const homeInfo = useAppSelector((state) => state.homeData.homeInfo);
  const printRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });
  useEffect(() => {
    handlePrint();
  }, []);

  return (
    <Container>
      <Card
       ref={printRef}
        mt="100px"
        p="40px 40px"
        boxShadow="regular"
        bg="primary.white"
      >

        <Grid container spacing={6}>
          <Grid item lg={6} md={6} sm={12} xs={12}>
          <Box cursor="pointer">
            <Image
              width="220"
              height="80"
              src={homeInfo[0]?.header_logo}
              alt="logo"
            />
          </Box>



          </Grid>

          <Grid item lg={6} md={6} sm={12} xs={12}>
          <Box>
            <H2 color="black">Blumen Computer Trading LLC.</H2>
            <Typography justifyContent="space-between" alignItems="center">
              <Paragraph color="black" fontWeight="bold">
                Phone :
                <Span fontWeight="normal" pr="10px">
                  {" "}
                  {homeInfo[0]?.phone}
                </Span>
              </Paragraph>
              <Paragraph color="black" fontWeight="bold">
                Email :<Span fontWeight="normal"> {homeInfo[0]?.email}</Span>
              </Paragraph>
            </Typography>
            <Paragraph color="black" fontWeight="bold">
              Website :<Span fontWeight="normal"> https://blumenit.com/</Span>
            </Paragraph>
          </Box>



          </Grid>
        </Grid>

 
        <Box mt={5}>
          <TableItem   >
          <Table />


          </TableItem>
         </Box>
      </Card>
    </Container>
  );
};

export const TableItem =styled.div`
overflow-x: auto;


`

export default index;
