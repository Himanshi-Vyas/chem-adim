import { Component } from '@angular/core'
import { BreadcrumbComponent } from '../../components/breadcrumb/breadcrumb.component'
import { WidgetStatComponent } from './components/widget-stat/widget-stat.component'
import { WidgetBoardingComponent } from './components/widget-boarding/widget-boarding.component'
import { WidgetMoneyFlowComponent } from './components/widget-money-flow/widget-money-flow.component'
import { WidgetLatestTransactionComponent } from './components/widget-latest-transaction/widget-latest-transaction.component'
import { WidgetPerformanceComponent } from './components/widget-performance/widget-performance.component'
import { WidgetEarningComponent } from './components/widget-earning/widget-earning.component'
import { WidgetSalesRegionComponent } from './components/widget-sales-region/widget-sales-region.component'
import { WidgetUpcomingEventComponent } from './components/widget-upcoming-event/widget-upcoming-event.component'
import { WidgetRevenueComponent } from './components/widget-revenue/widget-revenue.component'
import { WidgetVisitorComponent } from './components/widget-visitor/widget-visitor.component'
import { WidgetAnalyticsComponent } from './components/widget-analytics/widget-analytics.component'
import { WidgetTrafficComponent } from './components/widget-traffic/widget-traffic.component'
import { WidgetTaskComponent } from './components/widget-task/widget-task.component'

@Component({
    selector: 'app-widget',
    imports: [
        BreadcrumbComponent,
        WidgetStatComponent,
        WidgetBoardingComponent,
        WidgetMoneyFlowComponent,
        WidgetLatestTransactionComponent,
        WidgetPerformanceComponent,
        WidgetEarningComponent,
        WidgetSalesRegionComponent,
        WidgetUpcomingEventComponent,
        WidgetRevenueComponent,
        WidgetVisitorComponent,
        WidgetAnalyticsComponent,
        WidgetTrafficComponent,
        WidgetTaskComponent,
    ],
    templateUrl: './widget.component.html',
    styles: ``
})
export class WidgetComponent {}
