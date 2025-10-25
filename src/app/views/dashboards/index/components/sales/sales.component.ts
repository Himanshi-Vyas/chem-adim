import { Component } from '@angular/core'
import { ChartOptions } from '@common/apexchart.model'
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'
import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'index-sales',
    imports: [NgApexchartsModule, NgbDropdownModule],
    templateUrl: './sales.component.html',
    styles: ``
})
export class SalesComponent {
  salesChart: Partial<ChartOptions> = {
    series: [
      {
        name: 'Profit',
        data: [
          7100, 6100, 3800, 5100, 7700, 9100, 6000, 7600, 3600, 5600, 7600,
          8100,
        ],
      },
      {
        name: 'Expense',
        data: [
          2500, 3800, 6000, 4800, 2200, 800, 3900, 2200, 6200, 4300, 2300, 1600,
        ],
      },
    ],
    chart: {
      type: 'bar',
      height: 353,
      parentHeightOffset: 0,
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '30%',
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ],
    },
    grid: {
      show: true,
      padding: {
        top: -18,
        right: 0,
        bottom: 0,
      },
      strokeDashArray: 4,
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: false,
        },
      },
    },

    legend: {
      position: 'bottom',
    },
    fill: {
      opacity: 1,
    },
    colors: ['#0b4b87', '#dee2e6'],
  }
}
