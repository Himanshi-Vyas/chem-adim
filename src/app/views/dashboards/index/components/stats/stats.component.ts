import { Component } from '@angular/core'
import { statsdata } from '../data'

@Component({
    selector: 'index-stats',
    imports: [],
    templateUrl: './stats.component.html',
    styles: ``
})
export class StatsComponent {
  statsdata = statsdata
}
