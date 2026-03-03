import ApexCharts from "apexcharts";
import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import { fetchAllMonthlyImagesAPI } from "../../services/user-service";

const ImagesChart = () => {
    const chartRef = useRef<HTMLDivElement>(null);
    const chartInstanceRef = useRef<ApexCharts | null>(null);

    const me = JSON.parse(localStorage.getItem("me") || "{}");
    //  const [me] = useAtom(meAtom);
    const user_id = me.user_id;
    const [hasData, setHasData] = useState(false);


    const [chartData, setChartData] = useState<{
        labels: string[];
        data: number[];
    }>({
        labels: [],
        data: [],
    });

    const getLastSixMonths = () => {
        const months = [];
        for (let i = 11; i >= 0; i--) {
            const date = dayjs().subtract(i, "month");
            const month = date.format("MMM");
            const year = date.format("YYYY");
            const label = `${month} ${year}`;
            months.push({ key: month, label });
        }
        return months;
    };

    useQuery(["MonthlyImagesQuery"], async () => {
        try {
            const response = await fetchAllMonthlyImagesAPI(user_id);
            const apiData = response.monthlyConvertImages || [];

            setHasData(apiData.length > 0);

            const apiMap = new Map(
                apiData.map((item: any) => [item.month, item.count])
            );

            const recentMonths = getLastSixMonths();
            const labels = recentMonths.map((m) => m.label);
            const data = recentMonths.map((m) => Number(apiMap.get(m.key)) || 0);

            setChartData({ labels, data });

            return apiData;
        } catch (error: any) {
            toast.error(error.message || "Error fetching all subscribers");
        }
    });

    useEffect(() => {
        if (!chartRef.current) return;

        const options = {
            chart: {
                height: 270,
                type: "area",
                fontFamily: "Poppins, sans-serif",
                animations: {
                    enabled: true,
                    easing: "easeinout",
                    speed: 1000,
                },
                dropShadow: { enabled: false },
                zoom: { enabled: false },
                toolbar: { show: false },
            },
            stroke: {
                width: 2,
                curve: "smooth",
            },
            colors: ["#00C7B1"],
            fill: {
                type: "gradient",
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.4,
                    opacityTo: 0.1,
                    stops: [0, 100],
                },
            },
            dataLabels: { enabled: false },
            grid: {
                borderColor: "#B6B6B6",
                strokeDashArray: 2,
                xaxis: { lines: { show: false } },
                yaxis: { lines: { show: true } },

                padding: {
                    left: 30,
                    right: 30,
                },
            },
            labels: chartData.labels,
            legend: { show: false },
            tooltip: {
                theme: "dark",
                x: { show: true },
            },
            series: [
                {
                    name: "Images",
                    type: "area",
                    data: chartData.data,
                },
            ],
            xaxis: {
                categories: chartData.labels,
                labels: {
                    style: {
                        colors: ["#737B8B"],
                        fontSize: "14px",
                    },
                },
            },
            yaxis: {
                labels: {
                    offsetX: -10,
                    style: {
                        colors: ["#737B8B"],
                        fontSize: "14px",
                    },
                    formatter: (val: number) => {
                        if (val >= 1_000_000) return (val / 1_000_000).toFixed(1) + "M";
                        if (val >= 1_000) return (val / 1_000).toFixed(1) + "K";
                        return val.toString();
                    },
                },
                forceNiceScale: true,
            },
            responsive: [
                {
                    breakpoint: 576,
                    options: {
                        chart: { height: 250 },
                    },
                },
            ],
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

    // return <div id="shipCharts" ref={chartRef}></div>;

    return (
        <>
            {!hasData ? (
                <div
                    style={{
                        height: "270px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#888",
                        fontSize: "16px",
                        border: "1px dashed #ccc",
                        borderRadius: "6px",
                    }}
                >
                    No conversions yet
                </div>
            ) : (
                <div id="shipCharts" ref={chartRef}></div>
            )}
        </>
    );

};

export default ImagesChart;
