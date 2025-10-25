import { Component } from '@angular/core'
import { ChartOptions } from '@common/apexchart.model'
import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'app-ecommerce-order-review',
    imports: [NgApexchartsModule],
    templateUrl: './ecommerce-order-review.component.html',
    styles: ``
})
export class EcommerceOrderReviewComponent {
  orderReview: Partial<ChartOptions> = {
    series: [67],
    chart: {
      height: 248,
      type: 'radialBar',
      parentHeightOffset: 0,
    },
    colors: ['#73bbe2'],
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        dataLabels: {
          name: {
            fontSize: '16px',
            color: undefined,
            offsetY: 10,
          },
          value: {
            offsetY: 0,
            fontSize: '28px',
            color: undefined,
            formatter: function (val) {
              return val + '%'
            },
          },
        },
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        shadeIntensity: 0.15,
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 50, 65, 91],
      },
    },
    stroke: {
      dashArray: 4,
    },
    labels: [''],
  }
}
