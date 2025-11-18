/* eslint-disable react/prop-types */

const Posters = ({ poster1, poster2 }) => {
  return (
    <div className="w-full h-[380px] sm:h-[500px]  lg:h-[400px] flex flex-col lg:flex-row gap-5 text-black-900">
      <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative group overflow-hidden ">
        <img className="w-full h-full object-cover group-hover:scale-110 transition-all duration-200 ease-in-out" src={poster1} alt="poster" />
        <div className="absolute top-0 w-full h-full font-inter pt-6 sm:pt-10 lg:pt-14 pl-4 sm:pl-8 lg:pl-9">
          <h1 className="w-[60%] md:w-[90%] lg:w-[75%] xl:w-[60%] text-ellipsis line-clamp-1 xl:line-clamp-2 text-lg sm:text-2xl md:text-2xl lg:text-4xl leading-5 font-medium">
            Enjoy the ultimate <br />
            freedom with Zero
          </h1>
          <p className="w-[50%] text-ellipsis line-clamp-1 sm:line-clamp-2 lg:line-clamp-3 text-xs sm:text-base md:text-base mt-1 sm:mt-2 font-medium">
            The sound quality is amazing and noise cancellation is top-notch.
          </p>
          <button className="mt-1 lg:mt-5 border-b-2 sm:border-b-[3px] border-black-800 pb-[1px] sm:pb-1 font-medium` uppercase">shop now</button>
        </div>
      </div>
      <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative group overflow-hidden ">
        <img className="w-full h-full object-cover group-hover:scale-110 transition-all duration-200 ease-in-out" src={poster2} alt="poster" />
        <div className="absolute top-0 w-full h-full font-inter pt-6 sm:pt-10 lg:pt-14 pl-4 sm:pl-8 lg:pl-9">
          <h1 className="w-[60%] md:w-[90%] lg:w-[75%] xl:w-[60%] text-ellipsis line-clamp-1 xl:line-clamp-2 text-lg sm:text-2xl md:text-2xl lg:text-4xl leading-5 font-medium">
            Gul Ahmed&apos;s latest <br />
            Unstitched fabric
          </h1>
          <p className="w-[50%] text-ellipsis line-clamp-1 sm:line-clamp-2 lg:line-clamp-3 text-xs sm:text-base md:text-base mt-1 sm:mt-2 font-medium">
            A Name Of Ecstasy & Refinement
          </p>
          <button className="mt-1 lg:mt-5 border-b-2 sm:border-b-[3px] border-black-800 pb-[1px] sm:pb-1 font-medium` uppercase">shop now</button>
        </div>
      </div>
    </div>
  );
};

export default Posters;
