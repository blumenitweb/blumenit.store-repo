import React, { useEffect, useState } from "react";
import Spinner from "@component/Spinner";
import Card from "@component/Card";
import Typography from "../Typography";
import styled from "styled-components";
import { useRouter } from "next/router";
import { API_BASE_URL } from "pages/api/hello";
 const CustomerService: React.FC = () => {

  const [customerService, setcustomerService] = useState<any>({});
  const [loading, setLoading] = useState(true);

    const router = useRouter();
    const { id } = router.query;

    
  
    const callApis = async () => {
        try {
          const [CustomerServiceCate] = await Promise.all([
            fetch(`${API_BASE_URL}/footer-data/`),
          ]);
      
          const data: any = await CustomerServiceCate.json();    
          const obj = data?.customer_service?.find(item => item.id == id);      
          if (obj) {
            setLoading(false);
            setcustomerService(obj);
          }
         } catch (error) {
          console.log(error);
        }
      };
      
      useEffect(() => {
        callApis();
      }, [id]);
       
  if (loading) return<Typography  style={{display:"flex",justifyContent:"center"}}>
    <Spinner />
  </Typography> 
  return (

    
    <Information>
      <Typography
        className="termDescription termTitle"
        fontSize={30}
        fontWeight="bold"
        color="#000000"
      >
      {customerService?.title}
      </Typography>
      <Card mt={3} py={4} className="termDescription">
        <Typography dangerouslySetInnerHTML={{ __html: customerService?.content && customerService?.content.trim() }}>

        </Typography>
        
      </Card>
    </Information>
  );
};

export const Information = styled.div`
  .termDescription {
    padding-left: 40px;
    padding-right: 40px;
  }

  @media (max-width: 426px) {
    .termDescription {
      padding-left: 10px;
      padding-right: 10px;
    }

    .termTitle {
      font-size: 22px;
    }
  }
`;

export default CustomerService;
