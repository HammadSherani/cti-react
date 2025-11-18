import footerlogo from '../../../assets/images/logo/logo-dark.png';
import { Link, useNavigate } from 'react-router-dom';
// import payments from '../../../assets/images/all-img/footer-payments.png';
// import AppStore from '../../../assets/images/app/appstore.png';
// import AppleStore from '../../../assets/images/app/applestore.png';
import { websiteRoutes } from '../../../constant/routes';
import { useSelector } from 'react-redux';
import { Icon } from '@iconify/react';
import { useDispatch } from 'react-redux';
import { updateFilter } from '../../../store/product/slice';

function Footer() {
  const { categories } = useSelector((state) => state.categories);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleCategoryClick = (id) => {
    dispatch(updateFilter({ category_id: id }));
    navigate('/product');
  };
  return (
    <>
      <footer className="text-gray-300 sm:px-2 bg-[#2c2c2c]  body-font">
        <div className="container  lg:px-5 md:px-3 px-2 py-16 mx-auto flex items-center lg:items-start flex-col">
          <div className="grid xl:grid-cols-12 w-full lg:grid-cols-10 md:grid-cols-8 sm:grid-cols-6 grid-cols-1  gap-5 gap-y-10">
            <div className="md:col-span-4 col-span-12 w-full md:text-left space-y-4 ">
              <div className="w-full flex justify-center xs:justify-start">
                <Link to={websiteRoutes.home}>
                  <img className="h-[100px]" src={footerlogo} alt="" />
                </Link>
              </div>
              <h1 className="text-lg font-medium text-gray-300  text-center xs:text-start mt-2">
                Quick Commerce (Q-Commerce): <br /> The Future of E-Commerce
              </h1>
              <h1 className="text-base sm:text-lg font-medium sm:text-start text-center text-white">Follow Us:</h1>
              <div className="flex items-center gap-3 text-[#FAA525]">
                <button className="flex items-center justify-center p-2 border border-[#FAA525] transition-all duration-200 ease-in rounded-full">
                  <Icon icon="ri:facebook-fill" />
                </button>
                <button className="flex items-center justify-center p-2 border border-[#FAA525] transition-all duration-200 ease-in rounded-full">
                  <Icon icon="bi:instagram" />
                </button>
                <button className="flex items-center justify-center p-2 border border-[#FAA525] transition-all duration-200 ease-in rounded-full">
                  <Icon icon="ic:outline-whatsapp" />
                </button>
                <button className="flex items-center justify-center p-2 border border-[#FAA525] transition-all duration-200 ease-in rounded-full">
                  <Icon icon="foundation:social-amazon" />
                </button>
              </div>
            </div>
            <div className="md:col-span-8 col-span-12 grid grid-cols-3 space-y-4 md:space-y-0">
              <div className="md:col-span-1 sm:col-span-3 col-span-3 flex flex-col items-center xs:items-start gap-3">
                <h1 className="text-2xl font-medium text-white">Customer Care</h1>
                <ul className="flex flex-col items-center xs:items-start gap-1">
                  <Link to={websiteRoutes.helpCenter}>
                    <li className="footer-link">Help Center</li>
                  </Link>
                  <Link to={websiteRoutes.purchaseProtection}>
                    <li className="footer-link">Purchase Protection</li>
                  </Link>

                  <Link to={websiteRoutes.termsAndConditions}>
                    <li className="footer-link">Terms & Conditions</li>
                  </Link>
                  <Link to={websiteRoutes.privacyPolicy}>
                    <li className="footer-link">Privacy Policy</li>
                  </Link>
                  <Link to={websiteRoutes.faq}>
                    <li className="footer-link">FAQs</li>
                  </Link>
                  <Link to={websiteRoutes.sellerLogin}>
                    <li className="footer-link">Login as Shop</li>
                  </Link>
                  {/* <Link to={websiteRoutes.resellerLogin}>
                    <li className="footer-link">Login as Restaurant</li>
                  </Link> */}
                </ul>
              </div>
              <div className="md:col-span-1 sm:col-span-3 col-span-3 flex flex-col items-center xs:items-start gap-3">
                <h1 className="text-2xl font-medium  text-white">Integrate</h1>
                <ul className="flex flex-col items-center xs:items-start gap-1">
                  <Link to={websiteRoutes.about}>
                    <li className="footer-link">About Us</li>
                  </Link>
                  <Link to={websiteRoutes.sellerListing}>
                    <li className="footer-link">Shops</li>
                  </Link>
                  <Link to={websiteRoutes.productListing}>
                    <li className="footer-link">Products</li>
                  </Link>
                  <Link to={websiteRoutes.contact}>
                    <li className="footer-link">Contact Us</li>
                  </Link>
                  {/* <Link to={websiteRoutes.resellerListing}>
                    <li className="footer-link">Restaurants</li>
                  </Link> */}
                  <Link to={websiteRoutes.itemListing}>
                    <li className="footer-link">Items</li>
                  </Link>
                  <Link to={websiteRoutes.mall}>
                    <li className="footer-link">Outlets</li>
                  </Link>
                </ul>
              </div>
              <div className="md:col-span-1 sm:col-span-3 col-span-3 flex flex-col items-center xs:items-start gap-3">
                <h1 className="text-2xl font-medium text-white">Category</h1>

                <ul className="flex flex-col items-center xs:items-start gap-1">
                  {categories.slice(0, 6).map((item) => (
                    <button onClick={() => handleCategoryClick(item.id)} key={item.id}>
                      <li className="footer-link">{item.name}</li>
                    </button>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="bg-gray-200">
        <div className="container flex flex-col lg:flex-row justify-between  items-center py-2">
          <div className=" flex   ">
            <p className=" text-sm md:text-base my-5 sm:text-start text-center ">Copyright © 2024 - 2025 Integrate. All rights reserved.</p>
          </div>
          {/* <div className="lg:col-span-3 md:col-span-5 sm:col-span-6 col-span-12 flex  items-center gap-2">
            <h1 className="text-base sm:text-lg font-medium  sm:text-start text-center">We Accept:</h1>

            <img className="w-[200px] sm:w-[250px] md::w-[300px]" src={payments} alt="payment logos" />
          </div> */}
        </div>
      </div>
    </>
  );
}

export default Footer;
