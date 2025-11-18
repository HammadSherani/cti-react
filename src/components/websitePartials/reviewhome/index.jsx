import { Rating } from 'primereact/rating';
import { Icon } from '@iconify/react';

const ReviewHome = ({ index }) => {
  return (
    <div
      data-aos={index ? 'fade-left' : ''}
      data-aos-delay={index ? index + '00' : ''}
      className="flex flex-col px-4 sm:px-4 md:px-8 py-3 sm:py-5 md:py-6 bg-white rounded-md hover:shadow-md"
    >
      <div>
        <span className="inline-flex items-center justify-center p-1 sm:p-1.5 rounded-full bg-black-800 text-white">
          <Icon className="w-5 sm:w-8 h-5 sm:h-8" icon="clarity:block-quote-line" />
        </span>
      </div>
      <h6 className="text-base sm:text-lg font-semibold mt-1 sm:mt-3">Beautiful products</h6>
      <p className="text-xs sm:text-sm md:text-base text-black-600 text-ellipsis line-clamp-3">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti ut sunt iste ipsa ea totam, voluptas a. Illum, alias similique voluptatum, incidunt saepe eligendi quos
        esse quae ducimus numquam voluptas.
      </p>
      <div className="w-full flex items-center justify-between">
        <h6 className="text-sm sm:text-base font-semibold mt-2 sm:mt-3">-Mary Green-</h6>
        <Rating
          value={4}
          readOnly
          cancel={false}
          pt={{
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
  );
};

export default ReviewHome;
