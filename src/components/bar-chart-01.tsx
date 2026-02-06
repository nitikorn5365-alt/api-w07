"use client";

import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

/* register สำหรับ Bar */
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

/* options ของกราฟ */
export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Number of Movies per Year (Bar Chart)',
    },
  },
};

/* ดึงข้อมูลจาก API */
async function getData() {
  const res = await fetch('/api/graph02');
  if (!res.ok) {
    throw new Error('Failed to get data');
  }
  return res.json();
}

export function BarChart01() {
  const [data, setData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Movie Count',
        data: [],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();

      setData({
        labels: jsonData.map((item: { release_year: number }) => item.release_year),
        datasets: [
          {
            label: 'Movie Count',
            data: jsonData.map((item: { movie_count: number }) => item.movie_count),
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
          },
        ],
      });
    }

    fetchData();
  }, []);

  return <Bar data={data} options={options} />;
}
