<template>
  <div class="delivery-status-chart">
    <apexchart
      type="bar"
      height="120"
      :series="series"
      :options="chartOptions"
    />
  </div>
</template>

<script>


export default {
  data() {
    return {
      series: [
        {
          name: "On the way",
          data: [39.7],
        },
        {
          name: "Unloading",
          data: [28.3],
        },
        {
          name: "Loading",
          data: [17.4],
        },
        {
          name: "Waiting",
          data: [14.6],
        },
      ],

      chartOptions: {
        chart: {
          stacked: true,
          toolbar: { show: false },
        },

        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "100%",
            borderRadius: 6,
          },
        },

        colors: [
          "grey", // On the way (light gray)
          "#6C6FF5", // Unloading (purple)
          "#2EC5FF", // Loading (cyan)
          "#3A3F52", // Waiting (dark)
        ],

        dataLabels: {
          enabled: true,
          formatter: (val) => `${val}%`,
          style: {
            fontSize: "14px",
            fontWeight: 600,
            colors: ["#111827"],
          },
        },

        xaxis: {
          max: 100,
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },

        yaxis: {
          labels: { show: false },
        },

        grid: {
          show: false,
        },

        legend: {
          show: false,
          position: "top",
          horizontalAlign: "center",
          fontSize: "14px",
          markers: {
            width: 10,
            height: 10,
            radius: 10,
          },
          itemMargin: {
            horizontal: 16,
          },
        },

        tooltip: {
          enabled: true,
        },
      },
    };
  },
};
</script>

<style>
.delivery-status-chart {
  width: 100%;
}
</style>
