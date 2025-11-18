import { Rating } from 'primereact/rating';
import { Link } from 'react-router-dom';
import Badge from '../../../assets/images/badges/verified.png';
import PlaceholderLogo from '../../../assets/images/vectors/download.png';
import { Icon } from '@iconify/react';
import PropTypes from 'prop-types';

const ShopCard = ({ data, isListingCard = false }) => {
  const handleImageError = (e) => {
    e.target.src = PlaceholderLogo;
    e.target.className = e.target.className + ' p-4';
  };

  return (
    <div
      className={`relative rounded-lg bg-white shadow hover:shadow-lg hover:shadow-yellow-600/10 transition-shadow flex ${isListingCard ? 'col-span-1 overflow-hidden h-[220px] sm:h-[250px] lg:h-[260px]' : 'h-[160px] sm:h-[170px] lg:h-[220px]'}`}
    >
      {data?.verified === 1 && (
        <div className="absolute top-4 right-4 z-10">
          <img src={Badge} alt="badge" className="w-20 " />
        </div>
      )}

      <div className="w-[42%]">
        <img src={`${data?.logo}`} alt="Shop" className={`w-[100%] h-[100%] rounded-l-md object-contain`} onError={handleImageError} />
      </div>
      <div className={`w-[58%] flex flex-col justify-center px-2 pt-1 sm:p-4 gap-1 rounded-r-lg`}>
        <h6 className="text-sm sm:text-base lg:text-lg font-medium overflow-ellipsis line-clamp-1 flex items-center gap-2 truncate">
          <span> {data?.shopName}</span>
        </h6>

        <p className={`text-[9px] sm:text-[10px] sm:text-xs md:text-sm text-gray-500 text-ellipsis line-clamp-2 ${isListingCard ? 'lg:!text-sm my-2' : ''}`}>
          {data?.description
            ? data?.description
            : `Q-commerce platforms typically offer a curated selection of essential items, focusing on high-demand products that customers need on a regular basis. This streamlined
          product offering helps to expedite the fulfillment process and ensure efficient delivery.`}
        </p>
        <div className="flex gap-2">
          <Rating
            value={data?.rating}
            // value={4}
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
          {/* <span className="text-gray-400 text-[10px] sm:text-xs">(5 reviews)</span> */}
        </div>
        <div className="flex justify-between">
          <Link
            to={`/seller/${data?.slug || '123'}`}
            className="flex items-center hover:text-main gap-2 hover:gap-4 transition-all duration-300 ease-in-out self-start text-[10px] sm:text-xs lg:text-sm font-medium mt-2"
          >
            View Shop <Icon className="w-4 h-4 " icon={'teenyicons:arrow-right-outline'} />{' '}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ShopCard;

ShopCard.propTypes = {
  data: PropTypes.object.isRequired,
  isListingCard: PropTypes.bool,
};
