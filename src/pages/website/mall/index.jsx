import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';

import Loading from '@/components/Loading';
import ProductCard from '@/components/websitePartials/productCard';
// import PlaceholderLogo from '@/assets/images/placeholders/seller.png';
// import PlaceholderBanner from '@/assets/images/all-img/shop.avif';
import { handleError } from '../../../utils/function';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { getMall } from '../../../constant/apiRoutes';
import Location from '../../../components/websitePartials/location';

const Mall = () => {
  const { url } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({
    productBanners: [],
    banners: [],
  });
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        const { data } = await axios.get(`${getMall}/${url}`, { headers: { Authorization: token }, signal: controller.signal });
        const { mall, popularProduct } = data.data;
        setData({
          ...mall,
          popularProduct,
          productBanners: mall?.banner ? mall?.banner?.filter((item) => item.url !== null) : [],
          banners: mall?.banner ? mall?.banner?.filter((item) => item.url === null) : [],
          product: mall?.product ? mall?.product : [],
        });
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, []);

  // const handleImageError = (e) => {
  //   e.target.src = PlaceholderLogo;
  // };
  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="container my-2">
          <div className="w-full lg:h-[450px] grid grid-cols-3 gap-4">
            <div className="col-span-3 lg:col-span-2 h-[150px] sm:h-[180px] md:[250px] lg:h-full p-4 bg-white shadow rounded-md">
              {data?.latitude && data?.longitude && <Location position={{ lat: data?.latitude, lng: data?.longitude }} />}
            </div>
            <div className="col-span-3 lg:col-span-1  sm:h-[180px] md:[250px] lg:h-full flex flex-col px-4 py-6 bg-white rounded-md shadow">
              <h6 className="flex items-center gap-2 text-xs font-semibold md:text-2xl ">
                <Icon icon={'jam:store'} /> {data?.name} <Icon className="w-5 h-5 text-main" icon="ic:sharp-verified" />
              </h6>
              <h6 className="text-xs sm:text-lg mt-1 sm:mt-3">About</h6>
              <p className="text-[11px] sm:text-sm md:text-base text-ellipsis line-clamp-5 mt-1">{data?.longAbout}</p>
              <h6 className="text-xs sm:text-lg mt-1 sm:mt-3">Address</h6>
              <div className="flex flex-col gap-4 pt-3">
                <p className="flex items-center text-xs sm:text-sm md:text-base gap-2">
                  <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                    <Icon icon="mdi:location" />
                  </span>
                  <span>{data?.address}</span>
                </p>
                <p className="flex items-center text-xs sm:text-sm md:text-base gap-2">
                  <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                    <Icon icon="ph:phone-light" />
                  </span>
                  <a href={`tel:${data?.phone}`}>+{data?.phone}</a>
                </p>
                <p className="flex items-center text-xs sm:text-sm md:text-base gap-2">
                  <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                    <Icon className="w-4 h-4" icon="formkit:email" />
                  </span>
                  <a href={`mailto:${data?.email}`}>{data?.email}</a>
                </p>
              </div>
            </div>
          </div>

          {/* Banner Section Start */}

          <div className="grid grid-cols-12 gap-3 mt-4">
            {data?.banners.length > 0 && (
              <div className="col-span-12">
                {/* <img src="https://icms-image.slatic.net/images/ims-web/3643227e-4ce2-4918-88ee-968a5103378d.jpg" alt="" className="w-full" /> */}
                <img src={data?.banners?.[0]?.image} alt="" className="w-full" />
              </div>
            )}
            {data?.banners.length > 0 &&
              data?.banners.slice(1)?.map((banner, index) => (
                <div className="col-span-12 md:col-span-6" key={index}>
                  <img src={banner.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
          </div>
          {/* Banner Section End */}

          {/* Popular Product Start */}

          <div className="my-5 xs:my-8 overflow-hidden">
            <div className="flex justify-between items-center mb-2">
              <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Popular Product On {data?.name}</h1>
            </div>
            {data?.popularProduct?.length > 0 && (
              <Swiper
                breakpoints={{
                  280: { slidesPerView: 2 },
                  350: { slidesPerView: 2 },
                  640: { slidesPerView: 3 },
                  1024: { slidesPerView: 4 },
                  1280: { slidesPerView: 5 },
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
                {data?.popularProduct?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ProductCard key={index} data={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>

          {/* Popular Product  End*/}

          {/* Banner Section Start */}

          <div className="grid grid-cols-12 gap-3 mt-4">
            {data?.productBanners.length > 0 && (
              <div className="col-span-12">
                <Link to={data.productBanners[0].url}>
                  <img src={data.productBanners[0].image} alt="product banners" className="w-full" />
                </Link>
              </div>
            )}
            {data?.productBanners.length > 0 &&
              data?.productBanners?.slice(1)?.map((banner, index) => (
                <div className="col-span-12 md:col-span-6" key={index}>
                  <Link to={banner?.url}>
                    <img src={banner?.image} alt="" className="w-full h-full object-cover" />
                  </Link>
                </div>
              ))}
          </div>
          {/* Banner Section End */}

          {/*Product Start */}

          <div className="my-5 xs:my-8 overflow-hidden">
            <div className="flex justify-between items-center mb-2">
              <h1 className="text-gray-700 text-lg xs:text-xl md:text-2xl lg:text-3xl xl:text-[30px] leading-none">Product On {data?.name}</h1>
            </div>
            <div className="grid  grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3 xl:gap-4 pb-1">
              {data?.product?.length > 0 && data?.product?.map((item, index) => <ProductCard key={index} data={item} />)}
            </div>
          </div>

          {/*Product  End*/}
        </div>
      )}
    </>
  );
};

export default Mall;
