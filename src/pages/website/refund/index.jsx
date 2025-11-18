import Breadcrumbs from "../../../components/websitePartials/breadcrumb";

const Refund = () => {
  return (
    <div className="container w-[100%] xs:w-[80%] sm:w-[70%] lg:w-[60%] mt-12 mb-24">
      <Breadcrumbs currentLink="Refund Policy" />
      <h1 className="text-center text-main text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-10">
        Refund Policy
      </h1>
      <h6 className="mt-4">Refund Eligibility:</h6>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Refunds are eligible for products purchased directly through the
        Q-Commerce platform.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        To be eligible for a refund, the product must be in its original
        condition and packaging, unused, and returned within 7 days from the
        date of purchase.
      </p>
      <h6 className="mt-4">Refund Process:</h6>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        To initiate a refund, users must contact Q-Commerce customer support at{" "}
        <a
          href="mailto:support@Q-Commerce.com"
          className="text-blue-500 underline"
        >
          support@Q-Commerce.com
        </a>{" "}
        within the specified refund period.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Users will be required to provide proof of purchase and details
        regarding the reason for the refund request.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Once the refund request is approved, users will be provided with
        instructions for returning the product.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Refunds will be processed within 7 business days after the returned
        product is received and inspected.
      </p>
      <h6 className="mt-4">Refund Method:</h6>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Refunds will be issued to the original payment method used for the
        purchase.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        In case the original payment method is no longer valid, users may be
        issued a refund in the form of store credit or an alternative payment
        method.
      </p>
      <h6 className="mt-4">Non-Refundable Items:</h6>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Certain items may not be eligible for refunds, including but not limited
        to:
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Digital products or downloads.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">Perishable goods.</p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Products marked as final sale or clearance.
      </p>
      <h6 className="mt-4">Shipping Costs:</h6>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Shipping costs incurred for the initial purchase are non-refundable
        unless the return is due to an error on the part of Q-Commerce or the
        seller.
      </p>
      <h6 className="mt-4">Damaged or Defective Products:</h6>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        If the received product is damaged or defective, users must notify
        Q-Commerce customer support immediately upon receipt.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Users may be required to provide photographic evidence of the damaged or
        defective product.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Depending on the circumstances, users may be eligible for a replacement
        product or a full refund, including shipping costs.
      </p>
      <h6 className="mt-4">Changes to Refund Policy:</h6>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Q-Commerce reserves the right to modify or update this Refund Policy at
        any time without prior notice.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        Users are encouraged to review the Refund Policy periodically for any
        changes or updates.
      </p>
      <p className="mt-1 xs:mt-2  md:text-sm text-xs">
        For any further inquiries or assistance regarding refunds, please
        contact Q-Commerce customer support at{" "}
        <a
          href="mailto:support@Q-Commerce.com"
          className="text-blue-500 underline"
        >
          support@Q-Commerce.com
        </a>
      </p>
    </div>
  );
};

export default Refund;
