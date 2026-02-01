<template>
  <div class="donut-wrapper">
    <apexchart
      type="donut"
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
      series: [35, 30, 23],

      chartOptions: {
        chart: {
          type: 'donut',
          height: 100,
          parentHeightOffset: 0,
          toolbar: { show: false }
        },

        labels: ['2022', '2023', '2024'],

        legend: { show: false },

        stroke: {
          width: 3,
          colors: ['#ffffff']
        },

        dataLabels: {
          enabled: false,
         
          style: {
            fontSize: '10px'
          }
        },

        plotOptions: {
          pie: {
            donut: {
              size: '80%',

              /* 🔥 CENTER LABEL (HOVER ONLY) */
              labels: {
                show: true,
                name: {
                  show: false
                },
                value: {
                  show: true,
                  fontSize: '20px',
                  fontWeight: 600,
                  formatter(val) {
                    return val ? `${val}%` : ''
                  }
                },
                total: {
                  show: false
                }
              }
            }
          }
        },

        tooltip: {
          enabled: true,
          y: {
            formatter: val => `${val}%`
          }
        },

        colors: ['#666cff', '#72e128', '#6d788d']
      }
    }
  }
}
</script>

<style scoped>
.donut-wrapper {
  width: 100%;
  height: 100px;
  max-height: 100px;
}
</style>

