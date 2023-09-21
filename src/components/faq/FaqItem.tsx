import React, { useState,useEffect } from "react";
import Card from "@component/Card";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import Icon from "@component/icon/Icon";
import Typography from "../Typography";
import {StyledFaq} from "./FaqStyle";
import { useAppSelector } from "@redux/hooks";
import { API_BASE_URL } from "pages/api/hello";
import { useDispatch } from "react-redux";
import { setFaqItems } from "@redux/reducers/homeReducer";
import Spinner from "@component/Spinner";


const FaqItem: React.FC = () => {
  const [faqTitle, setFaqTitle] = useState(0);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);



  const callApis = async () => {
    try {
      const [footer] = await Promise.all([
        fetch(`${API_BASE_URL}/faq-data/`),
      ]);

       const data: any = await footer.json();
       dispatch(setFaqItems(data?.faqs_serializer));
       setLoading(false);

        } catch (error) {
      console.log(error);
    }
  };

 


 
  useEffect(() => {
    callApis();
  }, []);




const FaqData = useAppSelector((state) => state.homeData?.faqItems);

  if (loading) return<Typography  style={{display:"flex",justifyContent:"center"}}>
  <Spinner />
</Typography> 

  return (
    <StyledFaq>
      <Grid container spacing={3}>
        {FaqData ? (
          <>
          <Grid item xs={12} md={5} sm={6}>
          {FaqData?.map((item, ind) => (
            <Card
              cursor="pointer"
              key={ind}
              mt={2}
              py="13px"
              px={3}
              onClick={() => setFaqTitle(ind)}
              className={faqTitle === ind ? "selected" : ""}
            >
              <FlexBox justifyContent="space-between">
                <Typography fontSize={14} fontWeight={600}>
                  {item?.question}
                </Typography>
                <Icon variant="small">chevron-right</Icon>
              </FlexBox>
            </Card>
          ))}
        </Grid>


        <Grid item xs={12} md={7} sm={6}>
          <Typography mt={2}  >

          {faqTitle === faqTitle && (
              <Typography p={3} borderRadius="6px" backgroundColor="white" className="" fontSize={14}  >
                {FaqData && FaqData[faqTitle]?.answer}
              </Typography>

                  )}
             
          </Typography>
        </Grid>
          </>
        ) : (
          <span  style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            marginTop: "20px",
            marginBottom: "20px",
            marginLeft: "50%",

          }}>
            No Data Found
          </span>
        )}
      </Grid>
    </StyledFaq>
  );
};

export default FaqItem;
