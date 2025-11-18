import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import Proptypes from 'prop-types';

import PlaceholderLogo from '../../../assets/images/vectors/download.png';
import { pillsColor } from '../../../constant/data';

const RestaurantCard = ({ data, isListingCard }) => {
  const handleError = (e) => {
    e.target.src = PlaceholderLogo;
    var classNames = e.target.className;
    classNames = classNames.replace('object-cover', 'object-contain'); // Reassign the modified class names
    e.target.className = classNames + ' p-4';
  };

  return (
    <div className={`relative overflow-hidden shadow ${isListingCard ? 'h-[260px] xs:h-[280px] sm:h-[380px] md:h-[220px]' : 'h-[270px] sm:h-[350px] md:h-[220px]'}`}>
      <div className="w-full h-full bg-white rounded-lg flex flex-col md:flex-row">
        <div className={` w-full md:w-[45%] h-full`}>
          <Link className="w-full h-[120px] sm:h-[170px] md:h-full" to={`/restaurant/${data?.slug}`}>
            <img
              src={`${data?.logo}`}
              // src={restaurantPic}
              alt="Restaurant"
              className={`w-full h-full rounded-t-lg sm:rounded-l-md sm:rounded-tr-none md:!object-contain `}
              // ${isListingCard ? "md:h-[230px]" : "md:h-[170px]"}  ${rounded ? "h-[80px] md:h-[170px] rounded-md md:rounded-full object-contain": ""}`}
              onError={handleError}
            />
          </Link>
        </div>
        <div className={` w-full md:w-[55%] h-full flex flex-col justify-center p-2 lg:pl-4 gap-1 `}>
          <Link to={`/restaurant/${data?.slug}`}>
            <h6 className="text-sm xs:text-base lg:text-lg font-semibold text-ellipsis line-clamp-1 flex items-center gap-2">
              <span className="text-ellipsis line-clamp-1">{data?.restaurantName}</span>
            </h6>
          </Link>

          <p
            className={`w-[80%] text-[9px] xs:text-[10px] sm:text-xs md:text-sm text-black-500 font-normal text-ellipsis line-clamp-1 sm:line-clamp-2 ${
              isListingCard ? 'my-1' : ''
            } `}
          >
            {data?.address}
          </p>
          {/* <div className="flex items-center gap-1 sm:gap-2 sm:mt-2 text-black-500 font-normal">
            <button className="rounded-md text-[10px] sm:text-xs flex items-center gap-1 px-2 py-1 bg-black-300 ">
              <Icon className="w-3 sm:w-4 h-3 sm:h-4" icon="ic:outline-star" />
              {data?.rating}
            </button>
            <button className="rounded-md text-[10px] sm:text-xs flex items-center gap-1 px-2 py-1 bg-black-300">
              <Icon className="w-3 sm:w-4 h-3 sm:h-4" icon="ic:twotone-delivery-dining" />
              15 mins
            </button>
          </div> */}
          <div className="w-[100%] flex items-center gap-1 sm:gap-2 sm:mt-2 font-normal flex-wrap">
            {data?.feature &&
              data?.feature?.slice(0, 4)?.map((item, index) => (
                <button key={index} className={`flex-0 rounded-md text-[10px] sm:text-xs flex items-center gap-1 px-2 py-1 ${pillsColor[index % 4]}`}>
                  <Icon className="w-4 h-4" icon={item?.icon} />
                  <span className="w-[80%] sm:w-[90%] truncate">{item?.name}</span>
                </button>
              ))}
            {/* <button className="flex-0 rounded-md text-[10px] sm:text-xs flex items-center gap-1 px-2 py-1 bg-green-100 text-green-500">
              <Icon className="w-4 h-4" icon="material-symbols-light:health-and-safety-outline-rounded" />
              <span className="w-[80%] sm:w-[90%] truncate">Best Safety</span>
            </button>
            <button className="flex-0 rounded-md text-[10px] sm:text-xs flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-500">
              <Icon className="w-3 sm:w-4 h-3 sm:h-4" icon="streamline:coffee-takeaway-cup" />
              <span className="w-[80%] sm:w-[90%] truncate"> Takeaway</span>
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;

RestaurantCard.propTypes = {
  data: Proptypes.object.isRequired,
  rounded: Proptypes.bool,
  isListingCard: Proptypes.bool,
};
