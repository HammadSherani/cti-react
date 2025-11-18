import { lazy, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Aos from 'aos';

// Restaurant Dashboard
const RestaurantDashboard = lazy(() => import('./pages/restaurentdashboard'));
const RestaurantSetting = lazy(() => import('./pages/restaurentdashboard/setting'));
const RestaurantSupport = lazy(() => import('./pages/restaurentdashboard/support'));
const RestaurantSupportAdd = lazy(() => import('./pages/restaurentdashboard/support/add'));
const RestaurantItem = lazy(() => import('./pages/restaurentdashboard/item'));
const RestaurantAddItem = lazy(() => import('./pages/restaurentdashboard/item/add-item'));
const RestaurantItemFiles = lazy(() => import('./pages/restaurentdashboard/item/add-files'));
const RestaurantItemEdit = lazy(() => import('./pages/restaurentdashboard/item/edit-item'));
const RestaurantItemVariant = lazy(() => import('./pages/restaurentdashboard/item/add-variant'));
const ResellerChat = lazy(() => import('./pages/restaurentdashboard/chat'));
const RestaurantOrder = lazy(() => import('./pages/restaurentdashboard/order'));
const RestaurantOrderDetail = lazy(() => import('./pages/restaurentdashboard/order/order-info'));
// const RestaurantOrderInvoice = lazy(() => import("./pages/restaurentdashboard/order/order-invoice"));
const ResellerType = lazy(() => import('./pages/restaurentdashboard/category'));

// Seller Dashboard
const SellerDashboard = lazy(() => import('./pages/sellerdashboard'));
const Category = lazy(() => import('./pages/sellerdashboard/category'));
const SellerProduct = lazy(() => import('./pages/sellerdashboard/product'));
const AddProduct = lazy(() => import('./pages/sellerdashboard/product/add-product'));
const EditProduct = lazy(() => import('./pages/sellerdashboard/product/edit-product'));
const FilesProduct = lazy(() => import('./pages/sellerdashboard/product/add-files'));
const InventoryProduct = lazy(() => import('./pages/sellerdashboard/product/add-inventory'));
const SellerOrder = lazy(() => import('./pages/sellerdashboard/order'));
const SellerOrderInfo = lazy(() => import('./pages/sellerdashboard/order/order-info'));
const SellerOrderInvoice = lazy(() => import('./pages/sellerdashboard/order/order-invoice'));
const SellerSetting = lazy(() => import('./pages/sellerdashboard/setting'));
const SellerSupport = lazy(() => import('./pages/sellerdashboard/support'));
const AddSellerSupport = lazy(() => import('./pages/sellerdashboard/support/add'));
const AddInventory = lazy(() => import('./pages/sellerdashboard/inventory/add-inventory'));
const SellerBrand = lazy(() => import('./pages/sellerdashboard/brand'));
const SellerAddBrand = lazy(() => import('./pages/sellerdashboard/brand/add-brand'));
const SellerEditBrand = lazy(() => import('./pages/sellerdashboard/brand/edit-brand'));
const SellerMall = lazy(() => import('./pages/sellerdashboard/mall'));
const SellerMallRequest = lazy(() => import('./pages/sellerdashboard/mall/mall-request'));

// User  Dashboard
const Dashboard = lazy(() => import('./pages/userdashboard'));
const Profile = lazy(() => import('./pages/userdashboard/profile'));
const Orders = lazy(() => import('./pages/userdashboard/orders'));
const OrderInvoice = lazy(() => import('./pages/userdashboard/orders/order-invoice'));
const Wishlist = lazy(() => import('./pages/userdashboard/wishlist'));
const Settings = lazy(() => import('./pages/userdashboard/settings'));
const Support = lazy(() => import('./pages/userdashboard/support'));
const AddSupport = lazy(() => import('./pages/userdashboard/support/add'));
const OrderTrack = lazy(() => import('./pages/userdashboard/trackorder'));
const OrderInfo = lazy(() => import('./pages/userdashboard/orderinfo'));
const ReviewProduct = lazy(() => import('./pages/userdashboard/reviewProduct'));
const UserProduct = lazy(() => import('./pages/userdashboard/product'));
const UserChat = lazy(() => import('./pages/userdashboard/chat'));
// Website
const Home = lazy(() => import('./pages/website/home'));
const MallListing = lazy(() => import('./pages/website/malls'));
const MallDetail = lazy(() => import('./pages/website/mall'));
const QuickCommerce = lazy(() => import('./pages/website/quickcommerce'));
const About = lazy(() => import('./pages/website/about'));
const Contact = lazy(() => import('./pages/website/contact'));
const Product = lazy(() => import('./pages/website/product'));
const Products = lazy(() => import('./pages/website/products'));
const Item = lazy(() => import('./pages/website/item'));
const Items = lazy(() => import('./pages/website/items'));
const PrivacyPolicy = lazy(() => import('./pages/website/privacypolicy'));
const PurchaseProtection = lazy(() => import('./pages/website/purchaseProtection'));
const HelpCenter = lazy(() => import('./pages/website/helpCenter'));
const TermsAndCondition = lazy(() => import('./pages/website/termsandconditions'));
const Shop = lazy(() => import('./pages/website/shop'));
const Cart = lazy(() => import('./pages/website/cart'));
const ShopListing = lazy(() => import('./pages/website/shoplisting'));
const CompareProduct = lazy(() => import('./pages/website/compare'));
const Checkout = lazy(() => import('./pages/website/checkout'));
const Faqs = lazy(() => import('./pages/website/faqs'));
const Refund = lazy(() => import('./pages/website/refund'));
const Invoice = lazy(() => import('./pages/website/invoice'));
const WebsiteCategory = lazy(() => import('./pages/website/category'));
const Resellers = lazy(() => import('./pages/website/restaurants'));
const Restaurant = lazy(() => import('./pages/website/restaurant'));
const WebsiteSubCategory = lazy(() => import('./pages/website/subcategory'));
const SearchResults = lazy(() => import('./pages/website/searchresults'));
const PricingPlans = lazy(() => import('./pages/website/pricingplans'));
const SelectLogin = lazy(() => import('./pages/website/selectlogin'));
const Payment = lazy(() => import("./pages/website/payment"));
const PlanPayment = lazy(() => import('./pages/website/planpayment'));
const Blog = lazy(() => import('./pages/website/blog'));
const BlogListing = lazy(() => import('./pages/website/blogs'));

// User Auth
const Login = lazy(() => import('./pages/website/login'));
const Register = lazy(() => import('./pages/website/register'));
const Forgot = lazy(() => import('./pages/website/forgot'));
const Otp = lazy(() => import('./pages/website/otp'));
const ChangePassword = lazy(() => import('./pages/website/changepassword'));

// Seller Auth
const SellerLogin = lazy(() => import('./pages/website/sellerlogin'));
const SellerSignup = lazy(() => import('./pages/website/sellersignup'));
const SellerOtp = lazy(() => import('./pages/website/sellerotp'));
const SellerForgot = lazy(() => import('./pages/website/sellerforgot'));
const SellerChangePassword = lazy(() => import('./pages/website/sellerchangepassword'));

// Reseller Auth
const ResellerLogin = lazy(() => import('./pages/website/resellerLogin'));
const ResellerSignup = lazy(() => import('./pages/website/resellersignup'));
const ResellerOtp = lazy(() => import('./pages/website/resellerotp'));
const ResellerForgot = lazy(() => import('./pages/website/resellerforgot'));
const ResellerChangePassoword = lazy(() => import('./pages/website/resellerchangepassword'));

// Recover
const UserRecover = lazy(() => import('./pages/recover/user'));
const SellerRecover = lazy(() => import('./pages/recover/seller'));
const ResellerRecover = lazy(() => import('./pages/recover/reseller'));

// Layouts
import Layout from './layout/Layout';
import WebisteLayout from './layout/WebsiteLayout';
import SellerLayout from './layout/sellerLayout';
import AffiliateLayout from './layout/affiliateLayout';

import { recoverRoutes, resellerDashboardRoutes, sellerDashboardRoutes, userDashboardRoutes, websiteRoutes } from './constant/routes';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCategories } from './store/category/slice';
import { fetchCountries } from './store/country/slice';
import Error from './pages/404';
import LoginModal from './components/websitePartials/loginmodal';
import { closeAlertModal, closeLoginModal } from './store/modals/slice';
import { handleError } from './utils/function';
import axios from 'axios';
import { sessionCheck } from './constant/apiRoutes';
import { setUser } from './store/auth/store';
import Modal from './components/ui/Modal';

