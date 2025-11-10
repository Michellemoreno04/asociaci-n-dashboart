"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const IncomeGrowthChart = ({ incomeData }: { incomeData: { month: string; amount: number }[] }) => {
  const months = incomeData.map((item) => item.month);
  const values = incomeData.map((item) => item.amount);

  const data = {
    labels: months,
    datasets: [
      {
        label: "Ingresos",
        data: values,
        borderWidth: 3,
        tension: 0.4, // curva más suave
        fill: true, // fondo degradado
        borderColor: "rgba(53, 162, 235, 1)",
        backgroundColor: "rgba(53, 162, 235, 0.2)",
        pointRadius: 6, 
        pointHoverRadius: 8,
        pointBackgroundColor: "white",
        pointBorderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      mode: "index",
      intersect: false,
    },

    layout: {
      padding: {
        top: 20,
        bottom: 20,
        left: 10,
        right: 10,
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },
      },

      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 50,
        },
        grid: {
          color: "rgba(200, 200, 200, 0.2)",
        },
      },
    },

    plugins: {
      legend: {
        display: true,
        position: "top",
        labels: {
          padding: 20,
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(0,0,0,0.8)",
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
        cornerRadius: 8,
      },
    },

    animation: {
      duration: 900,
      easing: "easeOutQuart",
    },
  };

  return (
    <div className=" w-full max-w-[800px] h-[500px] bg-white p-5 rounded-xl shadow-lg mb-6">
      <Line data={data} options={options as any} />
    </div>
  );
};

export default IncomeGrowthChart;
