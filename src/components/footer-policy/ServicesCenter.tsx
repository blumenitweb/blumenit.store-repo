import Card from "@component/Card";
import Typography from "../Typography";
import styled from "styled-components";
const ServicesCenter: React.FC = () => {
  return (
    <Service>
      <Typography
        className="termDescription termTitle"
        fontSize={30}
        fontWeight="bold"
        color="#000000"
      >
Servicing Condition & Repairs Policy      </Typography>
      <Card mt={3} py={2} pb={4} className="termDescription">
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        If your item is eligible for repair, you will be able to raise the warranty request through the Service Requests page in your Microless user account. BLUMENIT warranty team shall contact you within 24 hours for claim validation and troubleshooting. If the issue is still unresolved, we will send a courier to collect the defective item from you free of charge.
        </Typography>
      
        

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        How long will the repair take?
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        When the approved repair vendor receives your item, it will be inspected and the issue will be diagnosed. If the defect is covered by the warranty, you should receive your item within 18 business days, but could take slightly longer.
        </Typography>
      

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        How much will the repair cost?
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        If your item is still under warranty and the problem is covered by the warranty, and the warranty has not been voided, then your item will be repaired for free.

        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        If your item can't be repaired but is still under the manufacturer's warranty, we will issue a replacement (from the same seller) or, if a replacement isn't available, you will be refunded in full.

        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}>
        If the problem is not covered by the warranty, or if the warranty has been voided (for example if the item has been accidentally damaged), you will be contacted by the approved repair vendor with a quote for repair fees, if the repair is possible. You can decide whether to ask the approved repair vendor to proceed with the repair at an additional cost, or have the item returned to you free of charge. Payment for such repairs, including any applicable delivery charges, will have to be paid on delivery.

        </Typography>

         <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
         Servicing Condition:

        </Typography>


        <Typography fontSize={16} fontWeight="regular" pt={3}>
        -   Product Warranty commences from the Date of the Invoice, normally for a period of 1 Year unless specified otherwise.
        </Typography>
        <Typography fontSize={16} fontWeight="regular"  >
        -   We will only be the facilitator of this service and primary responsibility for warranty service rests with the brand / manufacturer / distributor. 

        </Typography>
 
         <Typography fontSize={16} fontWeight="regular"  >
         -   Warranty is applicable within the limits of UAE only unless specified otherwise.

         </Typography>
         <Typography fontSize={16} fontWeight="regular" >
         -   In cases of Dead on Arrival (DOA) product / Out of the Box failure, the respective service center / service provider will determine whether the product is DOA and would 
     offer either a replacement or product repair.
         </Typography>
         <Typography fontSize={16} fontWeight="regular"> 
         -    Please note that in order to repair your item and return it to you, the approved repair vendor will need your contact details. We will provide your name, e-mail address and 
     return address to the approved repair vendor, and we require them to comply with relevant data protection legislation in relation to such information. We will send your contact   
     details to the approved repair vendor only as required in connection with the repair service.

         </Typography>
         <Typography fontSize={16} fontWeight="regular"  >
         -    Not all products are covered by the warranty, always check the product listing to know if it includes warranty benefits.

         </Typography>
         <Typography fontSize={16} fontWeight="regular"   >
         -    Repair or replacement under the terms of this warranty does not provide the right to extension or renewal of the warranty period.

         </Typography>
         <Typography fontSize={16} fontWeight="regular"  >
         -    The time required to obtain device information or customer approval is not included within the Turnaround Time (TAT) of the repair process.

         </Typography>

         <Typography fontSize={16} fontWeight="regular"  >
         -    The customer confirms that all information provided during the warranty claim is correct.

         </Typography>

         <Typography fontSize={16} fontWeight="regular"  >
         -    The warranty will not be covered under the below conditions:

         </Typography>

         <Typography mx={3} fontSize={16} fontWeight="regular"  >
         <Typography fontSize={16} fontWeight="regular" >
         •   Defect or damage is the result of the customer misuse and non-abidance by the instructions for use.
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
        •   Liquid spill on the product.
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
        •   Product having un-authorized repairs.
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
        •   Using the product not for its intended purposes (e.g: using Graphic Cards for cryptocurrency mining)
        </Typography>
          
         </Typography>
         <Typography fontSize={16} fontWeight="regular"  >
         -    The customer shall ensure that the item is packed in its original box or wrapped safely to avoid any damage during transit. If the packaging is not done safely which leads to   
     damage, Microless will not be responsible for the same and the claimed item will be returned to the customer without servicing.
         </Typography>
 
      </Card>
    </Service>
  );
};

export const Service = styled.div`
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

export default ServicesCenter;
