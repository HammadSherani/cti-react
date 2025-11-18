// const domain = 'https://q-commerce-apis.elliptical.website';
// const domain = 'https://agaaz-dashboard.ellipticals.website';
// const domain = 'http://localhost';
// const domain = 'http://127.0.0.1:8000';
const domain = 'https://clicktointegrate.com';

const url = `${domain}/api/v1/website`;
// Session Check`
export const sessionCheck = `${url}/common/session`;
// Guest
export const guestLogin = `${url}/user/guest`;
// User Authentications
export const userLogin = `${url}/user/login`;
export const registerUser = `${url}/user/register`;
export const userVerifyOtp = `${url}/user/email/verification`;
export const userOtpResend = `${url}/user/otp/resend`;
export const userLogout = `${url}/user/logout`;
export const userAccountRecover = `${url}/user/forgot`;
export const verifyRecoveryToken = `${url}/user/check/authorization`;
export const userChangePassword = `${url}/user/change/password`;
export const continueWithGoogle = `${url}/user/login/google`;
// Seller Authemtications
export const sellerLogin = `${url}/seller/login`;
export const sellerRegister = `${url}/seller/register`;
export const sellerVerifyOtp = `${url}/seller/email/verification`;
export const sellerOtpResend = `${url}/seller/otp/resend`;
export const sellerLogout = `${url}/seller/logout`;
export const sellerAccountRecover = `${url}/seller/forgot`;
export const sellerVerifyRecovery = `${url}/seller/check/authorization`;
export const sellerChangePassword = `${url}/seller/change/password`;
export const sellerContinueWithGoogle = `${url}/seller/login/google`;
export const sellerFieldAuthenticator = `${url}/seller/authenticator`;

// Reseller
export const resellerRegister = `${url}/restaurant/register`;
export const resellerOtpVerify = `${url}/restaurant/email/verification`;
export const resellerOtpResend = `${url}/restaurant/otp/resend`;
export const resellerLogout = `${url}/restaurant/logout`;
export const resellerLogin = `${url}/restaurant/login`;
export const resellerRecover = `${url}/restaurant/forgot`;
export const resellerVerifyRecovery = `${url}/restaurant/check/authorization`;
export const resellerChangePassword = `${url}/restaurant/change/password`;
export const resellerContinueWithGoogle = `${url}/restaurant/login/google`;
export const resellerFieldAuthenticator = `${url}/restaurant/authenticator`;
// User Dashboard
export const getUserProfile = `${url}/user/profile`;
export const updateUserProfile = `${url}/user/update/personal`;
export const updateUserShipment = `${url}/user/update/shipment`;
export const updateUserPassword = `${url}/user/update/password`;
export const getUserProducts = `${url}/user/product/get`;
export const getUserHome = `${url}/user/home`;
export const getUserOrderPlaced = `${url}/user/order/get`;
export const getUserOrderPlacedInfo = `${url}/user/order/info`;
export const getUserReels = `${url}/user/reel/get`;
export const deleteUserReels = `${url}/user/reel/delete`;
// User Support
export const insertUserSupport = `${url}/user/support/insert`;
export const getUserSupport = `${url}/user/support/get`;
// User Follow
export const getUserFollow = `${url}/user/follow/get`;
// Seller Dashboard
export const getSellerProfile = `${url}/seller/profile`;
export const updateSellerPersonal = `${url}/seller/update/personal`;
export const updateSellerBank = `${url}/seller/update/bank`;
export const updateSellerShop = `${url}/seller/update/shop`;
export const updateSellerPassword = `${url}/seller/update/password`;
export const updateSellerAttachments = `${url}/seller/update/cnic`;
export const SellerCategoryUpdate = `${url}/seller/category/save`;
export const getSellerCategories = `${url}/seller/category/get`;
export const getSellerHome = `${url}/seller/home`;
export const getSellerReels = `${url}/seller/reel/get`;
export const deleteSellerReels = `${url}/seller/reel/delete`;
// Reseller Dashboard
export const updateResellerPersonal = `${url}/restaurant/update/personal`;
export const getResellerProfile = `${url}/restaurant/profile`;
export const updateResellerBank = `${url}/restaurant/update/bank`;
export const updateResellerAttachments = `${url}/restaurant/update/cnic`;
export const updateResellerPassword = `${url}/restaurant/update/password`;
export const updateRestaurantDetails = `${url}/restaurant/update/restaurant`;
export const updateRestaurantWorkingHours = `${url}/restaurant/update/working-hours`;
export const updateRestaurantFeaturesAndFacilities = `${url}/restaurant/update/facilities`;
export const getResellerHome = `${url}/restaurant/home`;
export const RestuarentCategoryUpdate = `${url}/restaurant/type/save`;
export const getRestuarentCategories = `${url}/restaurant/type/get`;

