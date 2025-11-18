import { useState } from 'react';
import backgroundImage from '../../../assets/images/all-img/restaurant-bg.jpg';
import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { Icon } from '@iconify/react';
import { Rating } from 'primereact/rating';
// import MenuCard from './MenuCard';
import ItemCard from '../../../components/websitePartials/itemCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import ReviewModal from '../../../components/websitePartials/reviewModal';

const NewRestaurant = () => {
  const [active, setActive] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="container my-8">
      <Breadcrumbs />
      <div
        style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        className="w-full h-[250px] lg:h-[500px] rounded-lg flex flex-col justify-end md:flex-row md:items-end md:justify-between p-3 sm:p-8 text-white shadow"
      >
        <div className="flex flex-col items-start">
          <p className="text-sm sm:text-base md:text-lg font-semibold mb-1">C84J+W5W, Hyderabad, Sindh, Pakistan</p>
          <h6 className="text-lg sm:text-xl md:text-2xl lg:text-4xl text-white font-bold">Hyderabad Tonight restaurant</h6>{' '}
        </div>
        <div>
          <button type="button" className="btn btn-primary z-10" onClick={() => setActive(true)}>
            Write Review
          </button>
        </div>
      </div>

      <div className="w-full xl:h-[500px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6">
        <div className="w-full h-[300px] sm:h-full lg:h-full col-span-1 rounded-lg shadow bg-white p-2 sm:p-4">
          <iframe
            className="rounded-lg"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9347.598141271272!2d68.32177227782401!3d25.40508388247329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c7b24fc4f0ad1%3A0xa789f7a68ff7174a!2sHyderabad%20Tonight%20restaurant!5e0!3m2!1sen!2s!4v1715773759287!5m2!1sen!2s"
            width="100%"
            height="100%"
            loading="lazy"
          ></iframe>
        </div>
        <div className="w-full lg:h-full col-span-1 rounded-lg shadow bg-white px-4 py-6">
          <h6 className="text-lg sm:text-xl lg:text-2xl">Address</h6>
          <div className="flex flex-col gap-4 pt-3 sm:mt-5">
            <p className="flex items-center gap-2">
              <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                <Icon icon="mdi:location" />
              </span>
              <span>C84J+W5W, Hyderabad, Sindh, Pakistan</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                <Icon icon="ph:phone-light" />
              </span>
              <a href="tel:923244562896">+92 324 4562 896</a>
            </p>
            <p className="flex items-center gap-2">
              <span className="p-2 text-white bg-blue-600 rounded-full shadow">
                <Icon className="w-4 h-4" icon="formkit:email" />
              </span>
              <a href="mailto:info@agaz.com">info@agaz.com</a>
            </p>
          </div>
          <div className="flex items-center flex-wrap gap-2 mt-5 sm:mt-8">
            <button className="rounded-md text-xs sm:text-sm flex items-center gap-1 px-2 py-1.5 bg-black-300">
              <Icon className="w-4 sm:w-5 h-4 sm:h-5" icon="ic:twotone-delivery-dining" />
              <span className="w-[80%] sm:w-[90%] truncate font-semibold">Point Delivery</span>
            </button>
            <button className="rounded-md text-xs sm:text-sm flex items-center gap-1 px-2 py-1.5 bg-green-100 text-green-500">
              <Icon className="w-4 sm:w-5 h-4 sm:h-5" icon="material-symbols-light:health-and-safety-outline-rounded" />
              <span className="w-[80%] sm:w-[90%] truncate font-semibold">Best Safety</span>
            </button>
            <button className="rounded-md text-xs sm:text-sm flex items-center gap-1 px-2 py-1.5 bg-orange-100 text-orange-500">
              <Icon className="w-4 sm:w-5 h-4 sm:h-5" icon="streamline:coffee-takeaway-cup" />
              <span className="w-[80%] sm:w-[90%] truncate font-semibold"> Takeaway</span>
            </button>
            <button className="rounded-md text-xs sm:text-sm flex items-center gap-1 px-2 py-1.5 bg-purple-200 text-purple-500">
              <Icon className="w-4 sm:w-5 h-4 sm:h-5" icon="wpf:dining-room" />
              <span className="w-[80%] sm:w-[90%] truncate font-semibold"> Dine in</span>
            </button>
          </div>
          <h6 className="text-lg sm:text-xl lg:text-2xl mt-4">About</h6>
          <p className="text-xs sm:text-sm md:text-base text-ellipsis line-clamp-4 mt-1">
            Hyderabad Tonight is a culinary haven where traditional flavors meet contemporary dining. Located in the heart of the city, our restaurant offers a vibrant atmosphere
            and a diverse menu inspired by the rich culinary heritage of Hyderabad. From mouthwatering biryanis to flavorful kebabs and decadent desserts, each dish is meticulously
            crafted to tantalize your taste buds. Join us tonight for an unforgettable dining experience that celebrates the essence of Hyderabad&apos gastronomic delights.
          </p>
        </div>
        <div className="w-full lg:h-full col-span-1 rounded-lg shadow bg-white px-4 py-6">
          <h6 className="text-lg sm:text-xl lg:text-2xl">Hours</h6>
          <div className="flex flex-col gap-2 sm:gap-4 mt-3 sm:mt-6 pb-4 sm:pb-6 border-b-2">
            <p className="flex items-center justify-between font-medium text-xs sm:text-sm md:text-base">
              <span>Monday</span>
              <span>10:00 a.m. - 8:00 p.m.</span>
            </p>
            <p className="flex items-center justify-between font-medium text-xs sm:text-sm md:text-base">
              <span>Tuesday</span>
              <span>10:00 a.m. - 8:00 p.m.</span>
            </p>
            <p className="flex items-center justify-between font-medium text-xs sm:text-sm md:text-base">
              <span>Wednesday</span>
              <span>10:00 a.m. - 8:00 p.m.</span>
            </p>
            <p className="flex items-center justify-between font-medium text-xs sm:text-sm md:text-base">
              <span>Thursday</span>
              <span>10:00 a.m. - 8:00 p.m.</span>
            </p>
            <p className="flex items-center justify-between font-medium text-xs sm:text-sm md:text-base">
              <span>Friday</span>
              <span>10:00 a.m. - 8:00 p.m.</span>
            </p>
            <p className="flex items-center justify-between font-medium text-xs sm:text-sm md:text-base text-red-500">
              <span>Saturday</span>
              <span>10:00 a.m. - 8:00 p.m.</span>
            </p>
            <p className="flex items-center justify-between font-medium text-xs sm:text-sm md:text-base text-red-500">
              <span>Sunday</span>
              <span>10:00 a.m. - 8:00 p.m.</span>
            </p>
          </div>
          <h6 className="text-lg sm:text-xl lg:text-2xl mt-4">Store Facilities</h6>
          <div className="flex items-center gap-8 mt-4">
            <span>
              <Icon icon="uiw:wifi" />
            </span>
            <span>
              <Icon icon="streamline:parking-sign" />
            </span>
            <span>
              <Icon icon="cil:disabled" />
            </span>
          </div>
        </div>
      </div>

      <div className="w-full mt-2 sm:mt-5 bg-white px-4 lg:px-8 py-6 lg:py-10 rounded-md">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">Overview </h2>
        <p className="text-xs sm:text-sm md:text-base mt-2 sm:mt-4 text-ellipsis line-clamp-[12]">
          Indulge in a culinary journey of flavors and ambiance at our restaurant. From tantalizing dishes crafted with care to a welcoming atmosphere, every visit promises a
          memorable dining experience. Join us and savor the essence of exceptional cuisine.Indulge in a culinary journey of flavors and ambiance at our restaurant. From
          tantalizing dishes crafted with care to a welcoming atmosphere, every visit promises a memorable dining experience. Join us and savor the essence of exceptional
          cuisine.Indulge in a culinary journey of flavors and ambiance at our restaurant. From tantalizing dishes crafted with care to a welcoming atmosphere, every visit promises
          a memorable dining experience. Join us and savor the essence of exceptional cuisine.Indulge in a culinary journey of flavors and ambiance at our restaurant. From
          tantalizing dishes crafted with care to a welcoming atmosphere, every visit promises a memorable dining experience. Join us and savor the essence of exceptional
          cuisine.Indulge in a culinary journey of flavors and ambiance at our restaurant. From tantalizing dishes crafted with care to a welcoming atmosphere, every visit promises
          a memorable dining experience. Join us and savor the essence of exceptional cuisine.Indulge in a culinary journey of flavors and ambiance at our restaurant. From
          tantalizing dishes crafted with care to a welcoming atmosphere, every visit promises a memorable dining experience. Join us and savor the essence of exceptional cuisine.
        </p>
      </div>

      <div className="w-full mt-2 sm:mt-5 overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-1">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold col-span-2 sm:col-span-3 lg:col-span-4 xl:col-span-5">Items </h2>

        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="col-span-1">
            <ItemCard className="" data={index} />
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
            {Array.from({ length: 8 }).map((_, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col px-4 sm:px-4 md:px-8 py-3 sm:py-5 md:py-6 bg-white rounded-md shadow-md">
                  <div>
                    <span className="inline-flex items-center justify-center p-1 sm:p-1.5 rounded-full bg-black-800 text-white">
                      <Icon className="w-5 sm:w-8 h-5 sm:h-8" icon="clarity:block-quote-line" />
                    </span>
                  </div>
                  <h6 className="text-base sm:text-lg font-semibold mt-1 sm:mt-3">Beautiful products</h6>
                  <p className="text-xs sm:text-sm md:text-base text-black-600 text-ellipsis line-clamp-3">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti ut sunt iste ipsa ea totam, voluptas a. Illum, alias similique voluptatum, incidunt saepe
                    eligendi quos esse quae ducimus numquam voluptas.
                  </p>
                  <div className="w-full flex items-center justify-between">
                    <h6 className="text-sm sm:text-base font-semibold mt-2 sm:mt-3">-Mary Green-</h6>
                    <Rating
                      value={4}
                      readOnly
                      cancel={false}
                      pt={{
                        onIcon: {
                          className: '!w-3.5 sm:!w-4 md:!w-5 !h-3.5 sm:!h-4 md:!h-5 !text-yellow-400',
                        },
                        offIcon: {
                          className: '!w-3.5 sm:!w-4 md:!w-5 !h-3.5 sm:!h-4 md:!h-5 ',
                        },
                      }}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <ReviewModal active={active} handleClose={() => setActive(false)} submitData={handleSubmit} />
    </section>
  );
};

export default NewRestaurant;
