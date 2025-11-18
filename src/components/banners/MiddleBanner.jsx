import React from 'react';
import { Link } from 'react-router-dom';

const MiddleBanner = ({ banner, className, textWrapperClass, tag, title, desc }) => {
  return (
    <div className={`w-[100%] relative ${className}`}>
      <Link to="/quick-commerce">
        <img className="w-[100%] h-[150px] sm:h-[200px] md:h-[250px] lg:h-[280px] rounded-md md:object-contain " src={banner} alt="banner" />
      </Link>
      <div className={`absolute top-1/2 transform -translate-y-1/2 flex flex-col md:gap-1 ${textWrapperClass}`}>
        <span className="text-[10px] sm:text-xs md:text-sm text-gray-800">{tag}</span>
        <h3 className="w-[80%] sm:w-full text-ellipsis line-clamp-1 text-lg sm:text-xl md:text-2xl font-semibold text-white ">{title}</h3>
        <p className="w-[85%] sm:w-full text-ellipsis line-clamp-1 text-sm sm:text-base md:text-lg text-gray-800 font-medium">{desc}</p>
      </div>
    </div>
  );
};

export default MiddleBanner;
