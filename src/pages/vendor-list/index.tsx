import { Typography} from "@mui/material";
import Link from "next/link";
import React,{ useEffect} from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import Card from "@component/Card";
 import { H2 } from "@component/Typography";
 import Grid from "@component/grid/Grid";
 import { useDispatch } from "react-redux";
import { useAppSelector } from "@redux/hooks";
import { API_BASE_URL } from "pages/api/hello";
import { storeVendorProductList } from "@redux/reducers/vendorListReducers";

 
 const VendorList = () => {
  const dispatch = useDispatch();
  const callApis = async () => {
    try {
      const [resCate] = await Promise.all([
        fetch(`${API_BASE_URL}/seller-list/`),
      ]);

      const data: any = await resCate.json();
          dispatch(storeVendorProductList(data));
         
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    callApis();
  }, []);


  const vendor = useAppSelector((state: any) => state.Vendor.productByVendor);

  
  return (
    <Typography>
            <Card>
            <Typography>
               <Typography m={3}>
              <H2 pt={3}  mb={1}>Vendors</H2>
              <Typography mb={4} style={{borderBottom :"1px solid lightgray"}}></Typography>
            
                <Grid container width="100%" spacing={6}>

                {vendor?.map((item) => (
                  <Grid item lg={2} md={2.39} sm={4} xs={4}>
                  <Link  href={`/vendor-product-list?id=${item?.id}&page=1`}>
                     <a>
                      <Card
                        display="block"
                        textAlign="center"
                        backgroundColor="#F3F3F3"
                        alignItems="center"
                        p="0.75rem"
                        boxShadow="small"
                        height="151px"
                        width="168px"
 
                        borderRadius={5}
                        hoverEffect
                      >
                      {
                        item?.logo ? (
                          <img
                          src={item?.logo}
                         alt="logo"
                         height="100%"
                        width="100%"
                       />
                        ):(
                          <></>
                        )
                      }

                      </Card>
                      <Typography textAlign="center" fontWeight="600" fontSize="16px">
                        {item?.name}
                      </Typography>
                    </a>
                  </Link>
                </Grid>               
                ))}
                </Grid>

              </Typography>
            </Typography>


          </Card>
 
    </Typography>
  );
};

VendorList.layout = NavbarLayout;

export default VendorList;
