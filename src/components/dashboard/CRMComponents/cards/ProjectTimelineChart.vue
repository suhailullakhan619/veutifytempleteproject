<template>
  <apexchart
    type="rangeBar"
    height="300"
    :options="chartOptions"
    :series="series"
  />
</template>

<script>
import { markRaw } from 'vue'

export default {
  data() {
    return {
      // ✅ mark series as raw too
      series: markRaw([
        {
          data: [
            {
              x: 'Catherine',
              y: [new Date('2024-01-05').getTime(), new Date('2024-03-20').getTime()],
              fillColor: '#6C6FF6',
              label:'Development Apps'
            },
            {
              x: 'Janelle',
              y: [new Date('2024-02-10').getTime(), new Date('2024-04-30').getTime()],
              fillColor: '#00E396',
              label:'UI Design'
            },
            {
              x: 'Wellington',
              y: [new Date('2024-02-15').getTime(), new Date('2024-05-15').getTime()],
              fillColor: '#FEB019',
              label:'IOS Application'
            },
            {
              x: 'Blake',
              y: [new Date('2024-01-20').getTime(), new Date('2024-06-10').getTime()],
              fillColor: '#FF4560',
              label:'Web App Wireframing'
            },
            {
              x: 'Quinn',
              y: [new Date('2024-04-01').getTime(), new Date('2024-07-20').getTime()],
              fillColor: '#775DD0',
              label:'Prototyping'
            }
          ]
        }
      ]),

      chartOptions: markRaw({
        chart: {
          type: 'rangeBar',
          toolbar: { show: false }
        },

        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: '45%',
            barWidth:'60%',
            borderRadius: 5,
            borderRadiusApplication: 'around',
            distributed: true
          }
        },

        dataLabels: {
          enabled: true,
          textAnchor:'middle',
          formatter: (_, opts) => {
  const point =
    opts.w.config.series[opts.seriesIndex].data[opts.dataPointIndex]

  return point.label
},
          style: {
            colors: ['#ffffff'],
            fontSize: '13px',
            fontWeight: 600
          }
        },

        xaxis: {
          type: 'datetime',
          labels: {
            format: 'MMM',
            style: {
              colors: '#9ca3af',
              fontSize: '12px'
            }
          }
        },

        yaxis: {
          labels: {
            style: {
              colors: '#6b7280',
              fontSize: '13px'
            }
          }
        },

        grid: {
          strokeDashArray: 6,
          borderColor: '#e5e7eb',
          xaxis: { lines: { show: true } },
          yaxis: { lines: { show: false } }
        },

        tooltip: { enabled: false },
        legend: { show: false }
      })
    }
  }
}
</script>
