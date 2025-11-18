/* eslint-disable react/prop-types */
import { twMerge } from 'tailwind-merge';

const mdallNewBanner = ({ className, banner, title, titleClass }) => {
  return (
    <div className={twMerge('w-[100%] h-[100%] relative rounded-md overflow-hidden group', className)}>
      <img className="w-[100%] h-[100%] object-cover rounded-md  group-hover:scale-110 transition-all duration-200 ease-in-out" src={banner} alt="banner" />
      <div className="absolute w-full h-full top-0 z-10 flex flex-col text-black-500 bg-opacity-10 pt-6 lg:pt-12 pl-4 lg:pl-8 font-deca">
        <h4 className={twMerge(`text-lg md:text-xl lg:text-2xl font-semibold text-white w-[55%] sm:w-[65%] leading-5`, titleClass)}>{title}</h4>
        <div className="mt-2">
          <button className="text-xs lg:text-sm  px-1.5 md:px-2 lg:px-3 py-0.5 md:py-[3px] lg:py-1.5 rounded-md hover:bg-secondary-600 bg-white mt-2">Shop Now</button>
        </div>
      </div>
    </div>
  );
};

export default mdallNewBanner;
