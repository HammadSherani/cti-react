/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import PlaceholderLogo from '../../../assets/images/vectors/download.png';
import { Icon } from '@iconify/react';

const MallCard = ({ data, isListingCard }) => {
  const handleImageError = (e) => {
    e.target.src = PlaceholderLogo;
    e.target.className = e.target.className.replace('object-cover', 'object-contain') + ' p-3';
  };
  return (
    <div
      className={`relative flex rounded-lg bg-white shadow  ${
        isListingCard ? 'col-span-1 overflow-hidden !h-[220px] sm:!h-[250px] lg:!h-[260px]' : 'h-[160px] sm:h-[170px] lg:h-[220px]'
      }`}
    >
      <div className="w-[40%] h-[100]">
        <img src={`${data?.card}`} alt="Shop" className={`w-[100%] h-[100%] rounded-l-md object-cover`} onError={handleImageError} />
      </div>
      <div className={`w-[60%] h-[100%] flex flex-col justify-center px-2 pt-1 sm:p-4 gap-1 rounded-r-lg`}>
        <h6 className="text-sm sm:text-base lg:text-lg font-medium overflow-ellipsis line-clamp-1 flex items-center gap-2 truncate">
          <span> {data?.name}</span>
          {data?.verified && <Icon className="w-5 h-5 text-main" icon="ic:sharp-verified" />}
        </h6>
        {isListingCard && (
          <p className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
            <Icon icon={'ooui:user-avatar-outline'} /> {data?.followers} Followers
          </p>
        )}

        <p className={`text-[9px] sm:text-[10px] sm:text-xs md:text-sm text-gray-500 text-ellipsis line-clamp-2 ${isListingCard && 'lg:!text-sm my-2'}`}>{data?.about}</p>
        {/* <div className="flex gap-2">
          <Rating
            value={data?.rating}
            // value={Math.round(Math.random() * 5)}
            readOnly
            cancel={false}
            className="flex gap-1"
            size={6}
            pt={{
              onIcon: {
                className: ` !text-yellow-400 ${isListingCard ? '!w-4 !h-4' : '!w-3.5 !h-3.5 '}`,
              },
              offIcon: {
                className: `${isListingCard ? '!w-4 !h-4' : '!w-3.5 !h-3.5'}`,
              },
            }}
          />
          <span className="text-gray-400 text-[10px] sm:text-xs">(5 reviews)</span>
        </div> */}
        <div className="flex justify-between">
          <Link
            to={`/outlet/${data?.slug}`}
            className="flex items-center hover:text-main gap-2 hover:gap-4 transition-all duration-300 ease-in-out self-start text-[10px] sm:text-xs lg:text-sm font-medium mt-2"
          >
            View Mall <Icon className="w-4 h-4 " icon={'teenyicons:arrow-right-outline'} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MallCard;
