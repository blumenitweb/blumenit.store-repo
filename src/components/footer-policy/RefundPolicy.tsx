import Card from "@component/Card";
import Typography from "../Typography";
import styled from "styled-components";
const RefundPolicy: React.FC = () => {
  return (
    <Service>
      <Typography
        className="termDescription termTitle"
        fontSize={30}
        fontWeight="bold"
        color="#000000"
      >
        Refund and Return Policy{" "}
      </Typography>
      <Card mt={3} py={2} pb={4} className="termDescription">
        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
          Refund Policy:
        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}>
          Whether you ordered the wrong item or realized later that you wanted
          to change, Blumenit offers a no-hassle return and exchange policy to
          help you get the right item you need for your system.{" "}
        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}>
          Unless it is specifically stated on a product page, the following
          policy applies to all Blumenit purchases:
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
          - Claim any damaged, wrong, or missing items on delivery within 1
          working day.
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
          - Returns and exchange are valid within 14 days after your purchase.
        </Typography>

        <Typography fontSize={16} fontWeight="regular">
          - You must provide the original Invoice.
        </Typography>

        <Typography fontSize={16} fontWeight="regular">
          - Please contact Customer Service by phone or mail before sending the
          item.
        </Typography>

        <Typography fontSize={16} fontWeight="regular">
          - There is no return or exchange for assembled gaming PC or assembled
          parts by customers; Items should be in the original sealed packaging.
        </Typography>

        <Typography fontSize={16} fontWeight="regular">
          - Delivery charges for returning an item(s) are to be paid and are the
          responsibility of the customer.
        </Typography>

        <Typography fontSize={16} fontWeight="regular">
          - The product itself must be 100% intact and in the same condition it
          was when it was sold.
        </Typography>

        <Typography fontSize={16} fontWeight="regular">
          - All original packaging must be unopened and in the condition it was
          provided to you. Any packaging materials included with your purchase
          that include disks, CDs, manuals, materials, warranty cards and
          digital media … etc must be returned with the item.
        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}>
          The following items do not qualify for a refund or exchange under this
          policy:
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
          - Accessories
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
          - Software products
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
          - Cartridges
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
          - Toners
        </Typography>
        <Typography fontSize={16} fontWeight="regular">
          - Refunds will be done only through the Original Mode of Payment.
        </Typography>

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
          Canceling an order:
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
          To request for order cancellation, please notify us either by phone,
          email, WhatsApp, live chat, or through our social media pages. If you
          decide to cancel the order, please do so as soon as possible. If you
          could let us know the reason for cancellation, we will improve our
          service and perhaps do things a little better next time.
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
          We will happily do refunds, returns and replacements for all
          stationery products except products on specific quote based orders
          within the UAE. No refund or exchange is possible for specific quote
          based orders, specifically requested items and orders from outside the
          UAE. Returns and replacements also may not be possible for office
          equipment, toners and ink etc. If any product is faulty on delivery,
          we will replace it with a new product. Any refunds will only be made
          onto the original mode of payment.
        </Typography>

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
          Additional Refund Conditions:
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
          If your item is still under warranty and the problem is covered by the
          warranty, and the warranty has not been voided, then your item will be
          repaired for free.
        </Typography>
        <Typography fontSize={16} fontWeight="regular" pt={3}>
          We accept returns within 7 days of receipt, only if their delivery
          packaging has not been opened or the products are damaged or the wrong
          product. Please notify us and return the box in its original
          packaging. In such instances, we will endeavor to send you another or
          refund the payment.
        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}>
          We can only accept returns of products that have not been tampered
          with, are sealed and remain in the original packaging. We will arrange
          to pick up the product, verify the claim, and once the claim is
          processed, we will issue a full refund or provide a replacement. This
          usually is always resolved within 72 hours. Please note that we
          reserve the right to refuse any returned shipments if the product has
          been used or tampered with.
        </Typography>

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
          Payment refunds:
        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}>
          Refunds are processed within 2-4 working days after the product is
          returned, inspected, and is accepted for a return. Refunds will be
          done only through the original mode of payment. Refunds to a
          credit/debit card may take up to 10 business days to arrive. Refunds
          to a bank account usually take 1-5 business days to arrive to your
          bank account.{" "}
        </Typography>

        <Typography pt={4} fontSize={17} fontWeight="bold" color="#000000">
          Exchanges:
        </Typography>

        <Typography fontSize={16} fontWeight="regular" pt={3}>
          We only replace items if they are defective or damaged. If you need to
          exchange it for the same item, send us an email at (email address) and
          send your item to: (physical address).{" "}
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

export default RefundPolicy;
