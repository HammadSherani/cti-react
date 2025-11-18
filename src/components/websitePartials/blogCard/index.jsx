/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import Thumbnail from '../../../assets/images/placeholders/product.png';
import { Icon } from '@iconify/react/dist/iconify.js';

function BlogCard({ data, className }) {
  return (
    <>
      <div
        className={`relative border border-white hover:border-main shadow rounded-lg bg-white transition-all duration-200 ease-in h-[250px] sm:h-[300px] md:h-[390px] ${className}`}
      >
        <span className="absolute top-2 right-2 rounded-md font-medium text-xs text-primary-500 bg-primary-100 px-2 sm:px-3 py-[2px] sm:py-1 capitalize z-10">
          {data?.name || 'category'}
        </span>
        <div className="relative w-[100%] h-[120px] sm:h-[160px] md:h-[180px] lg:h-[210px] group">
          <Link to={`/blog/${data?.slug}`} className="z-[10000]">
            <img className="w-[100%] h-[100%] object-cover rounded-xl bg-transparent" src={data?.banner} alt={`${data.name} Image`} onError={(e) => (e.target.src = Thumbnail)} />
          </Link>
        </div>
        <div className="w-[100%] flex flex-col  sm:p-4 p-2 gap-1 sm:gap-2">
          <h6 className="font-semibold text-sm sm:text-base md:text-lg lg:text-xl text-ellipsis line-clamp-1 sm:line-clamp-2">{data?.title}</h6>
          <p className="text-xs sm:text-sm text-gray-400 text-ellipsis line-clamp-2 sm:line-clamp-3" dangerouslySetInnerHTML={{ __html: data?.description }}></p>
          <div className="flex items-end justify-end pb-2">
            <Link to={`/blog/${data?.slug}`} className=" w-max flex text-xs sm:text-sm lg:text-base items-center gap-2 hover:text-main transition-all">
              Read More <Icon className="w-4 sm:w-5 h-4 sm:h-5" icon="formkit:arrowright" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default BlogCard;
