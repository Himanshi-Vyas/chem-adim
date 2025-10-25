import { Component } from '@angular/core'
import { leadsReport } from '../data'
import { CommonModule } from '@angular/common'

@Component({
    selector: 'index-leads-report',
    imports: [CommonModule],
    templateUrl: './leads-report.component.html',
    styles: ``
})
export class LeadsReportComponent {
  leadsReport = leadsReport
}
