import { Component } from '@angular/core'
import { ChartOptions } from '@common/apexchart.model'
import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'index-product-activity',
    imports: [NgApexchartsModule],
    templateUrl: './product-activity.component.html',
    styles: ``
})
export class ProductActivityComponent {
  productActivity: Partial<ChartOptions> = {
    chart: {
      height: 200,
      type: 'donut',
    },
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    series: [35, 35, 30],
    legend: {
      show: false,
      position: 'bottom',
      horizontalAlign: 'center',
      floating: false,
      fontSize: '14px',
      offsetX: 0,
      offsetY: 0,
    },
    labels: ['Mobile', 'Tablet', 'Desktop'],
    colors: ['#963b68', 'rgba(150, 59, 104, .5)', 'rgba(150, 59, 104, .18)'],
  }
}
