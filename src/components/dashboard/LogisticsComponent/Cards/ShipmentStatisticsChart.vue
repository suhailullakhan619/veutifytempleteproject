<template>
  <div class="shipment-chart">
    <apexchart
      type="line"
      height="360"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script>
import ApexCharts from "vue3-apexcharts";

export default {
  components: {
    apexchart: ApexCharts,
  },
  data() {
    return {
      series: [
        {
          name: "Shipment",
          type: "column",
          data: [38, 45, 32, 38, 34, 50, 47, 40, 42, 37],
        },
        {
          name: "Delivery",
          type: "line",
          data: [24, 28, 24, 32, 28, 42, 32, 38, 26, 34],
        },
      ],

      chartOptions: {
        chart: {
          toolbar: { show: false },
          stacked: false,
        },

        colors: ["#FDB528", "#5B6CFF"],

        stroke: {
          width: [0, 3],
          curve: "smooth",
        },

        plotOptions: {
          bar: {
            borderRadius: 6,
            columnWidth: "35%",
          },
        },

        markers: {
          size: 6,
          colors: ["#fff"],
          strokeColors: "#5B6CFF",
          strokeWidth: 2,
        },

        dataLabels: {
          enabled: false,
        },

        xaxis: {
          categories: [
            "1 Jan", "2 Jan", "3 Jan", "4 Jan", "5 Jan",
            "6 Jan", "7 Jan", "8 Jan", "9 Jan", "10 Jan",
          ],
          axisBorder: { show: false },
          axisTicks: { show: false },
        },

        yaxis: {
          min: 0,
          max: 50,
          tickAmount: 4,
          labels: {
            formatter: (val) => `${val}%`,
          },
        },

        grid: {
          strokeDashArray: 6,
          borderColor: "#E5E7EB",
        },

        legend: {
          position: "bottom",
          horizontalAlign: "center",
          markers: {
            radius: 12,
          },
        },
      },
    };
  },
};
</script>

<style>
.shipment-chart {
  width: 100%;
}
</style>
