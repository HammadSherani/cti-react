/* eslint-disable react/prop-types */
import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';



const Hero = ({ newBanner }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isrightbar, setIsrightbar] = useState(false);

  return (
    <>
      <div className="w-full  ">
        <div className="w-[100%] sm:h-[550px] flex flex-col lg:flex-row gap-4 mt-2">
          <div className="w-[100%] lg:w-[100%] h-[250px] sm:h-[100%]">
            <Swiper
              className="w-[100%] h-[100%]"
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                renderBullet: function (index, className) {
                  return `<span class="${className} !bg-[#6b2760]"> </span>`;
                },
              }}
              modules={[Pagination, Autoplay]}
              loop
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <SwiperSlide className="w-[100%] h-[100%]" key={index}>
                  {/* <NewBanner title={item.title} desc={item.desc} banner={item.image} /> */}
                  <img className="w-[100%] h-[100%] object-cover" src={newBanner} alt="banner" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <div className={` ${isOpen ? ' z-20 bg-white absolute top-0  flex flex-col justify-between text-black h-screen xl:hidden lg:hidden md:w-[30%] ' : 'hidden'}`}>
        <div className=" flex flex-col m-5  ">
          <div className="flex justify-end my-5 ">
            <h1 onClick={() => setIsOpen(false)} className=" bg-main text-white px-4 py-2  rounded-full ">
              X
            </h1>
          </div>
          <div className="  my-5">
            <ul className="">
              <li className="text-lg p-3 hover:border-b-main hover:text-main font-semibold  border-b flex justify-between cursor-pointer ">
                Home <Icon icon="fe:arrow-up" rotate={1} hFlip={true} />
              </li>
              <li className="text-lg p-3 hover:border-b-main hover:text-main font-semibold  border-b flex justify-between cursor-pointer">
                Shop <Icon icon="fe:arrow-up" rotate={1} hFlip={true} />
              </li>
              <li className="text-lg p-3 hover:border-b-main hover:text-main font-semibold border-b flex justify-between cursor-pointer">
                Products <Icon icon="fe:arrow-up" rotate={1} hFlip={true} />
              </li>
            </ul>
          </div>
        </div>
        <div className="flex  gap-2  justify-center border-2 p-3 m-5 rounded-full ">
          <Icon width={20} height={20} icon="line-md:account" />
          <h1 className="font-semibold"> Login or Register </h1>
        </div>
      </div>

      <div
        className={` ${
          isrightbar
            ? '  z-20 bg-white duration-1000 transition-all ease-in-out  absolute right-0 top-0 flex flex-col justify-between text-black h-screen xl:hidden lg:hidden md:w-[30%] '
            : 'hidden'
        }`}
      >
        <div className=" flex flex-col    ">
          <div className="flex p-3  bg-main ">
            <h1 onClick={() => setIsrightbar(false)} className="  text-white ">
              CLOSE X
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
