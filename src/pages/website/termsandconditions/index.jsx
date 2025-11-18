import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import AboutImage from '../../../assets/images/banner/terms.jpg';
const TermsAndCondition = () => {
  return (
    <div>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      ></div>
      <div className="container w-[100%] xs:w-[80%] sm:w-[70%] lg:w-[60%]  mt-12 mb-24">
        <Breadcrumbs currentLink="Terms And Conditions" />
        <h1 className="text-center text-main text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-10">Terms & Conditions</h1>
        <p className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900 text-xs sm:text-sm">
          Welcome to Ecommerce, a true commerce & e-commerce platform that allows Sellers and True Commerce to offer products and Users to discover and purchase them. These Terms
          and Conditions govern your access to and use of the Platform.
        </p>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">1. Acceptance of Terms</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            By accessing or using the Platform, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access or use the Platform.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">2. User Accounts</h6>
          <p className="font-semibold">A. Seller Accounts:</p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            To become a Seller, you must be 18 years of age or older and have the legal capacity to enter into a binding contract.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">You are responsible for maintaining the accuracy and completeness of your Seller information.</p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            You are solely responsible for all products you offer on the Platform, including their description, pricing, and quality.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">You must comply with all applicable laws and regulations regarding the sale of your products.</p>
          <p className="font-semibold">B. True Commerce Accounts:</p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            To become a True Commerce, you must have a valid True Commerce account and a separate agreement with the user you are reselling for.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            You are responsible for complying with the terms of your agreement with the user, including pricing and marketing restrictions.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">You are responsible for representing the user&apos;s products accurately on the Platform.</p>
          <p className="font-semibold">C. User Accounts:</p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">To create a User account, you must be 18 years of age or older (or the legal age in your jurisdiction).</p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">You are responsible for maintaining the confidentiality of your account credentials.</p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">3. Content Ownership</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            Ecommerce owns all intellectual property rights associated with the Platform, including its software, design, and content.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            Sellers and True Commerce retain ownership of their intellectual property rights in their product listings and videos.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            By submitting content to the Platform, you grant Ecommerce a non-exclusive, royalty-free license to use, reproduce, modify, publish, and distribute your content on the
            Platform.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">4. Orders and Transactions</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            All orders are placed directly between Users and Sellers/True Commerces. Ecommerce does not act as a seller of any products.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            Payment processing is handled by a third-party payment processor. Ecommerce is not responsible for any issues related to payment processing.
          </p>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            Users are responsible for reviewing product descriptions, pricing, and shipping information before placing an order.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">5. User Conduct</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            You agree to use the Platform in a lawful and ethical manner. You are prohibited from:
            <ul className="ml-4 list-disc">
              <li>Uploading illegal or infringing content.</li>
              <li>Abusing the Platform&apos;s functionality.</li>
              <li>Harassing or harming other users.</li>
              <li>Providing false or misleading information.</li>
            </ul>
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">6. Disclaimer of Warranties</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            The Platform is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, express or implied. Ecommerce disclaims all warranties,
            including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">7. Limitation of Liability</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            Ecommerce shall not be liable for any direct, indirect, incidental, consequential, or special damages arising out of or in any way connected with your use of the
            Platform.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">8. Termination</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">Ecommerce may terminate your access to the Platform at any time and for any reason, with or without notice.</p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">9. Governing Law</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1"></p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">10. Dispute Resolution</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1"></p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">11. Entire Agreement</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            These Terms constitute the entire agreement between you and Ecommerce with respect to your use of the Platform.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">12. Severability</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            If any provision of these Terms is held to be invalid or unenforceable, such provision shall be struck and the remaining provisions shall remain in full force and
            effect.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">13. Changes to Terms</h6>
          <p className="flex flex-col gap-1 text-xs sm:text-sm mt-1">
            Ecommerce may revise these Terms at any time by posting the revised Terms on the Platform. You are responsible for checking the Terms periodically for updates.
          </p>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">14. Contact Us</h6>
          <p className="flex  gap-1 text-xs sm:text-sm mt-1">
            If you have any questions about these Terms, please contact us at:{' '}
            <a href="mailto:info@ecommerce.com" className="text-blue-500 underline">
              info@ecommerce.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndCondition;
