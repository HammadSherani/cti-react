import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { handleImageError } from '../../../utils/function';

const Category = () => {
  const { categories: data } = useSelector((state) => state.categories);

  return (
    <Swiper
      className="!py-1 !pl-1"
      loop="true"
      breakpoints={{
        280: { slidesPerView: 1.8, spaceBetween: 8 },
        425: { slidesPerView: 2, spaceBetween: 10 },
        500: { slidesPerView: 2.5, spaceBetween: 10 },
        640: { slidesPerView: 3, spaceBetween: 14 },
        768: { slidesPerView: 3.2, spaceBetween: 14 },
        1024: { slidesPerView: 3.5, spaceBetween: 16 },
        1280: { slidesPerView: 5, spaceBetween: 16 },
      }}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      modules={[Autoplay]}
    >
      {data?.map((item) => (
        <SwiperSlide key={item?.id}>
          <Link to={`/category/${item?.slug}`}>
            <div className="flex justify-center items-center gap-2  group cursor-pointer shadow rounded-md bg-white border border-white hover:border-main transition-all duration-200 ease-in px-3 sm:px-4 py-2 sm:py-2">
              <img
                className="w-4 sm:w-6 md:w-8 h-4 sm:h-6 md:h-8 transition-all duration-300 ease-in-out"
                // src={`${subcategoryIcon}/${item.icon}`}
                src={item?.icon}
                onError={handleImageError}
              />
              <span className="truncate text-xs sm:text-sm md:text-base font-medium">{item?.name}</span>
            </div>
          </Link>
        </SwiperSlide>
      ))}
      {/* <div className="absolute top-1/2 transform -translate-y-1/2 w-full z-50 px-1 flex justify-between items-center">
        <div
          ref={navigationPrevRef}
          className="w-[30px] z-50 sm:w-[30px] h-[30px] sm:h-[60px] bg-primary-600 text-white cursor-pointer flex justify-center items-center rounded"
        >
          <Icon className="w-[20px] h-[20px]" icon="mingcute:left-fill" />
        </div>
        <div
          ref={navigationNextRef}
          className="w-[30px] sm:w-[30px] h-[30px] sm:h-[60px] bg-primary-600 text-white cursor-pointer flex justify-center items-center rounded"
        >
          <Icon className="w-[20px] h-[20px]" icon="mingcute:right-fill" />
        </div>
      </div> */}
    </Swiper>
  );
};

export default Category;
