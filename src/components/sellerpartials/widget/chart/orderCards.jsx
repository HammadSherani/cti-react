import React from 'react';
import Icon from '@/components/ui/Icon';
import shade1 from '@/assets/images/all-img/shade-1.png';
import shade2 from '@/assets/images/all-img/shade-2.png';
import shade3 from '@/assets/images/all-img/shade-3.png';
import shade4 from '@/assets/images/all-img/shade-4.png';

const statistics = [
  {
    title: 'Sales',
    count: '354',
    bg: 'bg-warning-500',
    text: 'text-primary-500',
    percent: '25.67% ',
    icon: 'heroicons:arrow-trending-up',
    img: shade1,
    percentClass: 'text-primary-500',
  },
  {
    title: 'Revenue ',
    count: '$86,954',

    bg: 'bg-info-500',
    text: 'text-primary-500',
    percent: '8.67%',
    icon: 'heroicons:arrow-trending-up',
    img: shade2,
    percentClass: 'text-primary-500',
  },
];
const OrderCards = ({ data }) => {
  const orderData = [
    {
      title: 'Total Orders',
      count: data?.totalOrder,
      bg: 'bg-success-400',
      text: 'text-success-500',
      percent: '25.67% ',
      icon: 'heroicons-outline:menu-alt-1',
    },
    {
      title: 'Pending Orders',
      count: data?.pendingOrder,
      bg: 'bg-info-500',
      text: 'text-info-500',
      percent: '25.67% ',
      icon: 'hugeicons:store-verified-01',
    },
    {
      title: 'Pending Orders',
      count: data?.confirmedOrder,
      bg: 'bg-primary-500',
      text: 'text-primary-500',
      percent: '1.67%  ',
      icon: 'mdi:package-variant-closed-remove',
    },
    {
      title: 'Rejected Orders',
      count: data?.rejectedOrder,
      bg: 'bg-success-400',
      text: 'text-success-500',
      percent: '25.67% ',
      icon: 'heroicons-outline:menu-alt-1',
    },
    {
      title: 'Dispatched Orders',
      count: data?.dispatchedOrder,
      bg: 'bg-info-500',
      text: 'text-info-500',
      percent: '25.67% ',
      icon: 'hugeicons:store-verified-01',
    },
    {
      title: 'Delivered Orders',
      count: data?.deliveredOrder,
      bg: 'bg-primary-500',
      text: 'text-primary-500',
      percent: '1.67%  ',
      icon: 'mdi:package-variant-closed-remove',
    },
  ];
  return (
    <>
      {orderData.map((item, i) => (
        <div key={i} className={`${item.bg} rounded-md p-4 bg-opacity-[0.15] dark:bg-opacity-50 text-center`}>
          <div className={`${item.text} mx-auto h-10 w-10 flex flex-col items-center justify-center rounded-full bg-white text-2xl mb-4 `}>
            <Icon icon={item.icon} />
          </div>
          <span className="block text-sm text-slate-600 font-medium dark:text-white mb-1">{item.title}</span>
          <span className="block mb- text-2xl text-slate-900 dark:text-white font-medium">{item.count}</span>
        </div>
      ))}
      {/* {statistics.map((item, i) => (
        <div key={i} className={`${item.bg} rounded-md p-4 bg-opacity-[0.15] dark:bg-opacity-25 relative z-[1]`}>
          <div className="overlay absolute left-0 top-0 w-full h-full z-[-1]">
            <img src={item.img} alt="" draggable="false" className="w-full h-full object-contain" />
          </div>
          <span className="block mb-6 text-sm text-slate-900 dark:text-white font-medium">{item.title}</span>
          <span className="block mb- text-2xl text-slate-900 dark:text-white font-medium mb-6">{item.count}</span>
          <div className="flex space-x-2 rtl:space-x-reverse">
            <div className={` flex-none text-xl  ${item.text} `}>
              <Icon icon={item.icon} />
            </div>
           
          </div>
        </div>
      ))} */}
    </>
  );
};

export default OrderCards;
