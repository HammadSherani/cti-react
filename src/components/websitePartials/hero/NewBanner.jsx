import { Link } from 'react-router-dom';

const NewBanner = ({ title, desc, banner }) => {
  return (
    <div className="w-[100%] h-[100%] relative">
      <img className="w-[100%] h-[100%] object-cover" src={banner} alt="banner" />
      <div className="absolute w-full h-full top-0 z-10 flex flex-col text-white bg-transparent pt-6 md:pt-20 lg:pt-32 pl-4 md:pl-10 lg:pl-16 font-deca">
        <h4 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white w-[80%] sm:w-[70%] md:w-[60%] lg:w-[50%] text-ellipsis line-clamp-2">{title}</h4>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl lg:w-[40%] mt-3 lg:mt-5 text-ellipsis line-clamp-2">{desc}</p>
        <div className="mt-5">
          <Link
            to="/quick-commerce"
            className="text-xs sm:text-base md:text-lg px-2 sm:px-3 md:px-3.5 lg:px-4 py-0.5 sm:py-1 md:py-1.5 lg:py-2 rounded-md hover:bg-cyan-500 bg-cyan-600 mt-2"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewBanner;
