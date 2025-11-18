/* eslint-disable react/prop-types */
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { PolarArea } from "react-chartjs-2";
import { colors } from "@/constant/data";
ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);
const PollerAreaChart = ({data,selected}) => {
  const myData = {
    labels: data ? Object.keys(data).map(item => item.split("_").map(innerItem => `${innerItem[0].toUpperCase()}${innerItem.slice(1,innerItem.length)}`).join(" ")) : [],
    datasets: [
      {
        label: `${selected[0].toUpperCase()}${selected.slice(1,selected.length)} Overview`,
        data:data ? Object.values(data) : [],
        backgroundColor: [
          colors.primary,
          colors.success,
          colors.warning,
          colors.info,
          colors.danger,
        ],
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#000",
        },
      },
    },
    scales: {
      r: {
        ticks: {
          color:  "#475569",
        },
        grid: {
          color:  "#e2e8f0",
        },
        pointLabels: {
          color:  "#475569",
        },
        angleLines: {
          color:  "#e2e8f0",
        },
      },
    },
    maintainAspectRatio: false,
  };
  return (
    <div>
      <PolarArea options={options} data={myData} height={350} />
    </div>
  );
};

export default PollerAreaChart;
