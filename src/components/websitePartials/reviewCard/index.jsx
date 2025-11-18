import moment from 'moment';
import Avatar1 from '../../../assets/images/avatar/NoProfile.png';
import { Rating } from 'primereact/rating';
import PropTypes from 'prop-types';
import { Icon } from '@iconify/react';

const ReviewCard = ({ data, className }) => {
  return (
    <div className={`flex flex-col px-4 sm:px-4 md:px-8 py-3 sm:py-5 md:py-6 bg-white rounded-md shadow-md ${className}`}>
      <div>
        <span className="inline-flex items-center justify-center p-1 sm:p-1.5 rounded-full bg-black-800 text-white">
          <Icon className="w-5 sm:w-8 h-5 sm:h-8" icon="clarity:block-quote-line" />
        </span>
      </div>
      {/* <h6 className="text-base sm:text-lg font-semibold mt-1 sm:mt-3">Beautiful products</h6> */}
      <p className="text-xs sm:text-sm md:text-base text-black-600 text-ellipsis line-clamp-3 mt-1 ">{data?.review}</p>
      <div className="w-full flex items-end justify-between gap-5">
        <h6 className="text-sm sm:text-base font-semibold mt-2 sm:mt-3 ">-{data?.profile?.name}-</h6>
        <Rating
          value={data?.rating}
          readOnly
          cancel={false}
          pt={{
            root: { className: '!pb-1' },
            onIcon: {
              className: '!w-3.5 sm:!w-4 md:!w-5 !h-3.5 sm:!h-4 md:!h-5 !text-yellow-400',
            },
            offIcon: {
              className: '!w-3.5 sm:!w-4 md:!w-5 !h-3.5 sm:!h-4 md:!h-5 ',
            },
          }}
        />
      </div>
    </div>
    // <div className={`relative col-span-12 lg:col-span-6 flex flex-col gap-4 rounded-md p-4 lg:p-10 ${className}`}>
    //   <div className="flex flex-col justify-between ">
    //     <div className="flex gap-4 items-start">
    //       <img src={data?.profile?.profile ? `${data?.profile?.profile}` : Avatar1} alt={`${data?.profile?.name} Profile`} className="w-8 xs:w-14 h-8 xs:h-14 rounded-full" />
    //       <div className="flex flex-col items-start">
    //         <p className="font-medium md:text-lg text-xs xs:text-sm">{data?.profile?.name}</p>
    //         <p className="text-xs  text-gray-400">Date: {moment(data?.time).format('DD/MM/YY')}</p>
    //       </div>
    //     </div>
    //     <div className="flex flex-col gap-2 mt-2">
    //       <div className="flex">
    //         <Rating value={data?.rating} readOnly cancel={false} pt={{ onIcon: { className: '!text-yellow-400' } }} />
    //         <span className="ml-4 text-gray-400 text-xs ">({Number(data?.rating).toFixed(1)})</span>
    //       </div>
    //     </div>
    //   </div>
    //   <p className="text-gray-400 md:text-sm text-[10px]">{data?.review}</p>
    // </div>
  );
};

export default ReviewCard;

ReviewCard.propTypes = {
  data: PropTypes.object.isRequired,
  className: PropTypes.string,
};
