import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import axios from 'axios';

import { getShops } from '@/constant/apiRoutes';
import Loading from '@/components/Loading';
import PlaceholderBanner from '@/assets/images/logo/logo-light.png';
import PlaceholderLogo from '@/assets/images/placeholders/seller.png';
import ProgressBar from '@/components/ui/ProgressBar';
import Breadcrumbs from '@/components/websitePartials/breadcrumb';
import { useSelector, useDispatch } from 'react-redux';
import { insertReview, updateWishlist } from '../../../constant/apiRoutes';
import moment from 'moment';
import ProductCard from '../../../components/websitePartials/productCard';
import ReviewModal from '../../../components/websitePartials/reviewModal';
import { optimisticUpdateRating, handleError, optimisticUpdateWishlist } from '../../../utils/function';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import { Accordion, AccordionTab } from 'primereact/accordion';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import ReviewCard from '../../../components/websitePartials/reviewCard';
import AboutImage from '../../../assets/images/banner/Shop.jpg';

const Shop = () => {
  const dispatch = useDispatch();
  const { token, userType, user } = useSelector((state) => state.auth);
  const alertOptions = new AlertOptions();

  const { url } = useParams();
  const [isLoading, setIsLoading] = useState({
    product: false,
    page: false,
  });
  const [active, setActive] = useState(false);
  const [data, setData] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading((prev) => ({ ...prev, page: true }));
        const { data } = await axios.get(`${getShops}/${url}`, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(data.data.seller);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading((prev) => ({ ...prev, page: false }));
      }
    };
    getData();
    return () => controller.abort();
  }, [token, url]);

  const handleSubmit = async (values) => {
    if (!token) {
      dispatch(openLoginModal());
      return;
    }
    try {
      // reviews
      const append = {
        userType,
        review: values.review,
        rating: values.rating,
        time: moment().format('YYYY-MM-DD hh:mm:s'),
        profile: {
          profile: user.profile,
          name: `${user.firstName} ${user.lastName}`,
        },
      };
      const [newTotalRating, ratings] = optimisticUpdateRating(values?.rating, data?.rating, data?.reviewCount, {
        positiveRating: data?.positiveRating,
        neutralRating: data?.neutralRating,
        negativeRating: data?.negativeRating,
      });
      const { data: res } = await axios.post(insertReview, { ...values, contentType: 3, slug: url }, { headers: { Authorization: token } });
      if (res.error === false) {
        setData((prev) => ({
          ...prev,
          reviews: [...prev.reviews, append],
          reviewCount: prev.reviewCount + 1,
          rating: newTotalRating,
          positiveRating: ratings.positiveRating,
          negativeRating: ratings.negativeRating,
          neutralRating: ratings.neutralRating,
        }));
        Swal.fire(alertOptions.success(res.message));
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleWishlist = async ({ contentType, slug, data, wishlist }) => {
    try {
      if (!token) {
        dispatch(openLoginModal());
        return;
      }
      if (userType !== 1) {
        dispatch(openAlertModal());
        return;
      }
      const body = {
        contentType,
        slug,
      };
      const updatedData = optimisticUpdateWishlist(slug, wishlist, data);
      setData((prev) => ({ ...prev, products: updatedData }));

      const { data: res } = await axios.post(updateWishlist, body, {
        headers: { Authorization: token },
      });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      Swal.fire(alertOptions.error(error.message));
    }
  };

  const handleImageError = (e) => {
    e.target.src = PlaceholderLogo;
  };
  return (
    <>
      {isLoading.page ? (
        <Loading />
      ) : (
        <div>
          <div
            style={{ backgroundImage: `url(${AboutImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
            className="w-full h-[250px] sm:h-[450px] "
          ></div>
          <div className="container my-12">
            <Breadcrumbs previosLinks={[{ name: 'Shop', link: '/seller' }]} currentLink={data?.shopName} />
            <div className="relative">
              <div className=" rounded-md flex flex-col gap-4 bg-white p-6">
                <div
                  style={{
                    backgroundImage: data?.banner ? `url(${data?.banner})` : `url(${PlaceholderBanner})`,
                  }}
                  // style={{ backgroundImage: `url(${PlaceholderBanner})` }}
                  className="relative h-[150px] md:h-[300px] bg-no-repeat bg-cover bg-center rounded-md  p-4"
                >
                  <div className="absolute bg-white shadow bottom-2 sm:bottom-3 md:bottom-3 lg:bottom-3 left-2 sm:left-3 md:pl-6 sm:px-6 px-2  md:py-4 py-2 rounded-md flex items-center gap-2 sm:gap-4">
                    <div className="w-[50px] sm:w-[25%]">
                      <img
                        src={`${data?.logo}`}
                        // src={profile}
                        alt="logo"
                        className="w-20 h-20 object-contain object-center rounded-lg"
                        onError={handleImageError}
                      />
                    </div>
                    <div className="w-[150px] sm:w-[75%] flex flex-col justify-center">
                      <h6 className="flex items-center gap-2 text-xs font-semibold md:text-2xl ">
                        <Icon className="size-5" icon={'jam:store'} /> <span className="w-[80%] text-ellipsis line-clamp-1">{data?.shopName}</span>
                        <Icon className="size-5 text-main" icon="ic:sharp-verified" />
                      </h6>
                      <p className="flex items-center gap-2 text-[8px] sm:text-sm text-gray-500 mt-2">{data?.positiveRating}% Positive Shop Ratings</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary absolute bottom-2 xs:bottom-4 lg:bottom-4 right-2 xs:right-4 lg:right-4 z-10 text-[9px] sm:text-xs md:text-md"
                    onClick={() => (user ? setActive(true) : dispatch(openLoginModal()))}
                  >
                    Write Review
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-4">
                  <div className="col-span-1 px-4 py-6 bg-white rounded-md flex flex-col items-center gap-2 justify-center shadow">
                    <Icon className="w-6 sm:w-8 h-6 sm:h-8 text-primary-500" icon="bx:category" />
                    <span className="text-lg xs:text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-[26px] font-medium">Total Categories {data?.categoryCount ?? 0}</span>
                  </div>
                  <div className="col-span-1 px-4 py-6 bg-white rounded-md flex flex-col items-center gap-2 justify-center shadow">
                    <Icon className="w-6 sm:w-8 h-6 sm:h-8 text-primary-500" icon="fluent-mdl2:product-variant" />
                    <span className="text-lg xs:text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-[26px] font-medium">Total Products {data?.productCount ?? 0}</span>
                  </div>
                  <div className="col-span-1 px-4 py-6 bg-white rounded-md flex flex-col items-center gap-2 justify-center shadow">
                    <Icon className="w-6 sm:w-8 h-6 sm:h-8 text-primary-500" icon="ic:outline-rate-review" />
                    <span className="text-lg xs:text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-[26px] font-medium">Total Reviews {data?.reviewCount ?? 0}</span>
                  </div>
                </div>
                <div className=" ">
                  <Accordion activeIndex={1}>
                    <AccordionTab header="Description">
                      <p className="m-0">{data?.longDescription}</p>
                    </AccordionTab>
                    <AccordionTab header="Products">
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4 mt-5">
                        {data?.products?.map((item, index) => (
                          // {Array.from({ length: 8 }).map((item, index) => (
                          <ProductCard key={index} data={item} handleWishlist={handleWishlist} allData={data?.products} />
                        ))}
                      </div>
                    </AccordionTab>
                    <AccordionTab header="Reviews">
                      <div className="grid grid-cols-12 gap-4 mt-5">
                        <div className="col-span-12 lg:col-span-4 lg:pl-3">
                          <div className="space-y-3">
                            <p className="text-sm font-semibold md:text-base">Seller Ratings</p>
                            <h6 className="flex items-center text-3xl md:text-4xl xl:text-5xl">
                              {data?.rating}
                              <Icon className="text-yellow-400" icon="carbon:star-filled" width={24} /> <span className="ml-2 text-lg">Rating</span>
                            </h6>
                            <p className="text-xs xs:text-sm">Ratings</p>
                            <ProgressBar
                              title={'Positive'}
                              value={data?.positiveRating}
                              // value={4.2}
                              titleClass="text-xs xs:text-sm md:text-base font-semibold"
                              className="bg-green-600"
                            />
                            <ProgressBar
                              title={'Neutral'}
                              titleClass="text-xs xs:text-sm md:text-base font-semibold"
                              value={data?.neutralRating}
                              // value={4.2}
                              className="bg-yellow-400"
                            />
                            <ProgressBar
                              title={'Negative'}
                              value={data?.negativeRating}
                              // value={4.2}
                              titleClass="text-xs xs:text-sm md:text-base font-semibold"
                              className="bg-red-500"
                            />
                            <p className="text-xs xs:text-sm text-gray-500">Based On {/*data?.shop[0]?.review_count*/} Customer Reviews</p>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-8 flex flex-col lg:grid lg:grid-cols-2 gap-3 items-start">
                          {data?.reviews?.map((item, index) => (
                            <ReviewCard key={index} data={item} className="!bg-slate-50 " />
                          ))}
                        </div>
                      </div>
                    </AccordionTab>
                  </Accordion>
                </div>
              </div>
            </div>
            <ReviewModal active={active} handleClose={() => setActive(false)} submitData={handleSubmit} />
          </div>
        </div>
      )}
      {/* {userType && (
        <button
          className="fixed bottom-14 disabled:bg-opacity-60 disabled:cursor-not-allowed xs:bottom-16 md:bottom-[70px] right-2 xs:right-4 lg:bottom-20 lg:right-8 font-light text-secondary-200 tracking-wide z-50 py-2 px-4 rounded-md bg-primary-900 flex items-center gap-2"
          type="button"
          onClick={(e) => handleChat(e, url)}
        >
          Chat <Icon className="w-[20px] h-[20px]" icon="bi:chat-dots" />
        </button>
      )} */}
      {/* {userType && (
        <button type="button" className="btn btn-primary fixed bottom-2 xs:bottom-4 lg:bottom-6 right-2 xs:right-4 lg:right-6 z-10" onClick={() => setActive(true)}>
          Write Review
        </button>
      )} */}
    </>
  );
};

export default Shop;
