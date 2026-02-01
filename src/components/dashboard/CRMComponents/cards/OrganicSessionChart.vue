<template>
  <div class="semi-donut-wrapper">
    <apexchart
      type="donut"
      height="320"
      :series="series"
      :options="chartOptions"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      series: [44, 55, 41, 17, 15],
      labels: ['USA', 'India', 'Canada', 'Japan', 'France'],
    }
  },

  computed: {
    chartOptions() {
      return {
        chart: {
          type: 'donut',
          height: 320,               // ✅ slightly increased
          toolbar: { show: false }
        },

        labels: this.labels,

        colors: [
          '#fdb528',
          '#fdb528cc',
          '#fdb528cc',
          '#fdb52866',
          '#fff3dd'
        ],

        plotOptions: {
          pie: {
            startAngle: -120,
            endAngle: 120,
            offsetY: 0,              // ✅ REMOVE offset

            donut: {
              size: '80%'            // ✅ slightly thicker
            }
          }
        },

        grid: {
          padding: {
            bottom: 0               // ✅ REMOVE negative padding
          }
        },
        dataLabels:{
   enabled:false
        },

        legend: {
          show: true,
          position: 'bottom',
          horizontalAlign: 'center',
          fontSize: '11px',
          itemMargin: {
            vertical: 4
          }
        }
      }
    }
  }
}
</script>

<style>
.semi-donut-wrapper {
  width: 100%;
  max-height: 320px;   /* ✅ lock container */
}
</style>