// Seller Products
export const productInsert = `${url}/seller/product/insert`;
export const editProduct = `${url}/seller/product/edit`;
export const getSellerProducts = `${url}/seller/product/get`;
export const updateProductStatus = `${url}/seller/product/status`;
export const sellerProductInfo = `${url}/seller/product/info`;
export const productVideoInsert = `${url}/seller/product/video/insert`;
export const getProductVideo = `${url}/seller/product/video/get`;
export const insertProductFiles = `${url}/seller/product/files/insert`;
export const getProductFiles = `${url}/seller/product/files/get`;
export const deleteProduct = `${url}/seller/product/delete`;
export const deleteProductFile = `${url}/seller/product/files/delete`;

// Seller Brand
export const updateBrandStatus = `${url}/seller/brand/status`;
export const brandInsert = `${url}/seller/brand/insert`;
export const brandEdit = `${url}/seller/brand/edit`;
export const brandInfo = `${url}/seller/brand/info`;
export const deleteBrand = `${url}/seller/brand/delete`;
export const sellerBrandGet = `${url}/seller/brand/get`;
// Seller inventory
export const insertProductInventory = `${url}/seller/product/inventory/insert`;
export const getProductInventory = `${url}/seller/product/inventory/get`;
export const deleteProductInventory = `${url}/seller/product/inventory/delete`;
export const getProductVariations = `${url}/seller/product/inventory/variation`;
// Seller Mall
export const getMallInfo = `${url}/seller/mall/get`;
export const insertMallInfo = `${url}/seller/mall/insert`;
export const insertMallProductBanner = `${url}/seller/mall/upload/banner`;
export const deleteMallProductBanner = `${url}/seller/mall/delete/banner`;
export const getMallRequest = `${url}/seller/mall-request/get`;
export const insertMallRequest = `${url}/seller/mall-request/insert`;
export const updateMallProductStatus = `${url}/seller/mall/product`;

// Seller Orders
export const getSellerOrders = `${url}/seller/order/get`;
export const getSellerOrderInfo = `${url}/seller/order/info`;
export const updateOrderStatus = `${url}/seller/order/update-status`;

// Seller Support
export const insertSellerSupport = `${url}/seller/support/insert`;
export const getSellerSupport = `${url}/seller/support/get`;

// Restaurant Products
export const getRestaurantProducts = `${url}/restaurant/item/get`;
export const insertRestaurantProducts = `${url}/restaurant/item/insert`;
export const getRestaurantProductFiles = `${url}/restaurant/item/files/get`;
export const insertRestaurantProductFiles = `${url}/restaurant/item/files/insert`;
export const deleteRestaurantProductFiles = `${url}/restaurant/item/files/delete`;
export const getRestaurantProductInfo = `${url}/restaurant/item/info`;
export const editRestaurantProduct = `${url}/restaurant/item/edit`;
export const updateRestaurantProductStatus = `${url}/restaurant/item/status`;
export const deleteRestaurantProduct = `${url}/restaurant/item/delete`;
export const getRestaurantVariant = `${url}/restaurant/item/variant/get`;
export const InsertRestaurantVariant = `${url}/restaurant/item/variant/insert`;
// Reseller Support
export const insertResellerSupport = `${url}/restaurant/support/insert`;
export const getResellerSupport = `${url}/restaurant/support/get`;

// Reseller Orders
export const getResellerOrders = `${url}/restaurant/order/get`;
export const getResellerOrderInfo = `${url}/restaurant/order/info`;
export const updateResellerOrderStatus = `${url}/restaurant/order/update-status`;
export const getResellerOrderInvoice = `${url}/restaurant/order/invoice`;

// Common Apis
// Locations
export const getCountries = `${url}/common/country`;
export const getState = `${url}/common/state`;
export const getCity = `${url}/common/city`;
// Categories
export const getCategories = `${url}/common/category`;
export const getSubCategories = `${url}/common/subcategory`;
// Brands
export const getbrands = `${url}/common/brand`;

//Bank
export const getBank = `${url}/common/bank`;
// Types
export const getType = `${url}/common/type`;
export const getSubtype = `${url}/common/subtype`;
//get particular Category According To Seller Or Reseller
export const getParticularCategory = `${url}/selected/category`;

// Product
export const getProduct = `${url}/product`;
export const getProductDetails = `${url}/product/detail`;

// Items
export const getItem = `${url}/item`;
export const getItemDetails = `${url}/item/detail`;

// Wishlist
export const updateWishlist = `${url}/wishlist/insert`;
export const getUserWishlist = `${url}/user/wishlist/get`;

// Cart
export const checkCart = `${url}/cart/check`;
export const insertCart = `${url}/cart/insert`;
export const getCart = `${url}/cart/get`;
export const deleteCartItem = `${url}/cart/delete`;

