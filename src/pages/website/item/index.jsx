import { useEffect, useMemo, useRef, useState } from 'react';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import { FreeMode, Thumbs, Autoplay, Navigation } from 'swiper/modules';
import { Rating } from 'primereact/rating';
import { Icon } from '@iconify/react';
import Loading from '../../../components/Loading';
import ReviewCard from '../../../components/websitePartials/reviewCard';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { getItem, insertReview, updateWishlist } from '../../../constant/apiRoutes';
import { optimisticUpdateWishlist } from '../../../utils/function';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart as AddtoCart } from '../../../store/cart/slice';
import ReviewModal from '../../../components/websitePartials/reviewModal';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { handleError } from '@/utils/function';
import moment from 'moment';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import ItemCard from '../../../components/websitePartials/itemCard';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import NoProduct from '@/assets/images/vectors/download.png';
import NoProfile from '@/assets/images/avatar/NoProfile.png';
import thumbnail from '../../../assets/images/vectors/download.png';

const Item = () => {
  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);
  const swiper = useSwiper();

  const { url } = useParams();
  const { token, userType, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [selectedFields, setSelectedFields] = useState({
    variant: '',
    flavour: '',
    size: '',
    count: 1,
  });
  const [item, setItem] = useState({ variant: [] });
  const [isLoading, setIsloading] = useState(true);
  const [tab, setTab] = useState('reviews');
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [reviewActive, setReviewActive] = useState(false);
  const [related, setRelated] = useState([]);
  const [restaurant, setRestaurant] = useState({});
  const alertOptions = useMemo(() => new AlertOptions(), []);
  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsloading(true);
        const { data } = await axios.get(`${getItem}/${url}`, {
          headers: { Authorization: token },
          signal: controller.signal,
        });
        if (data.error === false) {
          setItem(data?.data?.item || []);
          setRelated(data?.data?.relatedItem || []);
          setRestaurant(data?.data?.restaurant || {});
          if (data.data.item.variant && data.data.item.variant.length > 0) {
            setSelectedFields((prev) => ({ ...prev, variant: data.data.item.variant[0] }));
          }
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsloading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, [token, url, swiper]);

  const handleFieldChange = (field, value) => {
    setSelectedFields((prev) => ({ ...prev, [field]: value }));
  };

  const handleTabChange = (value) => {
    setTab(value);
  };

  const handleWishlist = async ({ contentType, data, slug, wishlist }) => {
    try {
      if (!token) {
        dispatch(openLoginModal());
        return;
      }
      if (userType !== 1) {
        dispatch(openAlertModal());
        return;
      }
      const updatedData = optimisticUpdateWishlist(slug, wishlist, data);

      setRelated((prev) => [...prev, ...updatedData]);
      const { data: res } = await axios.post(updateWishlist, { slug, contentType }, { headers: { Authorization: token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const addToCart = async () => {
    if (!token) {
      dispatch(openLoginModal());
      return;
    }
    if (userType !== 1) {
      dispatch(openAlertModal());
      return;
    }
    const body = { quantity: selectedFields.count, slug: url, contentType: 2 };

    const isValidCount = selectedFields?.count < 1;
    const isVariantExists = item?.variant?.length;
    if (isValidCount) {
      Swal.fire(alertOptions.error('Please Select A Valid Count'));
      return;
    }
    if (isVariantExists) {
      if (!selectedFields.variant) {
        Swal.fire(alertOptions.warn('Please Select A Variant!'));
        return;
      }
      body.size = selectedFields?.variant?.size;
      body.flavour = selectedFields?.variant?.flavour;
      // body.price = selectedFields?.variant?.price;
    }
    dispatch(AddtoCart({ token, body }));
    Swal.fire(alertOptions.success('Item added to cart successfully'));
  };

  // function swiperChange() {
  //   if (this.realIndex !== 0) {
  //     setPlaying(false);
  //   }
  // }

  const handleSubmit = async (data) => {
    try {
      const append = {
        userType: userType,
        review: data.review,
        rating: data.rating,
        time: moment().format('YYYY-MM-DD hh:mm:s'),
        profile: {
          profile: user.profile,
          name: `${user.firstName} ${user.lastName}`,
        },
      };
      const { data: res } = await axios.post(insertReview, { ...data, contentType: 2, slug: url }, { headers: { Authorization: token } });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
        const newData = {
          ...item,
          reviews: [...item.reviews, append],
        };
        setItem(newData);
      } else {
        Swal.fire(alertOptions.error(res.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleReview = () => {
    if (!token) {
      dispatch(openLoginModal());
    } else {
      setReviewActive(true);
    }
  };

  // const toggleFullScreen = () => {
  //   var el = document.getElementById('full-screenVideo');
  //   console.log(el.childNodes);
  //   if (el.requestFullscreen) {
  //     el.requestFullscreen();
  //   } else if (el.msRequestFullscreen) {
  //     el.msRequestFullscreen();
  //   } else if (el.mozRequestFullScreen) {
  //     el.mozRequestFullScreen();
  //   } else if (el.webkitRequestFullscreen) {
  //     el.webkitRequestFullscreen();
  //   }
  // };

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="mx-4 sm:container my-12 ">
          <Breadcrumbs
            previosLinks={[
              {
                name: item?.typeName,
                // link: `/type/${item?.typeSlug}`,
              },
              {
                name: item?.subtype,
                // link: `/subtype/${item?.subtypeSlug}`,
              },
            ]}
            currentLink={item?.name}
          />
          <div className="py-8">
            <div className="relative bg-white rounded-lg px-2 sm:px-4 lg:px-5 py-4 sm:p-6 ">
              <div className="grid gap-4 lg:gap-6 grid-cols-1 lg:grid-cols-11">
                <div className="col-span-1 lg:col-span-8 flex flex-col lg:flex-row gap-4 lg:gap-6">
                  <div className="relative w-[100%] lg:w-[50%]" data-aos="fade-up">
                    <div className="h-[350px] sm:h-[550px] flex flex-col gap-2 ">
                      <div className="h-[70%] sm:h-[80%] lg:h-[80%] relative overflow-hidden">
                        <Swiper
                          loop={true}
                          spaceBetween={10}
                          thumbs={{ swiper: thumbsSwiper }}
                          modules={[FreeMode, Thumbs, Autoplay, Navigation]}
                          className="w-full h-[100%] !p-1"
                          // onSlideChange={swiperChange}
                          navigation={{
                            prevEl: navigationPrevRef.current,
                            nextEl: navigationNextRef.current,
                          }}
                          onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = navigationPrevRef.current;
                            swiper.params.navigation.nextEl = navigationNextRef.current;
                          }}
                          // autoplay={{
                          //   delay: 2500,
                          //   disableOnInteraction: false,
                          // }}
                        >
                          {item?.files &&
                            item?.files?.map((item, index) => (
                              <SwiperSlide className="w-full h-full shadow" key={index}>
                                <img src={item} onError={(e) => (e.target.src = thumbnail)} className="w-full h-full object-center object-cover " alt={''} />
                              </SwiperSlide>
                            ))}
                          <SwiperSlide className="w-full h-full shadow">
                            <img
                              // src={`${productFilesRoute}/${item}`}
                              src={item.card}
                              className="w-full h-full object-center object-cover "
                              alt={''}
                              onError={(e) => (e.target.src = thumbnail)}
                            />
                          </SwiperSlide>
                        </Swiper>
                      </div>
                      <div className="h-[30%] sm:h-[20%] lg:h-[20%]">
                        <Swiper
                          className="w-[100%] h-[100%] !p-1 relative"
                          onSwiper={setThumbsSwiper}
                          navigation={{
                            prevEl: navigationPrevRef.current,
                            nextEl: navigationNextRef.current,
                          }}
                          onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = navigationPrevRef.current;
                            swiper.params.navigation.nextEl = navigationNextRef.current;
                          }}
                          loop={true}
                          breakpoints={{
                            300: { slidesPerView: 3, spaceBetween: 8 },
                            500: { slidesPerView: 3.8, spaceBetween: 10 },
                          }}
                          freeMode={true}
                          watchSlidesProgress={true}
                          modules={[FreeMode, Thumbs, Navigation, Autoplay]}
                        >
                          {item?.files &&
                            item?.files?.map((img, index) => (
                              <SwiperSlide className="w-full h-full shadow" key={index}>
                                <img src={img} onError={(e) => (e.target.src = thumbnail)} className="w-full h-full object-center object-cover " alt="" />
                              </SwiperSlide>
                            ))}
                          <SwiperSlide className="w-full h-full shadow">
                            <img src={item.card} onError={(e) => (e.target.src = thumbnail)} className="w-full h-full object-center object-cover " alt={''} />
                          </SwiperSlide>{' '}
                          <div
                            ref={navigationPrevRef}
                            className="absolute top-10 left-1 z-50 w-[25px]  h-[25px] bg-black-500 bg-opacity-30 hover:bg-opacity-45 text-white cursor-pointer flex justify-center items-center rounded"
                          >
                            <Icon className="w-[16px]  h-[16px] " icon="ep:arrow-left-bold" />
                          </div>
                          <div
                            ref={navigationNextRef}
                            className="absolute top-10 right-1 z-50 w-[25px]  h-[25px] bg-black-500 bg-opacity-30 hover:bg-opacity-45 text-white cursor-pointer flex justify-center items-center rounded"
                          >
                            <Icon className="w-[16px]  h-[16px] " icon="ep:arrow-right-bold" />
                          </div>
                        </Swiper>
                      </div>
                    </div>
                  </div>
                  <div className="relative w-[100%] lg:w-[50%]" data-aos="fade-up">
                    <div className="flex flex-col">
                      <h5 className="text-lg md:text-2xl lg:text-3xl font-bold mt-2">{item?.name}</h5>
                      <div className="flex items-center gap-2 md:gap-4 mt-1">
                        <Rating
                          value={item?.rating}
                          // value={3}
                          readOnly
                          cancel={false}
                          pt={{
                            offIcon: {
                              className: '!w-5 !h-4',
                            },
                            onIcon: { className: '!w-5 !h-4 !text-yellow-400' },
                            root: { className: '!gap-0' },
                          }}
                        />
                        <span className="text-xs font-medium md:text-sm text-gray-400">
                          {item?.reviewCount ? `( There ${item?.reviewCount > 1 ? 'are' : 'is'} ${item?.reviewCount} reviews. )` : ' ( There are no reviews yet. )'}
                        </span>
                      </div>
                      <hr className="my-5" />
                      <div className="flex items-end gap-4">
                        {item?.price && !selectedFields?.variant && <span className=" text-lg md:text-2xl  font-semibold">{`${item?.price ? item?.price : 'Rs: 000.00'}`}</span>}
                        {selectedFields?.variant && (
                          <span className=" text-lg md:text-2xl  font-semibold">{`Rs ${selectedFields?.variant?.price ? selectedFields?.variant?.price : 'Rs: 000.00'}`}</span>
                        )}
                      </div>
                      <p className="text-xs md:text-sm text-gray-400">
                        <b className="font-medium"> Type:</b> {item?.typeName ? item?.typeName : '---'}
                      </p>
                      <p className="text-xs md:text-sm text-gray-400 mb-2">
                        <b className="font-medium">Sub Type:</b> {item?.subtype ? item?.subtype : '---'}
                      </p>
                      {/* <div dangerouslySetInnerHTML={{ __html: item?.longDescription?.length > 250 ? `${item.longDescription.slice(0, 2350)}...` : item?.longDescription }}> */}
                      <div dangerouslySetInnerHTML={{ __html: item?.description }}></div>
                      {item?.variant && item?.variant?.length > 0 && (
                        <div className="flex items-center flex-wrap gap-3 mt-3">
                          {item?.variant?.map((varnt, index) => (
                            <button
                              key={index}
                              className={`btn btn-primary text-black-500 text-xs ${varnt !== selectedFields.variant && 'bg-gray-300'}`}
                              onClick={() => handleFieldChange('variant', varnt)}
                            >
                              {`${varnt?.flavour} - ${varnt?.size}`}
                            </button>
                          ))}
                        </div>
                      )}
                      <hr className="my-5" />
                      <div className="flex flex-col gap-2 md:gap-4 my-6">
                        <div className="flex  gap-2 xs:gap-4  ">
                          <div className="flex items-center box-border rounded-full border border-main p-[1px] sm:p-[2px]">
                            <button
                              className="hover:text-white hover:bg-main active:bg-primary-600 py-2 px-4 rounded-full transition-all duration-200 ease-linear "
                              type="button"
                              onClick={() => handleFieldChange('count', selectedFields.count == 1 ? selectedFields.count : selectedFields.count - 1)}
                            >
                              -
                            </button>
                            <div className="py-1.5  px-4 flex w-[30px] sm:w-[50px] items-center justify-center cursor-default">{selectedFields.count}</div>
                            <button
                              className="hover:text-white hover:bg-main active:bg-primary-600 py-2 px-4 rounded-full transition-all duration-200 ease-linear"
                              type="button"
                              onClick={() => handleFieldChange('count', selectedFields.count + 1)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            className="text-xs sm:text-sm text-white bg-main hover:bg-primary-800 active:bg-primary-700 py-2 px-4 rounded-full transition-all duration-200 ease-linear capitalize"
                            onClick={addToCart}
                          >
                            add to cart
                          </button>
                        </div>
                      </div>
                      <hr />
                      <div className="mt-4">
                        <button className="btn btn-primary  z-10" type="button" onClick={handleReview}>
                          Write Review
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-aos="fade-left" className="col-span-1 lg:col-span-3 bg-black-50 rounded-md px-4 py-5 shadow">
                  <div className="flex flex-col">
                    <p className="text-sm font-semibold mb-5">Delivery</p>
                    <p className="flex items-center gap-2 mb-2 text-sm">
                      <Icon className="w-4 h-4" icon="mdi:location" /> Hyderabad
                    </p>
                    <p className="flex items-center gap-2 mb-2 text-sm">
                      <Icon className="w-4 h-4" icon="mdi:truck-delivery-outline" /> Standard Delivery 15 - 45 min(s)
                    </p>
                    <p className="flex items-center gap-2 text-sm">
                      <Icon className="w-4 h-4" icon="heroicons:credit-card" /> Cash on Delivery Available
                    </p>
                  </div>
                  {restaurant?.verified && (
                    <>
                      <hr className="my-4" />
                      <div className="flex flex-col">
                        <p className="text-sm font-semibold mb-5">Service</p>
                        <p className="flex  gap-2 mb-2 text-sm">
                          <Icon className="w-4 h-4" icon="iconoir:verified-user" />
                          <span className="flex flex-col">
                            <span>Integrate Verified</span>
                            <span className="text-black-400 text-xs font-medium">Get exactly what you ordered</span>
                          </span>
                        </p>
                      </div>
                    </>
                  )}
                  <hr className="my-4" />
                  <div className="flex flex-col space-y-2">
                    <p className="text-sm font-semibold">Sold by:</p>
                    <Link to={`/restaurant/${restaurant?.restaurantSlug}`} className="flex gap-3 items-center">
                      <span className="w-6 h-6 rounded-full">
                        <img src={restaurant?.restaurantLogo ? restaurant?.restaurantLogo : NoProfile} alt={restaurant?.restaurantName} />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-blue-500 text-sm font-medium">{restaurant?.restaurantName}</span>
                        <span className="text-xs font-medium">{restaurant?.address}</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-10 xs:mt-16 lg:mt-30">
              <div className=" flex flex-col gap-5">
                <div className="w-[100%] overflow-x-scroll md:overflow-x-clip flex gap-5 border-b-2">
                  <span
                    onClick={() => handleTabChange('description')}
                    className={`min-w-[120px] cursor-pointer tab-underline text-center ${
                      tab === 'description' ? 'border-main border-b-[3px]' : 'hover:after:bg-main'
                    } text-sm sm:text-base lg:text-lg font-medium`}
                  >
                    Description
                  </span>

                  <span
                    onClick={() => handleTabChange('reviews')}
                    className={`min-w-[120px] cursor-pointer tab-underline text-center ${
                      tab === 'reviews' ? 'border-main border-b-[3px]' : 'hover:after:bg-main'
                    } text-sm sm:text-base lg:text-lg font-medium `}
                  >
                    Reviews
                  </span>
                </div>
                {tab === 'description' && (
                  <div className="flex flex-col gap-8 ">
                    <div className="bg-white p-2 sm:p-4 lg:p-8 rounded-lg">{item?.longDescription}</div>
                  </div>
                )}
                {tab === 'reviews' && (
                  <div className="flex flex-col gap-6" data-aos="fade-top">
                    <div className="flex items-start lg:grid lg:grid-cols-2 gap-4">
                      {item?.reviews && item?.reviews?.length > 0 ? (
                        item?.reviews?.slice(0, 10).map((item, index) => <ReviewCard data={item} key={index} className="flex-grow-0 bg-white" />)
                      ) : (
                        <div className="w-full text-center">
                          <span className="font-semibold text-lg">No Reviews Yet!</span>
                          <span className="flex w-full justify-center">
                            <img src={NoProduct} alt="no-reviews" />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
            {/* {related.length > 0 && ( */}
            <div className="mt-8">
              <h6 className="w-[98%] text-gray-700 flex flex-wrap text-xl mb-8 leading-none">Related Items</h6>
              <Swiper
                className="!p-1"
                breakpoints={{
                  280: { slidesPerView: 1.5 },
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
              >
                {related.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ItemCard item={item} handleWishlist={handleWishlist} allData={related} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            {/* )} */}

            <ReviewModal active={reviewActive} handleClose={() => setReviewActive(false)} submitData={handleSubmit} />
          </div>
        </div>
      )}
    </>
  );
};

export default Item;
