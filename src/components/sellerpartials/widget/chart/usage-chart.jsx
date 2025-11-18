/* eslint-disable react/prop-types */
import Chart from "react-apexcharts";

const UsageChart = ({ used, total }) => {
  const series = [parseFloat(used), parseFloat(total) - parseFloat(used)];
  const options = {
    labels: ["Used", "Remaining"],
    dataLabels: {
      enabled: true,
    },

    colors: ["#F1595C", "#4669FA"],
    legend: {
      position: "bottom",
      fontSize: "16px",
      fontFamily: "Inter",
      fontWeight: 400,
      labels: {
        colors: "#475569",
      },
      markers: {
        width: 6,
        height: 6,
        offsetY: -1,
        offsetX: -5,
        radius: 12,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },

    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  return (
    <div>
      <Chart options={options} series={series} type="pie" height="450" />
    </div>
  );
};

export default UsageChart;
