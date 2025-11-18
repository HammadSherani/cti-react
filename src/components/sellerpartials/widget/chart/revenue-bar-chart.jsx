/* eslint-disable react/prop-types */
import Chart from 'react-apexcharts';

const RevenueBarChart = ({ height = 400, name, data }) => {
  const series = [
    {
      name: name,
      data: data.map((item) => item.views),
    },
  ];
  const options = {
    chart: {
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        endingShape: 'rounded',
        columnWidth: '45%',
      },
    },
    legend: {
      show: true,
      position: 'top',
      horizontalAlign: 'right',
      fontSize: '12px',
      fontFamily: 'Inter',
      offsetY: -30,
      markers: {
        width: 8,
        height: 8,
        offsetY: -1,
        offsetX: -5,
        radius: 12,
      },
      labels: {
        colors: '#475569',
      },
      itemMargin: {
        horizontal: 18,
        vertical: 0,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    yaxis: {
      opposite: false,
      labels: {
        style: {
          colors: '#475569',
          fontFamily: 'Inter',
        },
      },
    },
    xaxis: {
      categories: data.map((item) => item.name),
      labels: {
        trim: true,
        style: {
          colors: '#475569',
          fontFamily: 'Inter',
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },

    fill: {
      opacity: 1,
    },
    tooltip: {
      y: {
        formatter: function (val) {
          return val + ' views';
        },
      },
    },
    colors: ['#1E3769'],
    grid: {
      show: true,
      borderColor: '#E2E8F0',
      strokeDashArray: 10,
      position: 'back',
    },
    responsive: [
      {
        breakpoint: 600,
        options: {
          legend: {
            position: 'bottom',
            offsetY: 8,
            horizontalAlign: 'center',
          },
          plotOptions: {
            bar: {
              columnWidth: '80%',
            },
          },
        },
      },
    ],
  };
  return (
    <div>
      <Chart options={options} series={series} type="bar" height={height} />
    </div>
  );
};

export default RevenueBarChart;
