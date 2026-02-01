<template>
  <apexchart
    height="220"
    :options="chartOptions"
    :series="series"
  />
</template>

<script>
import { markRaw } from "vue";

export default {
  data() {
    return {
      series: markRaw([
        {
    name: "Sales",
    type: "column",
     data: [
      70000,
      65000,
      60000,
      65000,
      68000,
       75000,
      62000,
    ],
        },
        {
          name: "Sales",
          type: "line",
          data: [62000, 38000, 31000, 45000, 47000, 28000, 20000],
        },
      ]),

      chartOptions: markRaw({
        chart: {
          toolbar: { show: false },
        },

        stroke: {
          width: [0, 3],
          curve: "smooth",
        },

        plotOptions: {  
          bar: {
            columnWidth: "40%",
            borderRadius: 10,
          },
        },
       colors: ["#f1f2f6", "#6366f1"],
       markers: {
  size: 4,
  strokeWidth: 2,
  strokeColors: "#6366f1",
  colors: ["#ffffff"],

  hover: {
    sizeOffset: 6   // 👈 THIS is the key
  }
}
,
states: {
  hover: {
    filter: { type: "none" }
  }
},

        dataLabels: {
          enabled: false,
        },

        xaxis: {
          categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          labels: {
            show:false,
            style: {
              colors: "#9ca3af",
            },
          },
        },

        yaxis: {
          labels: {
            formatter: (val) => `${val / 1000}K`,
            style: {
              colors: "#9ca3af",
            },
          },
        },

        grid: {
          strokeDashArray: 6,
          borderColor: "#e5e7eb",
        },

        tooltip: {
          shared: true,
        },

        legend: {
          show: false,
        },
      }),
    };
  },
};
</script>
