import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import img2 from '../../../assets/images/all-img/restaurant-3.jpg';

const MenuCard = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="col-span-1 w-full flex gap-1 sm:gap-3 justify-between items-center px-2 sm:px-4 py-2 bg-black-50 border-main rounded-md shadow-md">
      <div className="w-[80%] flex items-center gap-2 sm:gap-3">
        <div className="w-14 sm:w-20 h-14 sm:h-20">
          <img className="w-full h-full object-cover rounded-md" src={img2} alt="" />
        </div>
        <div className="flex flex-col w-[80%]">
          <h5 className="text-sm lg:text-lg font-medium text-ellipsis line-clamp-1">Supreme Delight Pizza</h5>
          <div className="flex items-center gap-1 sm:gap-3 mt-1">
            <div className="w-max flex items-center box-border rounded-md border border-main p-[1px] font-medium sm:p-[2px]">
              <button
                disabled={count === 0}
                onClick={() => setCount((prev) => prev - 1)}
                className="hover:text-white hover:bg-main active:bg-primary-600 py-0 px-1.5 rounded-md transition-all duration-200 ease-linear "
                type="button"
              >
                -
              </button>
              <span className="py-0  px-2 flex w-[30px] sm:w-[30px] items-center justify-center cursor-default text-xs sm:text-sm md:text-base">{count}</span>
              <button
                onClick={() => setCount((prev) => prev + 1)}
                className="hover:text-white hover:bg-main active:bg-primary-600 py-0 px-1.5 rounded-md transition-all duration-200 ease-linear"
                type="button"
              >
                +
              </button>
            </div>
            <button className="py-[7px] px-3 text-[10px] whitespace-nowrap sm:text-xs text-white font-medium bg-main hover:bg-primary-700 transition-all duration-200 ease-in rounded-md">
              Add To Cart
            </button>
          </div>
        </div>
      </div>
      <div className="w-[20%] flex flex-col items-center gap-2">
        <span className="text-xs md:text-base lg:text-lg font-semibold whitespace-nowrap">Rs: {Math.floor(Math.random() * 5534)}</span>
        <button className="flex justify-center items-center hover:text-main rounded-full transition-all duration-200 ease-out">
          <Icon className="w-6 h-6" icon="mdi:heart-outline" />
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
