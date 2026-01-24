import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Chart
} from "chart.js";

Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip
);

export default function KpiChart({ totalValue = 0 }) {
  const basePattern = [450, 510, 420, 573, 450, 510, 420, 573];

  const scaledData = useMemo(() => {
    if (!totalValue) return basePattern;
    const avg =
      basePattern.reduce((a, b) => a + b, 0) / basePattern.length;
    const scale = totalValue / avg;
    return basePattern.map(v => Math.round(v * scale));
  }, [totalValue]);

  const data = {
    labels: ['1/1','1/4','1/8','1/15','1/22','1/25','1/28','1/29'],
    datasets: [
      {
        data: scaledData,
        borderColor: 'rgba(92,128,246,0.9)',
        backgroundColor: 'rgba(92,107,246,0.15)',
        fill: true,
        pointRadius: 0,
        borderWidth: 2.5,
        tension: 0,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },

      /* 마우스 오버 시 총 가치 표시 */
      tooltip: {
        enabled: true,
        callbacks: {
          label: () => `총 가치: ₩${totalValue.toLocaleString()}`
        }
      }
    },
    interaction: {
      mode: "index",
      intersect: false
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  };

  return (
    <div className="mini-chart">
      <Line data={data} options={options} />
    </div>
  );
}
