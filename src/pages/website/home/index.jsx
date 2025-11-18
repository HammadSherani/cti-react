/* eslint-disable react/prop-types */
import ProductCard from '@/components/websitePartials/productCard';

import ShopCard from '@/components/websitePartials/shopCard';

import { services } from '@/constant/data';
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Icon } from '@iconify/react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { getHomeData, subscribeNewsLetter, updateWishlist } from '../../../constant/apiRoutes';
import { useDispatch, useSelector } from 'react-redux';
import { handleError } from '@/utils/function';
import Category from '@/components/websitePartials/hero/Category';
import middlebanner1 from '../../../assets/images/all-img/promo3.png';
import middlebanner2 from '../../../assets/images/all-img/promo4.png';

import MallCard from '../../../components/websitePartials/mallCard';
import BlogCard from '../../../components/websitePartials/blogCard';
import MiddleBanner from '../../../components/banners/MiddleBanner';
import Loading from '../../../components/Loading';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import { handleImageError, optimisticUpdateWishlist } from '../../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import banner1 from '../../../assets/images/banner/hero-ban.jpg';
import banner2 from '../../../assets/images/banner/hero-ban1.jpg';
import banner3 from '../../../assets/images/banner/hero-ban2.jpg';

const Home = () => {
  const alertOptions = new AlertOptions();
  const dispatch = useDispatch();
  const { token, userType } = useSelector((state) => state.auth);

  const [data, setData] = useState({
    behaviourProduct: [],
    featuredProduct: [],
    newArrivalProduct: [],
    popularProduct: [],
    randomProduct: [],
    topRatedProduct: [],
    banners: [],
    middleBanners: [],
    brand: [],
    sellers: [],
    mall: [],
    blogs: [],
  });
  const [loading, setLoading] = useState({
    isLoading: false,
  });
  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setLoading((prev) => ({ ...prev, isLoading: true }));

        const { data } = await axios.get(getHomeData, {
          headers: { Authorization: token },
          signal: controller.signal,
        });
        if (data.error === false) {
          setData((prev) => ({ ...prev, ...data.data }));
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
      console.log(updatedData);

      setData((prev) => ({ ...prev, [name]: updatedData }));
      console.log(data);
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

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({ resolver: yupResolver(yup.object({ email: yup.string().email().required('Email is required') })) });

  const handleNewsLetter = async (data) => {
    try {
      const { data: res } = await axios.post(subscribeNewsLetter, { ...data }, { headers: { Authorization: token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        reset({ email: '' });
      } else {
        Swal.fire(alertOptions.error(res.message));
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
          {/* Hero section start */}
          <div className="w-[100%] flex flex-col lg:flex-row gap-4 ">
            <div className="w-[100%]  ">
              <Swiper
                className="w-[100%]"
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                pagination={{
                  clickable: true,
                  renderBullet: function (_, className) {
                    return `<span class="${className} !bg-[#FAA525]"> </span>`;
                  },
                }}
                modules={[Pagination, Autoplay]}
                loop
              >
                <SwiperSlide className="max-w-full">
                  <Link to="/page-1" className="max-w-full">
                    <img className="w-[100%] object-contain object-center" src={banner1} alt="Banner 1" />
                  </Link>
                </SwiperSlide>

                <SwiperSlide className="max-w-full">
                  <Link to="/page-2" className="max-w-full">
                    <img className="w-[100%] object-contain object-center" src={banner2} alt="Banner 2" />
                  </Link>
                </SwiperSlide>
                <SwiperSlide className="max-w-full">
                  <Link to="/page-3" className="max-w-full">
                    <img className="w-[100%] object-contain object-center" src={banner3} alt="Banner 3" />
                  </Link>
                </SwiperSlide>


              </Swiper>
            </div>
          </div>
          {/* Hero section end */}

          {/* Category section start */}
          <div className="w-full flex container flex-col md:flex-row md:justify-between flex-wrap md:items-center font-quick my-5 md:my-8 lg:my-10 overflow-hidden">
            <div className="">
              <h1 className=" text-gray-700 flex flex-wrap text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Categories</h1>
            </div>
            <div className=" w-[100%] mt-4">
              <Category />
            </div>
          </div>
          {/* Category section end */}

          {/*Top Selling Products section start  */}
          {data?.randomProduct?.length > 0 && (
            <div className="w-full flex container justify-between flex-wrap items-center font-quick mt-5 md:mt-8 overflow-hidden">
              <div className="w-[100%] flex justify-between items-center mb-2">
                <h1 className="inline-flex text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Top Selling Products</h1>

                <Link to={'/product'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1 ">
                  View All <Icon icon={'material-symbols:arrow-right-alt'} />
                </Link>
              </div>
              <div className="w-full flex flex-col gap-2">
                <div className="xs:container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 xs:gap-4 lg:gap-3  xl:gap-6 py-4 w-[100%] overflow-hidden">
                  {data?.randomProduct.map((item, index) => (
                    <ProductCard key={index} index={index} data={item} handleWishlist={handleWishlist} allData={data?.randomProduct} name="randomProduct" />
                  ))}
                </div>
              </div>
            </div>
          )}
          {/*Top Selling Products section end  */}

          {/* middleBanners section start */}
          <div className="container my-5 xs:my-8 overflow-hidden">
            {/* <Posters poster1={poster1} poster2={poster2} /> */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 text-black-900">
              {data?.middleBanners?.length > 0 &&
                data?.middleBanners?.map((banner, index) =>
                  // <div key={index} className="w-full h-full relative group overflow-hidden rounded-lg">
                  //   <img className="w-full h-full object-cover group-hover:scale-110 transition-all duration-200 ease-in-out rounded-lg" src={banner?.image} alt="poster" />
                  // </div>
                  index === 0 ? (
                    <MiddleBanner key={index} banner={middlebanner1} className="col-span-2 lg:col-span-1" textWrapperClass="-right-4 sm:right-10" />
                  ) : (
                    <MiddleBanner
                      key={index}
                      banner={middlebanner2}
                      className="col-span-2 lg:col-span-1"
                      textWrapperClass="left-4 sm:left-8"
                      tag="#BurgerMania"
                      title="Juicy Classic Burger"
                      desc="Made with a premium beef patty"
                    />
                  ),
                )}
            </div>
          </div>
          {/* middleBanners section end */}

          {/*Trending Products section start  */}
          {data?.popularProduct?.length > 0 && (
            <div className="container my-5 xs:my-8 overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Popular Product</h1>
                <div className="flex flex-row justify-between items-center text-xs xs:text-sm mb-0 pt-1 text-secondary-800 xs:gap-4">
                  <Link to={'/product'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1">
                    View All <Icon icon={'material-symbols:arrow-right-alt'} />
                  </Link>
                </div>
              </div>
              <Swiper
                breakpoints={{
                  280: { slidesPerView: 2 },
                  350: { slidesPerView: 2 },
                  640: { slidesPerView: 3 },
                  1024: { slidesPerView: 4 },
                  1280: { slidesPerView: 5 },
                }}
                spaceBetween={20}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop={true}
                data-aos="fade-up"
                className="!pb-8"
              >
                {data?.popularProduct?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ProductCard data={item} handleWishlist={handleWishlist} allData={data?.popularProduct} name="popularProduct" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
          {/*Trending Products section end  */}

          {/* Middle banner */}
          {/* <div className="container my-5 grid grid-cols-2 gap-4 w-[100%] ">
            <MiddleBanner
              banner={middlebanner1}
              className="col-span-2 lg:col-span-1"
              textWrapperClass="-right-4 sm:right-10"
              tag="#PizzaPerfection"
              title="Pizza Paradise"
              desc="Taste the Ultimate Slice!"
            />
            <MiddleBanner
              banner={middlebanner2}
              className="col-span-2 lg:col-span-1"
              textWrapperClass="left-4 sm:left-8"
              tag="#BurgerMania"
              title="Juicy Classic Burger"
              desc="Made with a premium beef patty"
            />
          </div> */}
          {/* Middle banner */}

          {/* Behaviour */}
          {data?.behaviourProduct?.length > 0 && (
            <div className="container my-5 xs:my-8 overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">For You</h1>
                <div className="flex flex-row justify-between items-center text-xs xs:text-sm mb-0 pt-1 text-secondary-800 xs:gap-4">
                  <Link to={'/product'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1">
                    View All <Icon icon={'material-symbols:arrow-right-alt'} />
                  </Link>
                </div>
              </div>
              <Swiper
                breakpoints={{
                  280: { slidesPerView: 2 },
                  350: { slidesPerView: 2 },
                  640: { slidesPerView: 3 },
                  1024: { slidesPerView: 4 },
                  1280: { slidesPerView: 5 },
                }}
                spaceBetween={20}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop={true}
                data-aos="fade-up"
                className="!pb-8"
              >
                {data?.behaviourProduct?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ProductCard data={item} handleWishlist={handleWishlist} allData={data?.behaviourProduct} name="behaviourProduct" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
          {/* Behaviour */}

          {/* Mall Section Start */}
          {data?.mall?.length > 0 && (
            <div className="container my-5 xs:my-8 overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Outlets</h1>
                <div className="flex flex-row justify-between items-center text-xs xs:text-sm mb-0 pt-1 text-secondary-800 xs:gap-4">
                  {/* <Link to="/pricing-plans">Become a Ecommerce Shop</Link> */}
                  <Link to={'/outlet'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1">
                    View All <Icon icon={'material-symbols:arrow-right-alt'} />
                  </Link>
                </div>
              </div>
              <Swiper
                // slidesPerView={width < xs ? 2 : width < lg ? 1.5 : 2}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 5 },
                  640: { slidesPerView: 1.4, spaceBetween: 10 },
                  768: { slidesPerView: 1.5, spaceBetween: 10 },
                  // 768: { slidesPerView: 3 },
                  1024: { slidesPerView: 2, spaceBetween: 20 },
                  // 1280: { slidesPerView: 4.5 },
                }}
                spaceBetween={20}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop={true}
                data-aos="fade-up"
                className="!pb-8"
              >
                {data.mall.map((item, index) => (
                  <SwiperSlide key={index}>
                    <MallCard data={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
          {/* Mall Section End */}

          {/*New Arrivals Products section start  */}
          {data?.newArrivalProduct?.length > 0 && (
            <div className="container my-5 xs:my-8 overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">New Arrivals</h1>
                <div className="flex flex-row justify-between items-center text-xs xs:text-sm mb-0 pt-1 text-secondary-800 xs:gap-4">
                  {/* <Link to="/pricing-plans">Become a Ecommerce Shop</Link> */}
                  <Link to={'/product'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1">
                    View All <Icon icon={'material-symbols:arrow-right-alt'} />
                  </Link>
                </div>
              </div>
              <Swiper
                breakpoints={{
                  280: { slidesPerView: 2 },
                  350: { slidesPerView: 2 },
                  640: { slidesPerView: 3 },
                  1024: { slidesPerView: 4 },
                  1280: { slidesPerView: 5 },
                }}
                spaceBetween={20}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop={true}
                data-aos="fade-up"
                className="!pb-8"
              >
                {data?.newArrivalProduct?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ProductCard data={item} handleWishlist={handleWishlist} allData={data?.newArrivalProduct} name="newArrivalProduct" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
          {/*New Arrivals Products section end  */}

          {/* seller section start */}
          {data?.sellers?.length > 0 && (
            <div className="container my-5 xs:my-8 overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Shops</h1>
                <div className="flex flex-row justify-between items-center text-xs xs:text-sm mb-0 pt-1 text-secondary-800 xs:gap-4">
                  {/* <Link to="/pricing-plans">Become a Ecommerce Shop</Link> */}
                  <Link to={'/seller'} className=" text-xs xs:text-sm font-medium inline-flex items-center gap-1">
                    View All <Icon icon={'material-symbols:arrow-right-alt'} />
                  </Link>
                </div>
              </div>
              <Swiper
                // slidesPerView={width < xs ? 2 : width < lg ? 1.5 : 2}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 5 },
                  640: { slidesPerView: 1.4, spaceBetween: 10 },
                  768: { slidesPerView: 1.5, spaceBetween: 10 },
                  // 768: { slidesPerView: 3 },
                  1024: { slidesPerView: 2, spaceBetween: 20 },
                  // 1280: { slidesPerView: 4.5 },
                }}
                spaceBetween={20}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop={true}
                data-aos="fade-up"
                className="!pb-8"
              >
                {data?.sellers?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ShopCard data={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
          {/* seller section end */}

          {/* Brands Logos start */}
          {data?.brand?.length > 0 && (
            <div className="container my-5 xs:my-8 overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Brands</h1>
              </div>
              <div className="w-[100%] ">
                <marquee className="py-2 px-4 rounded-lg overflow-hidden whitespace-nowrap animate-marquee">
                  <div className="flex items-center gap-8">
                    {data.brand.map((item, index) => (
                      <img key={index} className="w-[150px] h-20 object-contain rounded-xl transition-all duration-300 ease-in-out" src={item?.logo} onError={handleImageError} />
                    ))}
                  </div>
                </marquee>
              </div>{' '}
            </div>
          )}
          {/* Brands Logos end */}

          {/* Blogs Section Start*/}
          {data?.blogs?.length > 0 && (
            <div className="container my-5 xs:my-8 overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Blogs</h1>
              </div>
              <Swiper
                breakpoints={{
                  280: { slidesPerView: 1 },
                  350: { slidesPerView: 2 },
                  640: { slidesPerView: 2 },
                  768: { slidesPerView: 2.5 },
                  1024: { slidesPerView: 3 },
                  1280: { slidesPerView: 4 },
                }}
                spaceBetween={10}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                loop={true}
                data-aos="fade-up"
                className="!pb-1"
              >
                {data?.blogs?.map((blog, index) => (
                  <SwiperSlide key={index}>
                    <BlogCard data={blog} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
          {/* Blogs Section End*/}

          <div className="container my-8 overflow-hidden">
            <div data-aos="fade-up" className="best-services w-full grid grid-cols-2 lg:flex gap-y-2 gap-x-2 lg:space-y-0 lg:justify-between lg:items-center py-2">
              {services.map((service) => (
                <div key={service.id} className="w-full item col-span-1 bg-white px-2 xs:px-10  py-5 xs:py-10 rounded-md shadow">
                  <div className="flex space-x-[2px] xs:space-x-5 rtl:space-x-reverse items-center">
                    <div>
                      <span className="w-5 sm:w-7 lg:w-10 h-5 sm:h-7 lg:h-10 text-main">
                        <Icon className="w-6 sm:w-8 lg:w-12 h-5 sm:h-7 lg:h-10" icon={service.icon} />
                      </span>
                    </div>
                    <div>
                      <p className="text-black-500 text-[10px] sm:text-sm lg:text-base font-bold xs:tracking-wide ">{service.title}</p>
                      <p className="text-[10px] sm:text-xs lg:text-sm text-gray-500 line-clamp-1">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full bg-black-50">
            <div className="container  py-5 xs:py-8 overflow-hidden flex flex-col gap-5 md:flex-row lg:items-center lg:justify-between rounded-md">
              <div className="flex flex-col">
                <h4 className="text-lg sm:text-xl md:text-2xl">Sign up for our newsletter</h4>
                <p className="mt-1 text-sm text-black-600">
                  Register now to get latest updates on promotions & coupons. <br /> Don’t worry, we not spam!
                </p>
              </div>
              <div className="flex flex-col gap-1 ">
                <div className="relative w-[100%] sm:w-[300px] md:w-[100%] lg:w-[450px] text-[10px] sm:text-sm md:text-base flex justify-between items-center  rounded-md border-2 border-black-200 focus-within:border-primary-500 focus-within:border-2">
                  {/* <Icon icon="mdi:email" /> */}
                  <input
                    className="w-full h-full rounded-l-md pl-3 sm:pl-4 py-2 text-[10px] text-sm outline-none bg-black-100 rounded-md"
                    placeholder="Enter your email here..."
                    type="email"
                    {...register('email')}
                  />
                  <button className="absolute -right-1 px-4 pt-3 sm:pt-[8px] pb-3.5 sm:pb-[9px] rounded-r-md bg-main text-white" onClick={handleSubmit(handleNewsLetter)}>
                    Subscribe
                  </button>
                </div>
                {errors?.email && <p className="text-danger-500 text-sm capitalize">{errors?.email?.message}</p>}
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

export default Home;
