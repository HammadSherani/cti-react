import { Rating } from 'primereact/rating';
import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import ProductQuickView from '../productquickview';
import { useState } from 'react';
import Thumbnail from '../../../assets/images/vectors/download.png';

function ProductCard({ data, className, handleWishlist, allData, name }) {
  const [quickView, setQuickView] = useState(false);

  return (
    <>
      <div
        className={`max-w-[245px] h-[260px] sm:h-[300px] md:h-[340px] lg:h-[370px] p-2 sm:p-3 border border-white hover:shadow-lg hover:shadow-yellow-600/10 transition-shadow shadow rounded-lg bg-white ${className}`}
      >
        <div className="relative w-[100%] h-[140px] sm:h-[150px] md:h-[180px] lg:h-[210px]  mb-3 group">
          <Link to={`/product/${data?.slug}`} className="z-[10000]">
            <img
              className="w-[100%] h-[100%] object-cover rounded-lg bg-transparent"
              src={data?.card}
              alt={`${data.name} Image`}
              onError={(e) => {
                e.target.src = Thumbnail;
                e.target.className = e.target.className.replace('object-cover', 'object-contain');
              }}
            />
          </Link>

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden group-hover:flex justify-center items-center gap-2 transition-all duration-200 ease-in-out">
            <button
              onClick={() => handleWishlist({ contentType: 1, slug: data?.slug, data: allData, wishlist: !data.wishlist, name })}
              className="bg-white hover:bg-main hover:text-white shadow-lg rounded-md px-2 py-1.5 transition-all duration-200 ease-out"
            >
              {data?.wishlist ? <Icon className="w-4 h-4 text-red-400" icon="ph:heart-fill" /> : <Icon className="w-4 h-4" icon="ph:heart-bold" />}
            </button>
          </div>
        </div>
        <div className="w-[100%] flex flex-col">
          <Link to={`/category/${data?.categorySlug}`} className="text-[10px] sm:text-xs text-black-400 mb-1">
            {data?.category || 'Electronics'}
          </Link>
          <Link to={`/product/${data?.slug}`} className="text-xs sm:text-sm mb-1 sm:mb-2 font-medium line-clamp-1 text-ellipsis">
            {data?.name || 'Ronin R-09 Ultra Smart Watch'}
          </Link>

          <div className="flex items-center gap-2 sm:mt-1">
            <Rating
              value={data?.rating}
              readOnly
              cancel={false}
              className="flex gap-[3px] "
              size={6}
              pt={{
                onIcon: {
                  className: '!w-3.5 sm:!w-4 md:!w-5 !h-3.5 sm:!h-4 md:!h-5 !text-[#FAA525] ',
                },
                offIcon: {
                  className: '!w-3.5 sm:!w-4 md:!w-5 !h-3.5 sm:!h-4 md:!h-5 !text-[#FAA525]',
                },
              }}
            />
            <span className="text-[10px] sm:text-xs text-black-400 ">{data?.rating?.toFixed(1)} </span>
          </div>
          <div className="w-[100%] flex justify-between items-center mt-1 sm:mt-3">
            <p className="flex flex-col-reverse sm:flex-row sm:items-center sm:gap-1 text-xs sm:text-sm">
              <span className="font-medium">{data?.price || '00.00'}</span>
            </p>
            <button
              type="button"
              onClick={() => setQuickView(true)}
              className="bg-primary-500 hover:bg-primary-600 text-white rounded-md text-[10px] sm:text-xs md:text-[13px] flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1"
            >
              <Icon className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-white" icon="octicon:eye-16" />
              <span>View</span>
            </button>
          </div>
        </div>
      </div>
      <ProductQuickView active={quickView} handleClose={() => setQuickView(false)} url={data?.slug} />
    </>
  );
}

export default ProductCard;

ProductCard.propTypes = {
  data: PropTypes.object.isRequired,
  className: PropTypes.string,
  handleWishlist: PropTypes.func.isRequired,
  allData: PropTypes.array.isRequired,
  name: PropTypes.string,
};
