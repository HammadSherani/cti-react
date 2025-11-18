import React from 'react';
import Icon from '@/components/ui/Icon';

const statistics = [
  {
    title: 'Total Products',
    count: '85',
    bg: 'bg-info-500',
    text: 'text-info-500',
    percent: '25.67% ',
    icon: 'heroicons-outline:menu-alt-1',
  },
  {
    title: 'Products Sold',
    count: '30',
    bg: 'bg-warning-500',
    text: 'text-warning-500',
    percent: '8.67%',
    icon: 'heroicons-outline:chart-pie',
  },
  {
    title: 'New Orders',
    count: '35',
    bg: 'bg-primary-500',
    text: 'text-primary-500',
    percent: '1.67%  ',
    icon: 'heroicons-outline:clock',
  },
  // {
  //   title: "Spendings",
  //   count: "$3,564",
  //   bg: "bg-success-400",
  //   text: "text-success-500",
  //   percent: "11.67%  ",
  //   icon: "heroicons-outline:calculator",
  // },
];
const GroupChart4 = ({ data }) => {
  const productData = [
    {
      title: 'Total Products',
      count: data?.totalProduct,
      bg: 'bg-success-400',
      text: 'text-success-500',
      percent: '25.67% ',
      icon: 'heroicons-outline:menu-alt-1',
    },
    {
      title: 'Approved Products',
      count: data?.approvedProduct,
      bg: 'bg-info-500',
      text: 'text-info-500',
      percent: '25.67% ',
      icon: 'hugeicons:store-verified-01',
    },
    {
      title: 'Blocked Products',
      count: data?.blockedProduct,
      bg: 'bg-primary-500',
      text: 'text-primary-500',
      percent: '1.67%  ',
      icon: 'mdi:package-variant-closed-remove',
    },
  ];
  return (
    <>
      {productData.map((item, i) => (
        <div key={i} className={`${item.bg} rounded-md p-4 bg-opacity-[0.15] dark:bg-opacity-50 text-center`}>
          <div className={`${item.text} mx-auto h-10 w-10 flex flex-col items-center justify-center rounded-full bg-white text-2xl mb-4 `}>
            <Icon icon={item.icon} />
          </div>
          <span className="block text-sm text-slate-600 font-medium dark:text-white mb-1">{item.title}</span>
          <span className="block mb- text-2xl text-slate-900 dark:text-white font-medium">{item.count}</span>
        </div>
      ))}
    </>
  );
};

export default GroupChart4;
