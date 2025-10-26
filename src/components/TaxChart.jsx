import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const TaxChart = ({ data }) => {
  const chartData = {
    labels: ['Short-term Gains', 'Long-term Gains', 'Income'],
    datasets: [
      {
        data: [
          data.shortTermGains || 0,
          data.longTermGains || 0,
          data.income || 0,
        ],
        backgroundColor: [
          'hsl(24, 95%, 53%)',   // accent/chart2
          'hsl(142, 76%, 36%)',  // success/chart1
          'hsl(197, 71%, 52%)',  // chart3
        ],
        borderColor: [
          'hsl(24, 95%, 53%)',
          'hsl(142, 76%, 36%)',
          'hsl(197, 71%, 52%)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'hsl(0, 0%, 98%)',
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: $${value.toLocaleString()} (${percentage}%)`;
          },
        },
        backgroundColor: 'hsl(240, 5%, 12%)',
        titleColor: 'hsl(0, 0%, 98%)',
        bodyColor: 'hsl(0, 0%, 98%)',
        borderColor: 'hsl(240, 3.7%, 15.9%)',
        borderWidth: 1,
      },
    },
  };

  return (
    <div className="h-64">
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default TaxChart;