import Card from "@component/Card";
import Typography from "../Typography";
import styled from "styled-components";
const Shipping: React.FC = () => {
  return (
    <Service>
      <Typography
        className="termDescription termTitle"
        fontSize={30}
        fontWeight="bold"
        color="#000000"
      >
Shipping and Delivery     </Typography>
      <Card mt={3} py={2} pb={4} className="termDescription">
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        When you place an order with us, we will do our best to get your items to you as soon as possible. If for any reason your item does not arrive by the estimated delivery date, we will contact you to provide you with a status update.
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        We have contracted with multiple shipping providers to provide several options for our customers to choose from. Customers can track their shipments through the service providers' tracking system for a more accurate delivery time frame. Upon shipment of the order, the customer receives the tracking information including the tracking number of the shipment to track with the shipping service provider.
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        Currently BLUMENIT ship to following countries, should you wish to receive goods in countries not mentioned in the list, please contact our customer service.
        </Typography>
      
        

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        We ship to following countries:
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        UNITED ARAB EMIRATES, LEBANON, NIGERIA, ARMENIA, OMAN, TURKEY, GHANA, UZBEKISTAN, INDIA, LIBYA, NAMIBIA, TOGO, BANGLADESH, EGYPT, KENYA, GEORGIA, PAKISTAN, ALGERIA, TAJIKISTAN, KYRGYZSTAN, KUWAIT, MOROCCO, UGANDA, QATAR, SAUDI ARABIA, TUNISIA, TANZANIA, TURKMENISTAN, JORDAN, CONGO, AZERBAIJAN
BAHRAIN.        </Typography>
      

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        Payment Methods Accepted:
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        Currently BLUMENIT accepts the following methods of payment for all computer components through our secure payment provider gateway.

        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>

        All types of credit and debit cards of Middle East<br/>
Installments by Payfort (SOON will continue)<br/>
Bank wire transfer<br/>
Bank Cash Deposit<br/>
Cash on Delivery<br/>
We may require additional verification on all credit card orders placed through the BLUMENIT system.

        </Typography>

        

         <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
         Shipping Options:

        </Typography>


        <Typography fontSize={16} fontWeight="regular" pt={3}>
        BLUMENIT.com has contracted with premium shipping providers. All goods will be delivered via the BLUMENIT delivery cycle. All orders must be received by the BLUMENIT system no later than Monday or Thursday at 6:00pm. Once components arrive at the BLUMENIT office will be shipped through our providers immediately. Customers can track their shipment through the service provider's tracking system for a more accurate delivery time frame.        </Typography>
        
        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        Estimated Delivery Times:

        </Typography>
        
        <Typography fontSize={16} fontWeight="regular" pt={3}  >
        When you order your gear through BLUMENIT, we will do our best to get your items to you as soon as possible. If for any reason your item does not arrive by the estimated delivery date, we will contact you at the email address you provided with a status update and modified delivery estimate.

        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}  >
        Currently BLUMENIT ships products five times per week and the orders get delivered within 2-4 working days after ordering. International customers please kindly add an additional 1-3 working days for courier delivery.
        </Typography>

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        Late or missing refunds:

        </Typography>
        
        <Typography fontSize={16} fontWeight="regular" pt={3}  >
        •   If you haven’t received a refund yet, first check your bank account again.<br/>
•   Then contact your credit card company, it may take some time before your refund is officially posted.<br/>
•   Next contact your bank. There is often some processing time before a refund is posted.<br/>
•   If you’ve done all of this and you still have not received your refund yet, please contact us at  (email address) .

        </Typography>

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        Sale items:

        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}  >
        Only regular priced items may be refunded. Sale items cannot be refunded.
        </Typography>

        
        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        Shipping returns:

        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}  >
        To return your product, you should mail your product to: (physical address).You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}  >
        Depending on where you live, the time it may take for your exchanged product to reach you may vary. If you are returning more expensive items, you may consider using a trackable shipping service or purchasing shipping insurance. We don’t guarantee that we will receive your returned item.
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

export default Shipping;
