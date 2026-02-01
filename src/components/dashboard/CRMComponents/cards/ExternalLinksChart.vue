<template>
  <div class="chart-wrapper">
    <apexchart
      type="bar"
      :height="330"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      series: [
        { name: "Bottom", data: [40, 30, 70, 20, 35,80,30] },
        { name: "Top", data: [20, 40, 30, 60, 55,20,40] }
      ],

      chartOptions: {
        chart: {
          type: "bar",
          stacked: true,
          stackType: "100%",
          parentHeightOffset: 0,
          toolbar: { show: false }
        },
        tooltip: {enabled:false},
        plotOptions: {
          bar: {
            columnWidth: "20%",          // 👈 gap between bars
            borderRadius: 6,             // 👈 rounded pill
            borderRadiusApplication: "end",
            borderRadiusWhenStacked: "all"
          }
        },
        stroke: {
  width: 2,              // 👈 creates the “gap”
  colors: ["#ffffff"],  // 👈 background color
},

        grid: { show: true, strokeDashArray: 16, },

        xaxis: {
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false }
        },

        yaxis: { show: false },
        legend: { show: false },
        dataLabels: { enabled: false },
       

        colors: ["#6366F1", "#6B7280"], // blue + grey

        states: {
          hover: { filter: { type: "none" } },
          active: { filter: { type: "none" } }
        }
      }
    };
  }
};
</script>

<style scoped>
.chart-wrapper {
  height: 330px;
  width: 100%;
  overflow: hidden;
}
</style>
