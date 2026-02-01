<template>
  <apexchart
    type="area"
    height="280"
    :options="chartOptions"
    :series="series"
  />
</template>

<script>
export default {
  data() {
    return {
      series: [
        {
          name: "Budget",
          data: [0, 85, 25, 125, 90, 250, 200,350],
        },
      ],
      chartOptions: {
        chart: {
          type: "area",
          height: 280,
          toolbar: { show: false },
          zoom: { enabled: true },
        },

        grid: {
          show: false,
          padding: { top: 0, right: 10, bottom: 0, left: 0 },
        },

        xaxis: {
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
          tooltip: { enabled: false },
        },

        yaxis: { show: false },

        dataLabels: { enabled: false },
        tooltip: { enabled: true },
        legend: { show: false },

        stroke: {
          curve: "smooth",
          width: 4,
        },

        fill: {
          opacity: 0.4,
        },

        colors: ["#72e128"],

        // 🔥 ONLY LAST DOT
        markers: {
          size: 0, // hide all default dots
          discrete: [
            {
              seriesIndex: 0,
              dataPointIndex: 7, // last index
              fillColor: "white",
              strokeColor: "#72e128",
              size:8 ,
            },
          ],
        },
      },
    };
  },
};
</script>
