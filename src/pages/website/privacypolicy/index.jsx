import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import AboutImage from '../../../assets/images/banner/privacy.jpg';
const PrivacyPolicy = () => {
  return (
    <div>
      <div
        style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] sm:h-[450px] "
      ></div>
      <div className="container w-[100%] xs:w-[80%] sm:w-[70%] lg:w-[60%] mt-12 mb-24">
        <Breadcrumbs currentLink="Privacy Policy" />
        <h1 className="text-center text-main text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-10">Privacy Policy</h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-lg font-semibold mt-2 text-center">
          This Privacy Policy describes how Ecommerce collects, uses, and discloses your personal information when you use our video e-commerce platform. It also describes the
          choices you have associated with your data.
        </p>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">1. Information We Collect</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p className="font-semibold">A. Information You Provide:</p>
            <p>
              Account Information: When you create a seller, true commerce, or user account, you may provide information such as your name, email address, phone number, billing
              address, and shipping address.
            </p>
            <p>
              Product Information: Sellers and true commerces may provide information about the products they offer, including video descriptions, product specifications, pricing,
              and inventory levels.
            </p>
            <p>Payment Information: We use a third-party payment processor to handle all financial transactions. We do not store your full credit card information.</p>
            <p>Communications: We may collect information when you communicate with us, such as through our customer support channels or when you leave reviews on products.</p>
            <p className="font-semibold">B. Information Collected Automatically:</p>
            <p>
              Device Information: When you access the Platform, we may collect information about your device, such as your IP address, operating system, browser type, and referring
              URL.
            </p>
            <p>Usage Data: We may collect information about your activity on the Platform, such as the products you view, your search queries, and your purchase history.</p>
            <p>Cookies and Similar Technologies: We use cookies and similar technologies to track activity on the Platform and hold certain information.</p>
          </div>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">2. How We Use Your Information</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p>Provide and operate the Platform.</p>
            <p>Process your orders and transactions.</p>
            <p>Send you important information about the Platform, such as updates, security alerts, and support messages.</p>
            <p>Communicate with you about your account, orders, and requests.</p>
            <p>Tailor your experience on the Platform.</p>
            <p>Personalize advertising and marketing communications (with your consent).</p>
            <p>Analyze how you use the Platform to improve our services.</p>
            <p>Comply with legal and regulatory requirements.</p>
          </div>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">3. Sharing Your Information</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p>
              We may share your information with third-party service providers who help us operate the Platform, such as payment processors, data storage providers, and marketing
              service providers. We will only share your information with these third parties to the extent necessary to provide these services.
            </p>
            <p>We may also disclose your information if required by law or to protect the rights, property, or safety of ourselves or others.</p>
          </div>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">4. Your Choices</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p>You have several choices about your information:</p>
            <p>Account Information: You can access and update your account information at any time by logging into your account.</p>
            <p>Communications: You can opt out of receiving marketing communications from us by following the unsubscribe instructions in those communications.</p>
            <p>Cookies: You can control cookies through your web browser settings.</p>
          </div>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">5. Data Security</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p>We take steps to protect your information from unauthorized access or disclosure. However, no website or internet transmission is completely secure.</p>
          </div>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">6. Children&apos;s Privacy</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p>
              Our Platform is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian
              and you believe your child has provided us with personal information, please contact us.
            </p>
          </div>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">7. Changes to this Privacy Policy</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on the Platform.</p>
          </div>
        </div>
        <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 text-gray-900">
          <h6 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">8. Contact Us</h6>
          <div className="flex flex-col gap-2 text-xs sm:text-sm mt-3">
            <p>
              If you have any questions about this Privacy Policy, please contact us at:{' '}
              <a href="mailto:info@Ecommerce.com" className="text-blue-500 underline">
                info@Ecommerce.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
