import { Component } from '@angular/core'
import { ChartOptions } from '@common/apexchart.model'
import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'app-ecommerce-sales-report',
    imports: [NgApexchartsModule],
    templateUrl: './ecommerce-sales-report.component.html',
    styles: ``
})
export class EcommerceSalesReportComponent {
  salesreport: Partial<ChartOptions> = {
    series: [
      {
        name: '2024',
        data: [1.8, 2.7, 1.9, 3.0, 2.1, 2.7, 2.2, 1.9, 2.5, 2.4, 1.5, 3.6],
      },
      {
        name: '2023',
        data: [
          -2.8, -1.8, -2.9, -2.2, -2.6, -2.3, -1.9, -2.5, -1.3, -1.0, -0.9,
          -1.8,
        ],
      },
    ],
    chart: {
      height: 360,
      type: 'bar',
      stacked: true,
      offsetX: -15,
      foreColor: '#adb0bb',
      parentHeightOffset: 0,
      toolbar: {
        show: false,
      },
    },
    colors: ['#135046', '#cbe0dd'],
    plotOptions: {
      bar: {
        horizontal: false,
        barHeight: '60%',
        columnWidth: '20%',
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'all',
      },
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      show: true,
      borderColor: 'rgba(0,0,0,0.1)',
      strokeDashArray: 4,
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    yaxis: {
      min: -5,
      max: 5,
      title: {},
    },
    xaxis: {
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      categories: [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'July',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ],
      labels: {
        style: { fontSize: '13px', colors: '#adb0bb', fontWeight: '400' },
      },
    },
    tooltip: {
      x: {
        format: 'dd/MM/yy HH:mm',
      },
      theme: 'light',
    },
    legend: {
      show: true,
    },
  }
}
