import { Component } from '@angular/core'
import { ChartOptions } from '@common/apexchart.model'
import { NgApexchartsModule } from 'ng-apexcharts'

@Component({
    selector: 'app-ecommerce-sales-by-country',
    imports: [NgApexchartsModule],
    templateUrl: './ecommerce-sales-by-country.component.html',
    styles: ``
})
export class EcommerceSalesByCountryComponent {
  salesCountry: Partial<ChartOptions> = {
    series: [
      {
        name: 'India',
        data: [80, 50, 30, 40, 100, 20],
      },
      {
        name: 'Australia',
        data: [20, 30, 40, 80, 20, 80],
      },
    ],
    chart: {
      type: 'radar',
      height: 360,
      parentHeightOffset: 0,
      dropShadow: {
        enabled: true,
        blur: 1,
        left: 1,
        top: 1,
      },
      toolbar: {
        show: false,
      },
    },
    stroke: {
      width: 1,
    },
    fill: {
      opacity: 0.1,
    },
    markers: {
      size: 0,
      hover: {
        size: 10,
      },
    },
    yaxis: {
      stepSize: 20,
    },
    legend: {
      show: true,
    },
    xaxis: {
      categories: ['2019', '2020', '2021', '2022', '2023', '2024'],
      labels: {
        show: true,
        style: {
          colors: [
            '#001b2f',
            '#001b2f',
            '#001b2f',
            '#001b2f',
            '#001b2f',
            '#001b2f',
          ],
          fontSize: '13px',
        },
      },
    },
    colors: ['#963b68', '#2786f1'],
    dataLabels: {
      enabled: true,
      background: {
        enabled: true,
        borderRadius: 2,
      },
    },
  }
}
