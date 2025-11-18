/* eslint-disable react/prop-types */
import { colors } from "@/constant/data";
import Chart from "react-apexcharts";
const columnCharthome2 = {
  series: [
    {
      name: "Revenue",
      data: Array.from({ length: 13 }).map((_, index) => Math.round(index * 100)),
    },
  ],
  options: {
    chart: {
      toolbar: {
        show: false,
      },
      offsetX: 0,
      offsetY: 0,
      zoom: {
        enabled: false,
      },
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: "12px",
        barHeight: "100%",
      },
    },
    legend: {
      show: false,
    },

    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },

    fill: {
      opacity: 1,
    },
    tooltip: {
      enabled: false,
    },
    yaxis: {
      show: false,
    },
    xaxis: {
      show: false,
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    colors: colors.warning,
    grid: {
      show: false,
    },
  },
};
const columnCharthome3 = {
  series: [
    {
      name: "Revenue",
      data: Array.from({ length: 13 }).map((_, index) => Math.round(index * 100)),
    },
  ],
  options: {
    chart: {
      toolbar: {
        show: false,
      },
      offsetX: 0,
      offsetY: 0,
      zoom: {
        enabled: false,
      },
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: "12px",
        barHeight: "100%",
      },
    },
    legend: {
      show: false,
    },

    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },

    fill: {
      opacity: 1,
    },
    tooltip: {
      enabled: false,
    },
    yaxis: {
      show: false,
    },
    xaxis: {
      show: false,
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    colors: colors.info,
    grid: {
      show: false,
    },
  },
};
const columnCharthome4 = {
  series: [
    {
      name: "Revenue",
      data: Array.from({ length: 13 }).map((_, index) => Math.round(index * 100)),
    },
  ],
  options: {
    chart: {
      toolbar: {
        show: false,
      },
      offsetX: 0,
      offsetY: 0,
      zoom: {
        enabled: false,
      },
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: "12px",
        barHeight: "100%",
      },
    },
    legend: {
      show: false,
    },

    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },

    fill: {
      opacity: 1,
    },
    tooltip: {
      enabled: false,
    },
    yaxis: {
      show: false,
    },
    xaxis: {
      show: false,
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    colors: colors.success,
    grid: {
      show: false,
    },
  },
};

const GroupChart5 = ({data}) => {
  const statistics = [
    {
      name: columnCharthome3,
      title: "Total Products",
      count: data?.productCount?.total_Product,
      bg: "bg-[#E5F9FF] dark:bg-slate-900	",
      text: "text-info-500",
      icon: "heroicons:shopping-cart",
    },
    {
      name: columnCharthome4,
      title: "Total Followers",
      count: data.followers,
      bg: "bg-[#E5F9FF] dark:bg-slate-900	",
      text: "text-warning-500",
      icon: "heroicons:cube",
    },
    {
      name: columnCharthome2,
      title: "Total Profile Views",
      count: data.profileVisits,
      bg: "bg-[#E5F9FF] dark:bg-slate-900	",
      text: "text-[#5743BE]",
      icon: "heroicons:arrow-trending-up-solid",
    },
  ];
  return (
    <>
      {statistics.map((item, i) => (
        <div className="bg-slate-50 dark:bg-slate-900 rounded p-4" key={i}>
          <div className="text-slate-600 dark:text-slate-400 text-sm mb-1 font-medium">{item.title}</div>
          <div className="text-slate-900 dark:text-white text-lg font-medium">{item.count}</div>
          <div className="ml-auto max-w-[180px]">
            <Chart options={item.name.options} series={item.name.series} type="bar" height="48" width="180" />
          </div>
        </div>
      ))}
    </>
  );
};

export default GroupChart5;
