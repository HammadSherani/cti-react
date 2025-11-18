import { useEffect, useState } from 'react';
import backgroundImage from '../../../assets/images/all-img/restaurant-bg-1.jpg';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { Icon } from '@iconify/react';
import ItemCard from '../../../components/websitePartials/itemCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import ReviewModal from '../../../components/websitePartials/reviewModal';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { getResellers, insertReview, updateWishlist } from '../../../constant/apiRoutes';
import { useDispatch, useSelector } from 'react-redux';
import { handleError, optimisticUpdateWishlist, formatTime } from '../../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import Loading from '@/components/Loading';
import moment from 'moment';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import { pillsColor } from '../../../constant/data';
import Location from '../../../components/websitePartials/location';
import ReviewCard from '../../../components/websitePartials/reviewCard';

const Restaurant = () => {
  const [active, setActive] = useState(false);
  const { url } = useParams();
  const { token, userType, user } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(true);
  const alertOptions = new AlertOptions();
  const dispatch = useDispatch();
  const [data, setData] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        const { data } = await axios.get(`${getResellers}/${url}`, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(data?.data?.restaurant);
        } else {
          Swal.fire(alertOptions.error(data.message));
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, [token, url]);

  const handleSubmit = async (data) => {
    try {
      const append = {
        userType,
        review: data.review,
        rating: data.rating,
        time: moment().format('YYYY-MM-DD hh:mm:s'),
        profile: {
          profile: user.profile,
          name: `${user.firstName} ${user.lastName}`,
        },
      };
      const { data: res } = await axios.post(insertReview, { ...data, contentType: 4, slug: url }, { headers: { Authorization: token } });
      if (res.error === false) {
        setData((prev) => ({ ...prev, reviews: [...prev.reviews, append] }));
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
      setData((prev) => ({ ...prev, items: updatedData }));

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

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <section className="container my-8">
          <Breadcrumbs currentLink={`${data?.restaurantName}`} previosLinks={[{ link: '/restaurant', name: 'Restaurant' }]} />
          <div
            style={{
              backgroundImage: `url(${data?.banner ? `https://q-commerce-apis.elliptical.website/storage/uploads/restaurant/banner/${data?.banner}` : backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
            className="w-full h-[250px] lg:h-[500px] rounded-lg flex flex-col justify-end md:flex-row md:items-end md:justify-between p-3 sm:p-8 text-white shadow"
          >
            <div className="flex flex-col items-start">
              <p className="text-sm sm:text-base md:text-lg font-semibold mb-1">{data?.restaurantAddress}</p>
              <h6 className="text-lg sm:text-xl md:text-2xl lg:text-4xl text-white font-bold">{data?.restaurantName}</h6>{' '}
            </div>
            <div>
              <button type="button" className="btn btn-primary z-10" onClick={() => setActive(true)}>
                Write Review
              </button>
            </div>
          </div>
          <div className="w-full xl:min-h-[500px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
            <div className="w-full h-[300px] sm:h-full lg:h-full col-span-1 rounded-lg shadow bg-white p-2 sm:p-4">
              {/* <Location position={{ lat: data?.latitude, lng: data?.longitude }} /> */}
            </div>
            <div className="w-full lg:h-full col-span-1 rounded-lg shadow bg-white px-4 py-6">
              <h6 className="text-lg sm:text-xl lg:text-2xl">Address</h6>
              <div className="flex flex-col gap-4 pt-3 sm:mt-5">
                <p className="flex items-center gap-2">
                  <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                    <Icon icon="mdi:location" />
                  </span>
                  <span>{data?.restaurantAddress}</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                    <Icon icon="ph:phone-light" />
                  </span>
                  <a href={`tel:${data?.restaurantPhone}`}>+{data?.restaurantPhone}</a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                    <Icon className="w-4 h-4" icon="formkit:email" />
                  </span>
                  <a href={`mailto:${data?.restaurantEmail}`}>{data?.restaurantEmail}</a>
                </p>
              </div>
              <div className="flex items-center flex-wrap gap-2 mt-5 sm:mt-8">
                {data?.feature?.map((item, index) => (
                  <button key={index} className={`rounded-md text-xs sm:text-sm flex items-center gap-1 px-2 py-1.5 ${pillsColor[index % 4]}`}>
                    <Icon className="w-4 sm:w-5 h-4 sm:h-5" icon={item?.icon} />
                    <span className="w-[80%] sm:w-[90%] truncate font-semibold">{item?.name}</span>
                  </button>
                ))}
              </div>
              <h6 className="text-lg sm:text-xl lg:text-2xl mt-4">About</h6>
              <p className="text-xs sm:text-sm md:text-base text-ellipsis line-clamp-4 mt-1">{data?.about}</p>
            </div>
            <div className="w-full lg:h-full col-span-1 rounded-lg shadow bg-white px-4 py-6">
              <h6 className="text-lg sm:text-xl lg:text-2xl">Hours</h6>
              <div className="flex flex-col gap-2 sm:gap-4 mt-3 sm:mt-6 pb-4 sm:pb-6 border-b-2">
                {data?.workingHour ? (
                  Object.keys(data?.workingHour?.[0])

                    .map((day) => (
                      <p
                        key={day}
                        className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.[day]?.isTrue && 'text-red-500'}`}
                      >
                        <span>{day[0].toUpperCase() + day.slice(1)}</span>
                        <span>
                          {formatTime(data?.workingHour?.[0]?.[day]?.start)} - {formatTime(data?.workingHour?.[0]?.[day]?.end)}
                        </span>
                      </p>
                    ))
                ) : (
                  <>
                    <p className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.monday?.isTrue && 'text-red-500'}`}>
                      <span>Monday</span>
                      <span>-- --</span>
                    </p>
                    <p className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.tuesday?.isTrue && 'text-red-500'}`}>
                      <span>Tuesday</span>
                      <span>-- --</span>
                    </p>
                    <p className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.wednesday?.isTrue && 'text-red-500'}`}>
                      <span>Wednesday</span>
                      <span>-- --</span>
                    </p>
                    <p className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.thursday?.isTrue && 'text-red-500'}`}>
                      <span>Thursday</span>
                      <span>-- --</span>
                    </p>
                    <p className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.friday?.isTrue && 'text-red-500'}`}>
                      <span>Friday</span>
                      <span>-- --</span>
                    </p>
                    <p className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.saturday?.isTrue && 'text-red-500'}`}>
                      <span>Saturday</span>
                      <span>-- --</span>
                    </p>
                    <p className={`flex items-center justify-between font-medium text-xs sm:text-sm md:text-base ${!data?.workingHour?.[0]?.sunday?.isTrue && 'text-red-500'}`}>
                      <span>Sunday</span>
                      <span>-- --</span>
                    </p>
                  </>
                )}
              </div>
              <h6 className="text-lg sm:text-xl lg:text-2xl mt-4">Store Facilities</h6>
              <div className="flex items-center gap-8 mt-4">
                {data?.facility?.map((item, index) => (
                  <span key={index}>
                    <Icon icon={item?.icon} />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full mt-2 sm:mt-5 bg-white px-4 lg:px-8 py-6 lg:py-10 rounded-md">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">Overview </h2>
            <p className="text-xs sm:text-sm md:text-base mt-2 sm:mt-4 text-ellipsis line-clamp-[12]">{data?.overview}</p>
          </div>
          <div className="w-full mt-2 sm:mt-5 overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-1">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold col-span-2 sm:col-span-3 lg:col-span-4 xl:col-span-5">Items </h2>
            {data?.items.map((item, index) => (
              <div key={index} className="col-span-1">
                <ItemCard className="" item={item} allData={data?.items} handleWishlist={handleWishlist} />
              </div>
            ))}
          </div>

          <div className=" my-5 py-5 ">
            <div className="container overflow-hidden">
              <Swiper
                className="!p-1"
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                modules={[Pagination, Autoplay]}
                loop
                breakpoints={{
                  350: { slidesPerView: 1.2, spaceBetween: 5 },
                  640: { slidesPerView: 2, spaceBetween: 5 },
                  768: { slidesPerView: 2.5, spaceBetween: 5 },
                  1024: { slidesPerView: 3, spaceBetween: 20 },
                  1280: { slidesPerView: 3, spaceBetween: 20 },
                }}
              >
                {data?.reviews?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ReviewCard data={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <ReviewModal active={active} handleClose={() => setActive(false)} submitData={handleSubmit} />
        </section>
      )}
    </>
  );
};

export default Restaurant;
