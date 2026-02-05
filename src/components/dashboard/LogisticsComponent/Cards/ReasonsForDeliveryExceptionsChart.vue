<template>
  <div class="chart-wrapper">
    <v-container >
      <apexchart
      type="donut"
      height="400"
      :options="chartOptions"
      :series="series"
      class="h-100"
    />
    </v-container>  
  </div>
</template>

<script>

export default {
 
  data() {
    return {
      series: [30, 25, 20, 25],
      chartOptions: {
        chart: {
          type: "donut",
        },

        labels: [
          "Incorrect address",
          "Weather conditions",
          "Federal Holidays",
          "Damage during transit",
        ],

        colors: ["#7CDB2A", "#9BE564", "#BFF199", "#D9F7C8"],

        plotOptions: {
          pie: {
            donut: {
              size: "75%",
              labels: {
                show: true,
                value: {
                  show: true,
                  fontSize: "32px",
                  fontWeight: 600,
                  color: "#2f3b52",
                  offsetY: -45,
                },
                total: {
                  show: true,
                  formatter: () => "30%",
                  label: "AVG. Exceptions",
                  fontSize: "14px",
                  color: "#6b7280",
                  
                  
                },
              },
            },
          },
        },

        dataLabels: {
          enabled: false,
        },

        legend: {
          position: "bottom",
          fontSize: "14px",
          markers: {
            width: 10,
            height: 10,
            radius: 50,
          },
        },

        stroke: {
          width: 0,
        },
      },
    };
  },
};
</script>

<style>
.chart-wrapper {
  width: 100%;
}
.apexcharts-legend.apx-legend-position-bottom.apexcharts-align-center, .apexcharts-legend.apx-legend-position-top.apexcharts-align-center {
    justify-content: center;
    align-items: center;
    padding: 10px;
}

</style>

