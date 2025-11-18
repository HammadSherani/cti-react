import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import AboutImage from '../../../assets/images/banner/purchase protection.jpg';

const PurchaseProtection = () => {
  return (
    <div>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      ></div>
      <div className="container w-[100%] xs:w-[80%] sm:w-[70%] lg:w-[60%] mt-12 mb-24">
        <Breadcrumbs currentLink="purchase-protection" />
        <h1 className="text-center text-main text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-10">Purchase Protection</h1>
        <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 md:text-sm text-xs">
          At Ecommerce, we strive to ensure a secure and satisfactory shopping experience for all our users. Our Purchase Protection policy outlines the measures we take to
          safeguard your purchases made through our platform:
        </p>
        <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 md:text-sm text-xs">
          Product Authenticity Guarantee: We guarantee that all products listed on Ecommerce are authentic and accurately represented by the Sellers and Resellers. If you receive a
          counterfeit or misrepresented product, you are eligible for a refund or exchange, subject to our investigation.
        </p>
        <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 md:text-sm text-xs">
          Dispute Resolution: In case of any dispute regarding a purchase, Ecommerce provides a mediation platform to facilitate communication between the buyer and the seller. Our
          customer support team is available to assist you in resolving any issues that may arise.
        </p>
        <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 md:text-sm text-xs">
          Refund and Return Policy: If you are dissatisfied with your purchase for any reason, you may be eligible for a refund or return according to the policies set by the
          Seller or Reseller. Ecommerce will assist you in initiating the refund or return process and ensure a smooth resolution.
        </p>
        <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 md:text-sm text-xs">
          Payment Protection: Your payment transactions are securely processed by trusted third-party payment processors. In the event of any payment-related issues, Ecommerce will
          work with the payment processor to resolve the issue and ensure that your payment is processed securely.
        </p>
        <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 md:text-sm text-xs">
          Privacy and Security: We are committed to protecting your privacy and maintaining the security of your personal information. Your payment details and other sensitive
          information are encrypted and securely stored according to industry standards.
        </p>
        <p className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 md:text-sm text-xs">
          By using Ecommerce, you agree to abide by our Purchase Protection policy and cooperate with us in resolving any disputes or issues related to your purchases. If you have
          any questions or concerns regarding your purchase or our Purchase Protection policy, please don&apos;t hesitate to contact our customer support team at{' '}
          <a href="mailto:info@ecommerce.com" className="text-blue-500 underline">
            info@ecommerce.com
          </a>
          . We are here to assist you every step of the way.
        </p>
      </div>
    </div>
  );
};

export default PurchaseProtection;
