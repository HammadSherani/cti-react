import { Swiper, SwiperSlide } from 'swiper/react';
import ProductCard from '../../../components/websitePartials/productCard';
import { Autoplay, FreeMode, Navigation, Thumbs } from 'swiper/modules';
import ReviewCard from '../../../components/websitePartials/reviewCard';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { Rating } from 'primereact/rating';
import { Icon } from '@iconify/react';
import ReviewModal from '../../../components/websitePartials/reviewModal';
import { handleError, handleImageError, optimisticUpdateWishlist } from '../../../utils/function';
import axios from 'axios';
import { checkCart, getProduct, insertReview, updateWishlist } from '../../../constant/apiRoutes';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { openAlertModal, openLoginModal } from '../../../store/modals/slice';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import Loading from '../../../components/Loading';
import { addToCart as insertCart } from '../../../store/cart/slice';
import profile from '../../../assets/images/avatar/NoProfile.png';
import thumbnail from '../../../assets/images/vectors/download.png';

const Product = () => {
  const { url } = useParams();
  const { token, userType } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const alertOptions = useMemo(() => new AlertOptions(), []);
  const reviewsRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [product, setProduct] = useState({});
  const [shopInfo, setShopInfo] = useState({});
  const [related, setRelated] = useState([]);
  const [reviewActive, setReviewActive] = useState(false);
  const [tab, setTab] = useState('description');
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [stock, setStock] = useState(true);
  const [selectedFields, setSelectedFields] = useState({
    color: '',
    size: '',
    count: 1,
  });

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(`${getProduct}/${url}`, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setProduct(data.data.product || {});
          setShopInfo(data.data.shopInfo || {});
          setRelated(data.data.relatedProduct || []);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, [url, token]);

  const handleFieldChange = (field, value) => {
    setSelectedFields((prev) => ({ ...prev, [field]: value }));
  };
  const handleTabChange = (value) => {
    setTab(value);
  };

  const handleSubmit = useCallback(
    async (data) => {
      try {
        const { data: res } = await axios.post(insertReview, { ...data, contentType: 1, slug: url }, { headers: { Authorization: token } });
        if (res.error === false) {
          Swal.fire(alertOptions.success(res?.message));
          const { data: prodres } = await axios.get(`${getProduct}/${url}`, { headers: { Authorization: token } });
          if (prodres.error === false) {
            const { rating, reviews, reviewCount } = prodres.data.product;
            setProduct((prev) => ({ ...prev, rating, reviews, reviewCount }));
          }
        } else {
          Swal.fire(alertOptions.error(res?.message));
        }
        setTab('reviews');
        setTimeout(() => reviewsRef.current.scrollIntoView({ behaviour: 'smooth' }), 2000);
      } catch (error) {
        handleError(error);
      }
    },
    [alertOptions, token, url],
  );

  const handleReview = () => {
    if (!token) {
      dispatch(openLoginModal());
    } else {
      setReviewActive(true);
    }
  };

  const handleWishlist = useCallback(async () => {
    try {
      if (!token) {
        dispatch(openLoginModal());
        return;
      }
      if (userType !== 1) {
        dispatch(openAlertModal());
        return;
      }
      setProduct((prev) => ({ ...prev, wishlist: !prev.wishlist }));
      const { data } = await axios.post(updateWishlist, { contentType: 1, slug: url }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data?.message));
      }
    } catch (error) {
      handleError(error);
    }
  }, [token, userType, url, dispatch, alertOptions]);

  useEffect(() => {
    const controller = new AbortController();
    const checkInventory = async ({ size, color, quantity }) => {
      try {
        const { data } = await axios.post(
          checkCart,
          {
            size,
            color,
            quantity,
            slug: url,
          },
          { signal: controller.signal },
        );
        if (data.error) {
          // Swal.fire(alertOptions.error(data.message));
          setStock(false);
        } else {
          setStock(true);
        }
      } catch (error) {
        handleError(error);
      }
    };

    const isValidCount = selectedFields.count > 0;
    const isColorSelected = selectedFields.color !== '';
    const isSizeSelected = selectedFields.size !== '';
    const isColorsExists = product?.color !== null;
    const isSizeExists = product?.size !== null;

    if (!isLoading && isValidCount && !isColorsExists && !isSizeExists) {
      checkInventory({ quantity: selectedFields.count });
    } else if (!isLoading && isValidCount && isColorsExists && isColorSelected && !isSizeExists) {
      checkInventory({ color: selectedFields.color, quantity: selectedFields.count });
    } else if (!isLoading && isValidCount && isSizeExists && isSizeSelected && !isColorsExists) {
      checkInventory({ size: selectedFields.size, quantity: selectedFields.count });
    } else if (!isLoading && isValidCount && isSizeExists && isSizeSelected && isColorsExists && isColorSelected) {
      checkInventory({ size: selectedFields.size, quantity: selectedFields.count, color: selectedFields.color });
    }
    return () => controller.abort();
  }, [alertOptions, isLoading, product?.color, product?.size, selectedFields.color, selectedFields.count, selectedFields.size, url]);

  const addToCart = () => {
    if (!token) {
      dispatch(openLoginModal());
      return;
    }
    if (userType !== 1) {
      dispatch(openAlertModal());
      return;
    }
    const body = { quantity: selectedFields.count, slug: url, contentType: 1 };

    const isValidCount = selectedFields.count > 0;
    const isColorSelected = selectedFields.color !== '';
    const isSizeSelected = selectedFields.size !== '';
    const isColorsExists = product?.color !== null;
    const isSizeExists = product?.size !== null;

    if (!isValidCount) {
      Swal.fire(alertOptions.error('Please Select A Valid Quantity'));
      return;
    }
    if (isSizeExists && !isSizeSelected) {
      Swal.fire(alertOptions.error('Please Select Size Of Product'));
      return;
    }
    if (isColorsExists && !isColorSelected) {
      Swal.fire(alertOptions.error('Please Select Color Of Product'));
      return;
    }

    if (isSizeExists) {
      body.size = selectedFields.size;
    }
    if (isColorsExists) {
      body.color = selectedFields.color;
    }
    dispatch(insertCart({ token, body }));
    Swal.fire(alertOptions.success('Product Added to Cart'));
  };

  const handleRelatedWishlist = async ({ contentType, slug, data, wishlist }) => {
    try {
      if (!token) {
        dispatch(openLoginModal());
        return;
      }
      const body = {
        contentType,
        slug,
      };
      const updatedData = optimisticUpdateWishlist(slug, wishlist, data);

      setRelated(updatedData);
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
      {isLoading ? (
        <Loading />
      ) : (
        <div className="container my-5 sm:my-8">
          <Breadcrumbs
            previosLinks={[
              {
                name: product?.category,
                link: `/category/${product?.categorySlug}`,
              },
              {
                name: product?.subcategory,
                link: `/subcategory/${product?.subcategorySlug}`,
              },
            ]}
            currentLink={`${product?.name.slice(0, 35)}...`}
          />
          <div className=" bg-white rounded-lg px-2 sm:px-4 lg:px-5 py-4 sm:py-6 lg:py-8">
            <div className="relative grid gap-4 lg:gap-6 grid-cols-1 lg:grid-cols-11">
              <div className="col-span-1 lg:col-span-8 grid gap-4 lg:gap-5 grid-cols-1 lg:grid-cols-2">
                <div className="relative col-span-1 lg:col-span-1 h-[350px] sm:h-[450px] flex flex-col gap-2" data-aos="fade-right">
                  <div className="w-full h-[70%] sm:h-[85%] lg:h-[78%] xl:h-[75%] ">
                    <Swiper
                      className="!wfull !h-full !p-1"
                      loop={true}
                      spaceBetween={10}
                      thumbs={{ swiper: thumbsSwiper }}
                      modules={[FreeMode, Thumbs, Navigation, Autoplay]}
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                    >
                      <SwiperSlide className="w-full h-full shadow">
                        <img src={product?.card} onError={(e) => (e.target.src = thumbnail)} className="w-full h-full object-contain" alt={`${product?.name} Images`} />
                      </SwiperSlide>
                      {product?.files &&
                        product?.files?.map((item, index) => (
                          <SwiperSlide className="w-full h-full shadow" key={index}>
                            <img src={item} className="w-full h-full object-contain my-auto" alt={`${product?.name} Images`} onError={(e) => handleImageError(e, 'p-4')} />
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  </div>
                  <div className="w-full h-[30%] sm:h-[15%] lg:h-[22%] xl:h-[25%] ">
                    <Swiper
                      className="!w-full !h-full !p-1"
                      onSwiper={setThumbsSwiper}
                      loop={true}
                      spaceBetween={10}
                      breakpoints={{
                        300: { slidesPerView: 3, spaceBetween: 8 },
                        500: { slidesPerView: 4, spaceBetween: 8 },
                        1024: { slidesPerView: 3.5, spaceBetween: 12 },
                        1280: { slidesPerView: 4, spaceBetween: 15 },
                      }}
                      freeMode={true}
                      watchSlidesProgress={true}
                      modules={[FreeMode, Thumbs, Navigation, Autoplay]}
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                    >
                      <SwiperSlide className="w-full h-full shadow">
                        <img src={product?.card} className="w-full h-max object-contain" alt={`${product?.name} Images`} onError={(e) => (e.target.src = thumbnail)} />
                      </SwiperSlide>
                      {product.files &&
                        product.files.map((item, index) => (
                          <SwiperSlide className="w-full h-full shadow flex !items-center" key={index}>
                            <img src={item} className="w-full my-auto object-contain" alt={`${product?.name} Images`} onError={(e) => handleImageError(e, 'p-4')} />
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  </div>
                </div>
                <div className="relative col-span-1 lg:col-span-1" data-aos="fade-left">
                  <div className="flex flex-col">
                    {product?.brand && <p className="text-xs md:text-base lg:text-lg text-gray-400">{product?.brand}</p>}
                    <p className="text-xs md:text-sm lg:text-sm text-gray-400">
                      {product?.category} &gt; {product?.subcategory}
                    </p>
                    <h5 className="text-lg md:text-lg lg:text-xl font-semibold mt-2">{product?.name}</h5>
                    <div className="flex items-center gap-2 md:gap-4 mt-1">
                      <Rating
                        value={product?.rating}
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
                      <span className="text-xs md:text-base text-gray-400">({product?.reviewCount})</span>
                    </div>
                    <div className="w-16 mt-2 border-black-400 border-b-[3px]" />
                    <div className="flex justify-between items-center gap-4 mt-3">
                      <span className=" text-lg md:text-xl  font-semibold">{product?.price}</span>
                      <span className={`badge text-white text-[10px] font-medium tracking-wide ${stock ? 'bg-green-500' : 'bg-danger-500'}`}>
                        {stock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                    <div className="text-xs md:text-sm text-gray-500 mt-3 text-ellipsis line-clamp-2">{product?.description}</div>
                    <a href="#description" className="text-blue-400 w-max hover:underline text-xs md:text-sm">
                      See All
                    </a>
                    <div className="flex flex-col gap-4 mt-3 mb-6">
                      {product?.color && (
                        <div className="flex flex-col gap-1 md:gap-2 ">
                          <h6 className="text-xs md:text-sm text-gray-600">Colors</h6>
                          <div className="flex gap-2 md:gap-3 items-center">
                            {product.color.map((item, index) => (
                              <div
                                key={index}
                                onClick={() => handleFieldChange('color', item)}
                                className={`md:w-5 w-6 h-6 md:h-5 rounded-full transition-all ease-in cursor-pointer ${selectedFields.color === item ? 'scale-125' : ''} ${item.toLowerCase() === 'white' && 'border border-black-500'}`}
                                style={{ backgroundColor: item }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                      {product?.size && (
                        <div className="flex flex-col gap-2 md:gap-2 ">
                          <h6 className="text-xs md:text-base text-gray-600">Size</h6>
                          <div className="flex gap-2 md:gap-3 items-center">
                            {product.size.map((item, index) => (
                              <div
                                key={index}
                                onClick={() => handleFieldChange('size', item)}
                                className={`border text-[10px] xs:text-xs md:text-sm border-gray-400 py-[6px] px-[12px] rounded-md cursor-pointer transition-all ease-in ${
                                  selectedFields.size === item ? 'bg-black-800 text-white ' : ''
                                } `}
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <hr />
                    <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start justify-between gap-2 xs:gap-4 my-6 ">
                      <div className="flex flex-wrap gap-2">
                        <div className="flex-grow-0 flex items-center box-border rounded-full border border-main p-[1px] sm:px-[2px]">
                          <button
                            className="hover:text-white hover:bg-main active:bg-primary-600 py-1 px-2.5 rounded-full transition-all duration-200 ease-linear disabled:opacity-50 disabled:cursor-not-allowed"
                            type="button"
                            onClick={() => handleFieldChange('count', selectedFields.count == 1 ? selectedFields.count : selectedFields.count - 1)}
                            disabled={!stock}
                          >
                            -
                          </button>
                          <div className="py-0.5  px-2 flex w-[25px] sm:w-[30px] items-center justify-center cursor-default">{selectedFields.count}</div>
                          <button
                            className="hover:text-white hover:bg-main active:bg-primary-600 py-1 px-2.5 rounded-full transition-all duration-200 ease-linear disabled:opacity-50 disabled:cursor-not-allowed"
                            type="button"
                            onClick={() => handleFieldChange('count', selectedFields.count + 1)}
                            disabled={!stock}
                          >
                            +
                          </button>
                        </div>
                        <button
                          className={` flex-grow-0 ${
                            !product?.wishlist
                              ? 'btn-outline-primary py-2 px-2.5 rounded-full transition-all duration-200 ease-linear'
                              : 'btn-primary py-2 px-3 sm:px-2 rounded-full transition-all duration-200 ease-linear'
                          } `}
                          type="button"
                          onClick={handleWishlist}
                        >
                          <Icon className="w-3.5 sm:w-5 h-3.5 sm:h-5" icon={!product?.wishlist ? 'ph:heart' : 'ph:heart-fill'} />
                        </button>
                        <button
                          type="button"
                          disabled={!stock}
                          onClick={addToCart}
                          className="flex-grow-0 text-xs sm:text-sm text-white bg-main hover:bg-primary-600 active:bg-primary-500 py-2 px-4 rounded-full transition-all duration-200 ease-linear capitalize disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {stock ? 'Add to cart' : 'Out Of Stock'}
                        </button>
                      </div>

                      <button className="inline-block btn btn-primary rounded-full z-10 text-sm min-w-min py-2" type="button" onClick={handleReview}>
                        Write Review
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div data-aos="fade-left" className="col-span-1 lg:col-span-3 bg-black-50 rounded-md px-3 py-4 h-max shadow">
                <Link to={`/seller/${shopInfo?.slug}`} className="shadow-sm bg-white sm:px-3 px-2 md:py-10 py-2 rounded-md flex items-center gap-2 sm:gap-2.5">
                  <div className="w-[50px] sm:w-[25%]">
                    <img src={shopInfo?.logo} alt="logo" className="w-16 h-16 object-contain object-center rounded-lg" onError={(e) => (e.target.src = profile)} />
                  </div>
                  <div className="w-[150px] sm:w-[75%] flex flex-col justify-center">
                    <h6 className="flex items-center gap-2 text-xs font-semibold md:text-base ">
                      <Icon icon={'jam:store'} /> <span className="w-[90%] text-ellipsis line-clamp-1">{shopInfo?.name}</span>
                      <Icon className="w-5 h-5 text-main" icon="ic:sharp-verified" />
                    </h6>
                    <p className="flex items-center gap-2 text-[8px] sm:text-xs text-gray-500 mt-1">{shopInfo?.rating} Positive Seller Ratings</p>
                  </div>
                </Link>
                <hr className="my-4" />
                <div className="space-y-4">
                  <div className="px-4 py-6 bg-white rounded-md flex items-center gap-3 justify-between shadow-sm">
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 sm:w-5 h-4 sm:h-5 text-primary-500" icon="bx:category" />
                      <span className="text-xs sm:text-sm lg:text-sm font-medium">Total Categories</span>
                    </span>
                    <span className="text-xs sm:text-sm lg:text-sm font-medium">{shopInfo?.categories}</span>
                  </div>
                  <div className="px-4 py-6 bg-white rounded-md flex items-center gap-3 justify-between shadow-sm">
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 sm:w-5 h-4 sm:h-5 text-primary-500" icon="fluent-mdl2:product-variant" />
                      <span className="text-xs sm:text-sm lg:text-sm font-medium">Total Products</span>
                    </span>
                    <span className="text-xs sm:text-sm lg:text-sm font-medium">{shopInfo?.products}</span>
                  </div>
                  <div className="px-4 py-6 bg-white rounded-md flex items-center gap-3 justify-between shadow-sm">
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 sm:w-5 h-4 sm:h-5 text-primary-500" icon="ic:outline-rate-review" />
                      <span className="text-xs sm:text-sm lg:text-sm font-medium">Total reviews</span>
                    </span>
                    <span className="text-xs sm:text-sm lg:text-sm font-medium">{shopInfo?.reviews}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-10 xs:mt-16 lg:mt-30" ref={reviewsRef}>
              <div className=" flex flex-col gap-5">
                <div className="w-[100%] overflow-x-scroll md:overflow-x-clip flex gap-5 border-b-2">
                  <span
                    id="description"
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
                    <div className="bg-white p-2 sm:p-4 lg:p-8 rounded-lg space-y-6">
                      {product?.description && (
                        <div className="flex flex-col gap-2 xs:gap-4">
                          <h6 className="text-lg sm:text-xl">Description</h6>
                          <div>{product?.longDescription}</div>
                        </div>
                      )}
                      {product?.specification && (
                        <div className="flex flex-col gap-2 xs:gap-4">
                          <h6 className="text-lg sm:text-xl">Specifications</h6>
                          <div>{product?.specification}</div>
                        </div>
                      )}
                      {product?.feature && (
                        <div className="flex flex-col gap-4">
                          <h6 className="text-lg sm:text-xl">Features</h6>
                          <div>{product?.feature}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                {tab === 'reviews' && (
                  <div className="flex flex-col gap-6" data-aos="fade-top">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {product?.reviews?.map((item, index) => (
                        <ReviewCard data={item} key={index} className="!bg-black-50" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-8">
              <h6 className="w-[98%] text-gray-700 flex flex-wrap text-xl mb-8 leading-none">Related Products</h6>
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
                {related?.map((item, index) => (
                  <SwiperSlide key={index}>
                    <ProductCard className="!bg-black-100" data={item} allData={related} handleWishlist={handleRelatedWishlist} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <ReviewModal active={reviewActive} handleClose={() => setReviewActive(false)} submitData={handleSubmit} />
          </div>
        </div>
      )}
    </>
  );
};

export default Product;
