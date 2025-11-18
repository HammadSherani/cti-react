import { Rating } from 'primereact/rating';
import { Icon } from '@iconify/react';
import { Link, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import Thumbnail from '../../../assets/images/vectors/download.png';
import ProductQuickView from '../productquickview';
import { useState } from 'react';

function ItemCard({ index, item, buy, allData, className, handleWishlist, name }) {
  const navigate = useNavigate();
  const [quickView, setQuickView] = useState(false);

  const handleError = (e) => {
    e.target.src = Thumbnail;
    var classNames = e.target.className;
    classNames = classNames.replace('object-cover', 'object-contain'); // Reassign the modified class names
    e.target.className = classNames;
  };

  const handleClick = (url) => {
    navigate(`/item/${url}`);
  };

  return (
    <>
      <div
        data-aos={index ? 'fade-left' : ''}
        data-aos-delay={index ? index + '00' : ''}
        className={`max-w-[245px] h-[240px] sm:h-[300px] lg:h-[330px] bg-white border border-white hover:shadow-lg hover:shadow-yellow-500/30 transition-shadow shadow rounded-lg ${className}`}
      >
        <div className="relative w-[100%] h-[140px] sm:h-[160px] md:h-[180px] lg:h-[210px]  group bg-cover bg-center bg-no-repeat rounded-t-lg">
          <Link to={`/item/${item?.slug}`} className="z-[10000]">
            <img className="w-[100%] h-[100%] object-cover rounded-t-lg bg-transparent" src={item?.card} alt={`${item?.name} Image`} onError={handleError} />
          </Link>

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden group-hover:flex justify-center items-center gap-2 transition-all duration-200 ease-in-out">
            <button
              onClick={() => handleWishlist({ contentType: 2, slug: item.slug, data: allData, wishlist: !item.wishlist, name })}
              className="bg-white hover:bg-primary-500 hover:text-white shadow-lg rounded-md px-2 py-1.5 transition-all duration-200 ease-out z-[99999]"
            >
              {item?.wishlist ? <Icon className="w-4 h-4 text-red-400" icon="ph:heart-fill" /> : <Icon className="w-4 h-4" icon="ph:heart-bold" />}
            </button>
          </div>
        </div>
        <div className="w-[100%] flex flex-col p-2 sm:p-4 ">
          <p className="text-[10px] sm:text-xs text-black-400 mb-0.5">{item?.type ?? ''}</p>
          <h3 onClick={() => handleClick(item?.slug)} className="text-xs sm:text-sm mb-1 font-medium truncate cursor-pointer">
            {item?.name?.length > 35 ? `${item?.name?.slice(0, 35)}...` : item?.name}
          </h3>

          <div className="flex items-center gap-2">
            <Rating
              value={item?.rating ?? 0}
              readOnly
              cancel={false}
              className="flex gap-[3px]"
              size={6}
              pt={{
                onIcon: {
                  className: '!w-3 lg:!w-4 !h-3 lg:!h-4 !text-yellow-400',
                },
                offIcon: {
                  className: '!w-3 lg:!w-4 !h-3 lg:!h-4',
                },
              }}
            />
            <span className="text-[10px] sm:text-xs text-black-400">
              {/* {randomNum} ({Math.floor(Math.random() * 534)}) */}
              {item?.reviewCount ?? 0}
            </span>
          </div>

          <div className="w-[100%] flex justify-between items-center mt-1">
            <p className="flex flex-col-reverse sm:flex-row sm:items-center sm:gap-1 text-xs sm:text-sm">
              <span className="font-medium">{`${item?.price}`}</span>
            </p>
          </div>
        </div>
      </div>
      <ProductQuickView active={quickView} handleClose={() => setQuickView(false)} url={item?.slug} buy={buy} />
    </>
  );
}

export default ItemCard;

ItemCard.propTypes = {
  item: PropTypes.object.isRequired,
  index: PropTypes.number,
  buy: PropTypes.bool,
  className: PropTypes.string,
  btnBuy: PropTypes.bool,
  handleWishlist: PropTypes.func,
  name: PropTypes.string,
  allData: PropTypes.array,
};