function App() {
  const { error } = useSelector((state) => state.categories);
  const { token } = useSelector((state) => state.auth);
  const { loginModal, alertModal } = useSelector((state) => state.modals);
  // const {config} = useSelector(state => state.streaming)
  const dispatch = useDispatch();

  useEffect(() => {
    if (error === null) {
      dispatch(fetchCategories());
      dispatch(fetchCountries());
    }
  }, [error, dispatch]);

  // useEffect(() => {
  //   const verifySession = async () => {
  //     try {
  //       const { data } = await axios.get(sessionCheck, {
  //         headers: { Authorization: token },
  //       });
  //       if (data.error === false) {
  //         return;
  //       }
  //     } catch (error) {
  //       handleError(error);
  //     }
  //   };
  //   if (token) {
  //     verifySession();
  //   }
  // }, [token]);

  useEffect(() => {
    const controller = new AbortController();
    const getSession = async () => {
      try {
        const { data } = await axios.get(sessionCheck, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          dispatch(setUser({ user: data.data.user, userType: parseInt(data.data.type), hasMall: data.data.hasMall }));
        }
      } catch (error) {
        handleError(error);
      }
    };
    if (token) {
      getSession();
    }
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    Aos.init();

    return () => { };
  }, []);

  return (
    <main className="App relative">
      <Routes>
        {/* Website */}

        <Route path="/" element={<WebisteLayout />}>
          <Route index element={<Home />} />
          <Route path={websiteRoutes.qCommerce} element={<QuickCommerce />} />
          <Route path={websiteRoutes.about} element={<About />} />
          <Route path={websiteRoutes.contact} element={<Contact />} />
          <Route path={websiteRoutes.productListing} element={<Products />} />
          <Route path={websiteRoutes.itemListing} element={<Items />} />
          <Route path={websiteRoutes.productDetails} element={<Product />} />
          <Route path={websiteRoutes.itemDetails} element={<Item />} />
          <Route path={websiteRoutes.userLogin} element={<Login />} />
          <Route path={websiteRoutes.userRegister} element={<Register />} />
          <Route path={websiteRoutes.userForgotPassword} element={<Forgot />} />
          <Route path={websiteRoutes.userOtp} element={<Otp />} />
          <Route path={websiteRoutes.userChangePassword} element={<ChangePassword />} />
          <Route path={websiteRoutes.privacyPolicy} element={<PrivacyPolicy />} />
          <Route path={websiteRoutes.purchaseProtection} element={<PurchaseProtection />} />
          <Route path={websiteRoutes.helpCenter} element={<HelpCenter />} />
          <Route path={websiteRoutes.termsAndConditions} element={<TermsAndCondition />} />
          <Route path={websiteRoutes.resellerLogin} element={<ResellerLogin />} />
          <Route path={websiteRoutes.resellerSignup} element={<ResellerSignup />} />
          <Route path={websiteRoutes.resellerOtp} element={<ResellerOtp />} />
          <Route path={websiteRoutes.resellerForgot} element={<ResellerForgot />} />
          <Route path={websiteRoutes.resellerChangePassword} element={<ResellerChangePassoword />} />
          <Route path={websiteRoutes.sellerLogin} element={<SellerLogin />} />
          <Route path={websiteRoutes.sellerSignup} element={<SellerSignup />} />
          <Route path={websiteRoutes.sellerForgotPassword} element={<SellerForgot />} />
          <Route path={websiteRoutes.sellerChangePassword} element={<SellerChangePassword />} />
          <Route path={websiteRoutes.sellerOtp} element={<SellerOtp />} />
          <Route path={websiteRoutes.sellerListing} element={<ShopListing />} />
          <Route path={websiteRoutes.sellerDetails} element={<Shop />} />
          <Route path={websiteRoutes.cart} element={<Cart />} />
          <Route path={websiteRoutes.checkout} element={<Checkout />} />
          <Route path={websiteRoutes.compare} element={<CompareProduct />} />
          <Route path={websiteRoutes.faq} element={<Faqs />} />
          <Route path={websiteRoutes.refundPolicy} element={<Refund />} />
          <Route path={websiteRoutes.invoice} element={<Invoice />} />
          <Route path={websiteRoutes.pricingPlans} element={<PricingPlans />} />
          <Route path={websiteRoutes.resellerListing} element={<Resellers />} />
          <Route path={websiteRoutes.category} element={<WebsiteCategory />} />
          <Route path={websiteRoutes.subCategory} element={<WebsiteSubCategory />} />
          <Route path={websiteRoutes.reseller} element={<Restaurant />} />
          <Route path={websiteRoutes.searchResult} element={<SearchResults />} />
          <Route path={websiteRoutes.login} element={<SelectLogin />} />
          <Route path={websiteRoutes.planPayment} element={<PlanPayment />} />
          <Route path={websiteRoutes.payment} element={<Payment />} />
          <Route path={websiteRoutes.mall} element={<MallListing />} />
          <Route path={websiteRoutes.mallDetail} element={<MallDetail />} />
          <Route path={websiteRoutes.blogDetail} element={<Blog />} />
          <Route path={websiteRoutes.blogListing} element={<BlogListing />} />
        </Route>

        {/* Website */}

        {/* User */}

        <Route path={userDashboardRoutes.dashboard} element={<Layout />}>
          <Route path={userDashboardRoutes.home} element={<Dashboard />} />
          <Route path={userDashboardRoutes.profile} element={<Profile />} />
          <Route path={userDashboardRoutes.order} element={<Orders />} />
          <Route path={userDashboardRoutes.orderTrack} element={<OrderTrack />} />
          <Route path={userDashboardRoutes.orderInfo} element={<OrderInfo />} />
          <Route path={userDashboardRoutes.orderInvoice} element={<OrderInvoice />} />
          <Route path={userDashboardRoutes.reviewProduct} element={<ReviewProduct />} />
          <Route path={userDashboardRoutes.wishlist} element={<Wishlist />} />
          <Route path={userDashboardRoutes.userProduct} element={<UserProduct />} />
          <Route path={userDashboardRoutes.settings} element={<Settings />} />
          <Route path={userDashboardRoutes.support} element={<Support />} />
          <Route path={userDashboardRoutes.addSupport} element={<AddSupport />} />
          <Route path={userDashboardRoutes.chat} element={<UserChat />} />
        </Route>

        {/* User */}

        {/* Seller */}

        <Route path={sellerDashboardRoutes.dashboard} element={<SellerLayout />}>
          <Route path={sellerDashboardRoutes.home} element={<SellerDashboard />} />
          <Route path={sellerDashboardRoutes.category} element={<Category />} />
          <Route path={sellerDashboardRoutes.addInventory} element={<AddInventory />} />
          <Route path={sellerDashboardRoutes.product} element={<SellerProduct />} />
          <Route path={sellerDashboardRoutes.addProduct} element={<AddProduct />} />
          <Route path={sellerDashboardRoutes.editProduct} element={<EditProduct />} />
          <Route path={sellerDashboardRoutes.productFiles} element={<FilesProduct />} />
          <Route path={sellerDashboardRoutes.productInventory} element={<InventoryProduct />} />
          <Route path={sellerDashboardRoutes.order} element={<SellerOrder />} />
          <Route path={sellerDashboardRoutes.orderInfo} element={<SellerOrderInfo />} />
          <Route path={sellerDashboardRoutes.orderInvoice} element={<SellerOrderInvoice />} />
          <Route path={sellerDashboardRoutes.settings} element={<SellerSetting />} />
          <Route path={sellerDashboardRoutes.brand} element={<SellerBrand />} />
          <Route path={sellerDashboardRoutes.addBrand} element={<SellerAddBrand />} />
          <Route path={sellerDashboardRoutes.editBrand} element={<SellerEditBrand />} />
          <Route path={sellerDashboardRoutes.mall} element={<SellerMall />} />
          <Route path={sellerDashboardRoutes.mallRequest} element={<SellerMallRequest />} />
          <Route path={sellerDashboardRoutes.support} element={<SellerSupport />} />
          <Route path={sellerDashboardRoutes.addSupport} element={<AddSellerSupport />} />
        </Route>

        {/* Seller */}

        {/* Reseller */}

        <Route path={resellerDashboardRoutes.dashboard} element={<AffiliateLayout />}>
          <Route path={resellerDashboardRoutes.home} element={<RestaurantDashboard />} />
          <Route path={resellerDashboardRoutes.type} element={<ResellerType />} />
          <Route path={resellerDashboardRoutes.item} element={<RestaurantItem />} />
          <Route path={resellerDashboardRoutes.itemFiles} element={<RestaurantItemFiles />} />
          <Route path={resellerDashboardRoutes.itemEdit} element={<RestaurantItemEdit />} />
          <Route path={resellerDashboardRoutes.itemAdd} element={<RestaurantAddItem />} />
          <Route path={resellerDashboardRoutes.itemVariant} element={<RestaurantItemVariant />} />
          <Route path={resellerDashboardRoutes.settings} element={<RestaurantSetting />} />
          <Route path={resellerDashboardRoutes.support} element={<RestaurantSupport />} />
          <Route path={resellerDashboardRoutes.addSupport} element={<RestaurantSupportAdd />} />
          <Route path={resellerDashboardRoutes.chat} element={<ResellerChat />} />
          <Route path={resellerDashboardRoutes.order} element={<RestaurantOrder />} />
          <Route path={resellerDashboardRoutes.orderDetail} element={<RestaurantOrderDetail />} />
          {/* <Route path={resellerDashboardRoutes.orderInvoice} element={<RestaurantOrderInvoice />} /> */}
        </Route>
        {/* Reseller */}

        <Route path={recoverRoutes.user} element={<UserRecover />} />
        <Route path={recoverRoutes.seller} element={<SellerRecover />} />
        <Route path={recoverRoutes.reseller} element={<ResellerRecover />} />
        {/* NOT FOUND */}

        <Route path="*" element={<Error />} />

        {/* NOT FOUND */}
      </Routes>
      <LoginModal
        active={loginModal}
        handleClose={() => {
          dispatch(closeLoginModal());
        }}
      />
      <Modal activeModal={alertModal} onClose={() => dispatch(closeAlertModal())} centered={true} title="Alert" themeClass="bg-main">
        Please Login/Signup as an User to (Wishlist/Add To Cart) This Product or Item
      </Modal>
    </main>
  );
}

export default App;
