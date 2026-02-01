<template>
  <div class="chart-wrapper">
    <apexchart
      type="bar"
      :height="100"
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
        { data: [30, 40, 60, 20,35] },
        { data: [70, 60, 40, 80,65] }
      ],
      chartOptions: {
        chart: {
          type: 'bar',
          stacked: true,
          stackType: '100%',
          height: 150,
          parentHeightOffset: 0, // 🔥 IMPORTANT
          toolbar: { show: false }
        },

        legend: { show: false },

        xaxis: {
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false }
        },

        yaxis: { show: false },
        grid: { show: false },
        dataLabels: { enabled: false },

        plotOptions: {
          bar: {
            borderRadius: 6,
            columnWidth: '30%'
          }
        },

        colors: ['red', 'grey']
      }
    }
  }
}
</script>

<style scoped>
.chart-wrapper {
  max-height: 150px;
  height: 100px;
  width: 100%;
  overflow: hidden;
}
</style>