// Shop
export const getShops = `${url}/seller`;
export const shopDetail = `${url}/seller/detail`;

// Malls
export const getMall = `${url}/mall`;
export const mallDetail = `${url}/mall/detail`;

// Reseller
export const getResellers = `${url}/restaurant`;
export const getResellerDetial = `${url}/restaurant/detail`;

// Home
export const getHomeData = `${url}/home`;
export const getQuickHomeData = `${url}/home/quickCommerce`;
//Search

export const homeSearch = `${url}/search`;
// contact us
export const insertContactData = `${url}/contact/insert`;
// Streaming
export const getStreamings = `${url}/streaming`;
export const getStreamingDetail = `${url}/streaming/detail`;

// Insert Review
export const insertReview = `${url}/review/insert`;
// Like Insert
export const insertLike = `${url}/like/insert`;

// Comments
export const insertComment = `${url}/comment`;
// Switch Profile
export const switchProfile = `${url}/profile`;

// Chat Id Generate
export const generateId = `${url}/chat/idGenerate`;
export const extractId = `${url}/chat/token`;
export const getChatProfiles = `${url}/chat/profiles`;

export const UpdatefileOfChat = `${domain}/api/dashboard/update/file`;

// newsletter
export const subscribeNewsLetter = `${url}/newsletter/insert`;

// blogs
export const getBlogs = `${url}/blog`;
export const getBlog = `${url}/blog`;

// HelpCenter
export const InsertHelpRequest = `${url}/help-us/insert`;
// ORDER
export const insertOrder = `${url}/order/insert`;
export const getOrderInvoice = `${url}/order`;

// Payment
export const stripeIntentGenerator = `${url}/stripe/generate`;
export const stripePayementPaid = `${url}/stripe/payment`;
// Plans
export const getPlans = `${url}/plan`;
export const checkPlan = `${url}/purchase/check`;
export const generatePlanIntent = `${url}/purchase/generate`;
export const paidPlanIntent = `${url}/purchase/update`;

// export const imgUrl = 'https://viewnshop-stuff.s3.ap-southeast-2.amazonaws.com';
export const imgUrl = 'https://q-commerce-apis.elliptical.website/storage';

// PICTURES ROUTES
export const logoRoute = `${imgUrl}/uploads/seller/logo`;
export const bannerRoute = `${imgUrl}/uploads/seller/banner`;
export const frontCnicRoute = `${imgUrl}/uploads/seller/cnic/front`;
export const BackCnicRoute = `${imgUrl}/uploads/seller/cnic/back`;
export const SellerProfile = `${imgUrl}/uploads/seller/profile`;
export const userProfile = `${imgUrl}/uploads/user/profile`;

export const productVideoRoute = `${imgUrl}/uploads/shop/product/video`;
export const productThumbnailRoute = `${imgUrl}/uploads/shop/product/thumbnail`;
export const productFilesRoute = `${imgUrl}/uploads/shop/product/file`;

export const UserHireImagesRoute = `${imgUrl}/uploads/user/hire/images`;
export const streamingThumbnail = `${imgUrl}/uploads/streaming/thumbnail`;

export const resellerProfileRoute = `${imgUrl}/uploads/restaurant/profile`;
export const resellerBackCnicRoute = `${imgUrl}/uploads/restaurant/cnic/back`;
export const resellerFrontCnicRoute = `${imgUrl}/uploads/restaurant/cnic/front`;

export const supportFile = `${imgUrl}/uploads/support/file`;

export const categoryIcon = `${imgUrl}/uploads/category/web/icon`;
export const categoryBanner = `${imgUrl}/uploads/category/banner`;
export const subcategoryBanner = `${imgUrl}/uploads/subcategory/banner`;
export const subcategoryIcon = `${imgUrl}/uploads/subcategory/icon`;

export const brandLogoRoute = `${imgUrl}/uploads/brand/logo`;

export const vehicleVideoRoute = `${imgUrl}/uploads/vehicle/video`;
export const vehicleThumbnailRoute = `${imgUrl}/uploads/vehicle/thumbnail`;
export const vehicleFilesRoute = `${imgUrl}/uploads/vehicle/file`;

export const propertyVideoRoute = `${imgUrl}/uploads/property/video`;
export const propertyThumbnailRoute = `${imgUrl}/uploads/property/thumbnail`;
export const propertyFilesRoute = `${imgUrl}/uploads/property/file`;

export const reelsRoute = `${imgUrl}/uploads/reel/video`;
export const reelThumbnailRoute = `${imgUrl}/uploads/reel/thumbnail`;

export const chatImageRoute = `${imgUrl}/uploads/chat`;

export const homeBannerRoute = `${imgUrl}/uploads/banner`;
