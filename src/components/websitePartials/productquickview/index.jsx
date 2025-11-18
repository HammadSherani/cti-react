import Modal from '@/components/ui/Modal';
import Loading from '../../../components/Loading';
import { getProduct } from '../../../constant/apiRoutes';

import { FreeMode, Thumbs, Autoplay, Navigation } from 'swiper/modules';
import { useSelector } from 'react-redux';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useEffect, useState } from 'react';
import { Rating } from 'primereact/rating';
import PropTypes from 'prop-types';
import axios from 'axios';
import { handleError } from '@/utils/function';
import Thumbnail from '../../../assets/images/vectors/download.png';
const ProductQuickView = ({ active, handleClose, url }) => {
  const { token } = useSelector((state) => state.auth);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [selectedFields, setSelectedFields] = useState({
    color: '',
    size: '',
    count: 1,
  });
  useEffect(() => {
    const getData = async () => {
      setIsLoading(true);
      try {
        const { data } = await axios.get(`${getProduct}/${url}/quickview`, { headers: { Authorization: token } });
        if (data.error === false) {
          setData(data?.product[0]);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    if (active === true) {
      getData();
    }
  }, [active, url]);

  const handleFieldChange = (field, value) => {
    setSelectedFields((prev) => ({ ...prev, [field]: value }));
  };

  // useEffect(() => {
  //   const checkInventory = async ({ size, color, quantity }) => {
  //     try {
  //       const { data } = await axios.post(checkCart, {
  //         size,
  //         color,
  //         quantity,
  //         url,
  //       });
  //       if (data.error) {
  //         handleClose();
  //         toast.error(data.message);
  //         setStock(false);
  //       } else {
  //         setStock(true);
  //       }
  //     } catch (error) {
  //       console.error(error.message);
  //     }
  //   };

  //   const isValidProduct = data?.size && data?.color;
  //   const isValidSize = selectedFields.size !== "";
  //   const isValidColor = selectedFields.color !== "";
  //   const isValidCount = selectedFields.count > 0;

  //   if (
  //     isValidProduct &&
  //     isValidSize &&
  //     isValidColor &&
  //     isValidCount &&
  //     active
  //   ) {
  //     checkInventory({
  //       color: selectedFields.color,
  //       size: selectedFields.size,
  //       quantity: selectedFields.count,
  //     });
  //   } else if (
  //     !data?.size &&
  //     data?.color &&
  //     isValidColor &&
  //     isValidCount &&
  //     active
  //   ) {
  //     checkInventory({
  //       color: selectedFields.color,
  //       quantity: selectedFields.count,
  //     });
  //   } else if (!isValidProduct && isValidCount && active) {
  //     checkInventory({ quantity: selectedFields.count });
  //   }
  // }, [
  //   data?.color,
  //   data?.size,
  //   selectedFields.color,
  //   selectedFields.count,
  //   selectedFields.size,
  //   url,
  //   active,
  // ]);

  // const addToCart = () => {
  //   if (!token) {
  //     toast.error("Please Login To Add Product");
  //     return;
  //   }
  //   const isValidProduct = data?.size && data?.color;
  //   const isValidSize = selectedFields.size !== "";
  //   const isValidColor = selectedFields.color !== "";
  //   const isValidCount = selectedFields.count > 0;
  //   const body = { quantity: selectedFields.count, url };
  //   if (isValidProduct && !isValidSize && !isValidColor && !isValidCount) {
  //     toast.error("Please Select Color,Size & Quantity");
  //   } else if (!data?.size && data?.color && !isValidColor && !isValidCount) {
  //     toast.error("Please Select Color & Quantity");
  //   } else if (!isValidProduct && !isValidCount) {
  //     toast.error("Please Select Quantity");
  //   }

  //   if (data?.size) {
  //     body.size = selectedFields.size;
  //   }
  //   if (data?.color) {
  //     body.color = selectedFields.color;
  //   }
  //   dispatch(addToCart({ token, body }));
  //   toast.success("Product Added to Cart");
  // };

  function swiperChange() {
    if (this.realIndex !== 0) {
      setPlaying(false);
    }
  }

  return (
    <>
      <Modal
        title="Product Quick View"
        label="Login Form"
        labelClass="btn-outline-dark"
        activeModal={active}
        onClose={handleClose}
        themeClass="w-full !text-black-500 !bg-primary-500 !text-white"
        centered={true}
        noFade={false}
        className="max-w-xl md:max-w-3xl lg:max-w-5xl flex flex-col items-end justify-center my-8 z-50"
      >
        {isLoading ? (
          <div className="flex justify-center">
            <Loading />
          </div>
        ) : (
          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-3 mx-auto">
            <div className="w-[100%] md:w-[50%] flex flex-col gap-4 md:gap-6">
              <div className="relative col-span-1 lg:col-span-1" data-aos="fade-right">
                <div className="h-[350px] sm:h-[450px] md:h-[500px] flex flex-col gap-2">
                  <div className="h-[70%] sm:h-[80%] md:h-[75%] lg:h-[75%]">
                    <Swiper
                      loop={true}
                      spaceBetween={10}
                      thumbs={{ swiper: thumbsSwiper }}
                      modules={[FreeMode, Thumbs, Navigation, Autoplay]}
                      className="!w-full !h-full !p-1"
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                    >
                      <SwiperSlide className="w-full h-full shadow">
                        <img src={data?.card} className="w-full h-full object-contain" alt={`${data?.name} Images`} onError={(e) => (e.target.src = Thumbnail)} />
                      </SwiperSlide>
                      {data?.files &&
                        data?.files.map((item, index) => (
                          <SwiperSlide className="w-full h-full shadow" key={index}>
                            <img src={item} className="w-full h-full object-contain" alt={`${data?.name} Images`} />
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  </div>
                  <div className="h-[30%] sm:h-[20%] md:h-[25%] lg:h-[25%]">
                    <Swiper
                      className="!w-full !h-full !p-1"
                      onSwiper={setThumbsSwiper}
                      loop={true}
                      spaceBetween={12}
                      breakpoints={{
                        300: { slidesPerView: 3, spaceBetween: 8 },
                        500: { slidesPerView: 4, spaceBetween: 8 },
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
                        <img src={data?.card} className="w-full h-full object-contain" alt={`${data?.name} Images`} onError={(e) => (e.target.src = Thumbnail)} />
                      </SwiperSlide>
                      {data?.files &&
                        data?.files.map((item, index) => (
                          <SwiperSlide className="w-full h-full shadow" key={index}>
                            <img src={item} className="w-full h-full object-contain" alt={`${data?.name} Images`} />
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[100%] md:w-[50%] relative">
              <div className="flex flex-col gap-1 xs:gap-2 lg:gap-2">
                {data?.brand && <p className="text-xs md:text-base lg:text-lg text-gray-400">{data?.brand}</p>}
                <p className="text-xs md:text-base lg:text-lg text-gray-400">
                  {data?.category} &gt; {data?.subcategory}
                </p>
                <h5 className="font-bold text-lg sm:text-2xl">{data.name}</h5>
                <div className="flex items-center gap-4">
                  <Rating value={data?.rating} readOnly cancel={false} pt={{ onIcon: { className: '!text-yellow-400' } }} />
                  <span className="text-gray-400 text-sm sm:text-base">{data.reviewCount} reviews</span>
                </div>
                <div className="flex items-end gap-4 ">
                  {/* <span className="text-gray-400 line-through ">
                      PKR 40000
                    </span> */}
                  <span className="text-red-500 text-lg sm:text-2xl font-semibold">{`${data?.price}`}</span>
                </div>
                <div className="text-gray-500 text-sm sm:text-base">{data?.description?.length > 250 ? `${data.description.slice(0, 250)}...` : data?.description}</div>

                <div className="flex flex-wrap items-start gap-y-2 gap-x-10">
                  {data?.color && (
                    <div className="flex flex-col gap-1 md:gap-4">
                      <h6 className="text-xs md:text-base text-gray-600">Colors</h6>
                      <div className="flex gap-2 md:gap-3 items-center">
                        {data?.color.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => handleFieldChange('color', item)}
                            className={`md:w-6 w-6 h-6 md:h-6 rounded-full transition-all ease-in cursor-pointer   ${selectedFields.color === item ? 'scale-125' : ''} ${item.toLowerCase() === 'white' ? 'border-2 border-black-500' : ''}`}
                            style={{ backgroundColor: item }}
                          ></div>
                        ))}
                      </div>
                    </div>
                  )}
                  {data?.size && (
                    <div className="flex flex-col gap-2 md:gap-4">
                      <h6 className="text-xs md:text-base text-gray-600">Size</h6>
                      <div className="flex gap-2 md:gap-4 items-center">
                        {data?.size.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => handleFieldChange('size', item)}
                            className={`border text-[10px] xs:text-xs md:text-base border-gray-400 py-[6px] px-[12px] rounded-md cursor-pointer transition-all ease-in ${
                              selectedFields.size === item ? 'bg-black-800 text-white ' : ''
                            } `}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* <div className="flex items-center box-border self-end flex-1">
                    <button
                      className="btn btn-outline-primary py-2 px-3 rounded-none "
                      type="button"
                      onClick={() =>
                        handleFieldChange(
                          "count",
                          selectedFields.count == 1
                            ? selectedFields.count
                            : selectedFields.count - 1
                        )
                      }
                    >
                      -
                    </button>
                    <div className="py-2 px-4 flex w-[50px] items-center justify-center  border-t border-b border-main cursor-default">
                      {selectedFields.count}
                    </div>
                    <button
                      className="btn btn-outline-primary py-2 px-3 rounded-none"
                      type="button"
                      onClick={() =>
                        handleFieldChange("count", selectedFields.count + 1)
                      }
                    >
                      +
                    </button>
                  </div> */}
                </div>

                {/* <div className="flex flex-wrap gap-4 mt-2">
                  {data.redirect_url ? (
                    <a className="btn btn-primary  py-2" href={data.redirect_url} target="_blank" rel="noreferrer">
                      Buy Now
                    </a>
                  ) : (
                    <>
                      <button className="" type="button" onClick={() => handleReveal({ phone: data?.phone })}>
                        <Icon icon="logos:whatsapp-icon" width={24} height={24} />
                      </button>
                      <a href={`mailto:${data?.email}`} className="btn btn-primary">
                        Mail
                      </a>
                    </>
                  )}
                </div> */}
              </div>
            </div>
            <button onClick={handleClose} className="btn btn-primary absolute right-0 bottom-0">
              Close
            </button>
          </div>
        )}
      </Modal>
    </>
  );
};

export default ProductQuickView;

ProductQuickView.propTypes = {
  active: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  url: PropTypes.string.isRequired,
};
