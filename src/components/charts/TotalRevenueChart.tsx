import { useEffect, useRef, useState } from "react";
import ApexCharts from "apexcharts";
import { useQuery } from "react-query";
import { fetchRevenueAPI } from "../../services/paymentHistory-service";
import { toast } from "react-toastify";
import dayjs from "dayjs";

const TotalRevenueChart = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<ApexCharts | null>(null);
  const [chartData, setChartData] = useState<{ labels: string[]; data: number[] }>({
    labels: [],
    data: [],
  });

  // ✅ Generate last 12 months (oldest → newest)
  const getLast12Months = () => {
    const months: { key: string; label: string }[] = [];
    for (let i = 11; i >= 0; i--) {
      const date = dayjs().subtract(i, "month");
      const key = date.format("YYYY-MM"); // for matching API
      const label = date.format("MMM YYYY"); // for display
      months.push({ key, label });
    }
    return months;
  };

  const last12Months = getLast12Months();

  // ✅ Fetch revenue data
  useQuery(["RevenueQuery"], async () => {
    try {
      const response = await fetchRevenueAPI();
      const apiData = response?.monthly_revenue || [];

      // Map API data for fast lookup
      const apiMap = new Map(apiData.map((item: any) => [item.month, item.monthly_revenue]));

      // Align API data with last 12 months
      const labels = last12Months.map((m) => m.label);
      const data = last12Months.map((m) => Number(apiMap.get(m.key)) || 0);

      setChartData({ labels, data });
      return apiData;
    } catch (error: any) {
      toast.error(error.message || "Error fetching revenue");
    }
  });

  useEffect(() => {
    if (!chartRef.current) return;

    const options = {
      chart: {
        height: 270,
        type: "line",
        fontFamily: "Poppins, sans-serif",
        animations: { enabled: true, easing: "easeinout", speed: 1000 },
        toolbar: { show: false },
      },
      stroke: { width: 2, curve: "smooth", colors: ["#1B84FF"] },
      colors: ["#1B84FF"],
      dataLabels: { enabled: false },
      grid: {
        borderColor: "rgba(0,0,0,0.1)",
        strokeDashArray: 2,
        xaxis: { lines: { show: false } },
        yaxis: { lines: { show: true } },
        padding: { left: 30, right: 30 },
      },
      labels: chartData.labels,
      series: [
        {
          name: "Revenue",
          data: chartData.data,
        },
      ],
      xaxis: {
        categories: chartData.labels,
        labels: {
          style: { colors: "#737B8B", fontSize: "14px" },
        },
      },
      yaxis: {
        labels: {
          offsetX: -10,
          style: { colors: "#737B8B", fontSize: "14px" },
          formatter: (val: number) => {
            if (val >= 1_000_000) return (val / 1_000_000).toFixed(1) + "M";
            if (val >= 1_000) return (val / 1_000).toFixed(1) + "K";
            return val.toString();
          },
        },
        forceNiceScale: true,
      },
      tooltip: { theme: "dark", x: { show: true } },
      legend: { show: false },
      responsive: [{ breakpoint: 576, options: { chart: { height: 250 } } }],
    };

    if (chartInstanceRef.current) {
      chartInstanceRef.current.updateOptions(options);
    } else {
      chartInstanceRef.current = new ApexCharts(chartRef.current, options);
      chartInstanceRef.current.render();
    }

    return () => {
      chartInstanceRef.current?.destroy();
      chartInstanceRef.current = null;
    };
  }, [chartData]);

  const hasData = chartData.data.some((val) => val > 0);

  return (
    <>
      {hasData ? (
        <div id="totalRevenueChart" ref={chartRef}></div>
      ) : (
        <div className="text-center text-gray-500 py-10">
          No revenue generated yet
        </div>
      )}
    </>
  );
};

export default TotalRevenueChart;
