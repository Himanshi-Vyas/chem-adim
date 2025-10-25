import { Component } from '@angular/core'
import { BreadcrumbComponent } from '../../../components/breadcrumb/breadcrumb.component'
import { SalesComponent } from './components/sales/sales.component'
import { StatsComponent } from './components/stats/stats.component'
import { TransactionComponent } from './components/transaction/transaction.component'
import { StatisticksComponent } from './components/statisticks/statisticks.component'
import { RecentPerformanceComponent } from './components/recent-performance/recent-performance.component'
import { LeadsReportComponent } from './components/leads-report/leads-report.component'
import { ProductActivityComponent } from './components/product-activity/product-activity.component'
import { SalesCountryComponent } from './components/sales-country/sales-country.component'

@Component({
    selector: 'app-index',
    imports: [
        BreadcrumbComponent,
        // SalesComponent,
        StatsComponent,
        TransactionComponent,
        StatisticksComponent,
        RecentPerformanceComponent,
        LeadsReportComponent,
        ProductActivityComponent,
        SalesCountryComponent,
    ],
    templateUrl: './index.component.html',
    styles: ``
})
export class IndexComponent {}
