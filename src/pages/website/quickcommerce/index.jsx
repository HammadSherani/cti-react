import { useState, useEffect } from 'react';
import Loading from '../../../components/Loading';
import RestaurantCard from '@/components/websitePartials/restaurantCard';
import ItemList from './item-list';
import { handleError } from '@/utils/function';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import axios from 'axios';
import { getQuickHomeData, updateWishlist } from '../../../constant/apiRoutes';
import middlebanner1 from '../../../assets/images/all-img/middle-banner1.jpg';
import middlebanner2 from '../../../assets/images/all-img/middle-banner2.jpg';
import MiddleBanner from '../../../components/banners/MiddleBanner';
import SmallNewBanner from '../../../components/websitePartials/hero/SmallNewBanner';
import { banner } from '../../../constant/data';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import { optimisticUpdateWishlist } from '../../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';

const QuickCommerce = () => {
  const { token, userType } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const alertOptions = new AlertOptions();

  const [loading, setLoading] = useState({
    isLoading: true,
    tabLoading: false,
  });
  const [items, setItems] = useState({
    all: [],
    behaviourItem: [],
    topRatedItem: [],
    newArrivalItem: [],
    popularItem: [],
    featuredItem: [],
    randomItem: [],
  });
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setLoading((prev) => ({ ...prev, isLoading: true }));

        const { data } = await axios.get(getQuickHomeData, {
          headers: { Authorization: token },
          signal: controller.signal,
        });
        if (data.error === false) {
          setItems(data.data);
          setRestaurants(data?.data?.restaurants ?? []);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setLoading((prev) => ({ ...prev, isLoading: false }));
      }
    };
    getData();
    return () => controller.abort();
  }, [token]);

  const handleWishlist = async ({ contentType, slug, data, wishlist, name }) => {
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

      setItems((prev) => ({ ...prev, [name]: updatedData }));

      const { data: res } = await axios.post(updateWishlist, body, {
        headers: { Authorization: token },
      });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res?.message));
      } else {
        Swal.fire(alertOptions.error(res?.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      {loading.isLoading ? (
        <Loading />
      ) : (
        <>
          <div className="container w-[100%] lg:w-[100%} sm:h-[300px] lg:h-[500px] grid grid-cols-1 sm:grid-cols-11 sm:grid-rows-4 lg:grid-rows-6 gap-4 mt-4">
            <SmallNewBanner
              className="col-span-1 sm:col-span-6 sm:row-span-4 lg:row-span-6 h-[180px] sm:h-[100%]"
              titleClass="text-lg sm:text-2xl lg:text-4xl sm:mt-6 w-[70%] sm:w-[100%] leading-5 sm:line-clamp-2 "
              title={banner[3].title}
              banner={banner[3].image}
              desc={banner[3].desc}
            />
            <SmallNewBanner className="col-span-1 sm:col-span-5 sm:row-span-2 lg:row-span-3 h-[180px] sm:h-[100%]" title={banner[4].title} banner={banner[4].image} />
            <SmallNewBanner className="col-span-1 sm:col-span-5 sm:row-span-2 lg:row-span-3 h-[180px] sm:h-[100%]" title={banner[5].title} banner={banner[5].image} />
          </div>

          {/*Items section start  */}
          <div className="w-full flex container flex-col md:flex-row md:justify-between flex-wrap md:items-center font-quick mt-5 md:mt-8 overflow-hidden">
            <div className="w-[100%] flex justify-between items-center mb-2">
              <h1 className="inline-flex text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Items</h1>

              <Link to={'/item'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1 ">
                View All <Icon icon={'material-symbols:arrow-right-alt'} />
              </Link>
            </div>
            <ItemList items={items['newArrivalItem']} loading={loading.tabLoading} handleWishlist={handleWishlist} name="newArrivalItem" />
          </div>
          {/*Items section end  */}

          {/* Middle banner */}
          <div className="container my-5 grid grid-cols-2 gap-4 w-[100%] ">
            <MiddleBanner
              banner={middlebanner1}
              className="col-span-2 md:col-span-1"
              textWrapperClass="right-10"
              tag="#PizzaPerfection"
              title="Pizza Paradise"
              desc="Taste the Ultimate Slice!"
            />
            <MiddleBanner
              banner={middlebanner2}
              className="col-span-2 md:col-span-1"
              textWrapperClass="left-8"
              tag="#BurgerMania"
              title="Juicy Classic Burger"
              desc="Made with a premium beef patty"
            />
          </div>
          {/*  */}

          {/* reseller section start */}
          {/* {data.reseller.length > 0 && ( */}
          <div className="container my-5 xs:my-8 overflow-hidden">
            <div className="w-[100%] flex justify-between items-center mb-2">
              <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Restaurants</h1>
              <div className="flex justify-between items-center text-xs xs:text-sm mb-0 pt-1 text-secondary-800 xs:gap-4">
                {/* <Link to="/pricing-plans">Become a Quick Commerce</Link> */}
                <Link to={'/restaurant'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1 justify-end">
                  View All <Icon icon={'material-symbols:arrow-right-alt'} />
                </Link>
              </div>
            </div>

            <Swiper
              // slidesPerView={width < xs ? 2 : width < lg ? 1.5 : 2}
              className="!pb-2"
              breakpoints={{
                320: { slidesPerView: 1.7, spaceBetween: 5 },
                350: { slidesPerView: 2, spaceBetween: 5 },
                768: { slidesPerView: 1.3, spaceBetween: 10 },
                // 768: { slidesPerView: 3 },
                1024: { slidesPerView: 2, spaceBetween: 20 },
                // 1280: { slidesPerView: 4.5 },
              }}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              modules={[Autoplay]}
              loop={true}
              data-aos="fade-up"
            >
              {restaurants.map((item, index) => (
                // {Array.from({ length: 5 }).map((_, index) => (
                <SwiperSlide key={index}>
                  <RestaurantCard data={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {/* seller section end */}

          <div className="w-full  bg-black-50">
            <div className="container  py-5 xs:py-8 overflow-hidden flex flex-col gap-5 md:flex-row lg:items-center lg:justify-between rounded-md">
              <div className="flex flex-col">
                <h4 className="text-lg sm:text-xl md:text-2xl">Sign up for our newsletter</h4>
                <p className="mt-1 text-sm text-black-600">
                  Register now to get latest updates on promotions & coupons. <br /> Don’t worry, we not spam!
                </p>
              </div>
              <div className="flex flex-col gap-1 ">
                <div className="relative w-[280px] sm:w-[300px] lg:w-[450px] text-[10px] sm:text-sm md:text-base flex justify-between items-center  rounded-md border-2 border-black-200 focus-within:border-primary-500 focus-within:border-2">
                  {/* <Icon icon="mdi:email" /> */}
                  <input
                    className="w-full h-full rounded-l-md pl-3 sm:pl-4 py-2 text-[10px] text-sm outline-none bg-black-100 rounded-md"
                    placeholder="Enter your email here..."
                    type="text"
                  />
                  <button className="absolute -right-1 px-4 pt-3 sm:pt-[8px] pb-3.5 sm:pb-[9px] rounded-r-md bg-main text-white">Subscribe</button>
                </div>
                <p className="text-xs mt-1">
                  We care about the protection of your data.{' '}
                  <Link to={'/privacy-policy'} className="text-main hover:border-b border-primary-500 cursor-pointer">
                    Read our Privacy Policy.
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
export default QuickCommerce;
