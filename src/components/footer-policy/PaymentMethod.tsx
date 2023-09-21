import Card from "@component/Card";
import Typography from "../Typography";
import styled from "styled-components";
const PaymentMethod: React.FC = () => {
  return (
    <Service>
      <Typography
        className="termDescription termTitle"
        fontSize={30}
        fontWeight="bold"
        color="#000000"
      >
Payment Methods   </Typography>
      <Card mt={3} py={2} pb={4} className="termDescription">
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        You agree to provide current, complete, and accurate purchase and account information for all purchases of the Marketplace Offerings made via the Site. You further agree to promptly update account and payment information, including email address, payment method, and payment card expiration date, so that we can complete your transactions and contact you as needed. Sales tax will be added to the price of purchases as deemed required by us. We may change prices at any time. 
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        You agree to pay all charges at the prices then in effect for your purchases and any applicable shipping fees, and you authorize us to charge your chosen payment provider for any such amounts upon placing your order. We reserve the right to correct any errors or mistakes in pricing, even if we have already requested or received payment.
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        We reserve the right to refuse any order placed through the Site. We may, in our sole discretion, limit or cancel quantities purchased per person, per household, or per order. These restrictions may include orders placed by or under the same customer account, the same payment method, and/or orders that use the same billing or shipping address. We reserve the right to limit or prohibit orders that, in our sole judgment, appear to be placed by dealers, resellers, or distributors.
        </Typography>
        
        

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
        Payment refunds
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        Refunds are processed within 2-4 working days after the product is returned, inspected, and is accepted for a return. Refunds will be done only through the original mode of payment. Refunds to a credit/debit card may take up to 10 business days to arrive. Refunds to a bank account usually take 1-5 business days to arrive to your bank account.
        </Typography>
      
        <Typography fontSize={16} fontWeight="regular" pt={3}>
        You acknowledge and agree that BLUMENIT shall endeavor to give you notice for any amendment to this User Agreement that materially increases your obligations or decreases your rights. You acknowledge and agree that we, at our sole discretion and without liability, may make amendments at any time with immediate effect by posting a notice of the amendment on blumenit.com.         </Typography>
      
       
 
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

export default PaymentMethod;
