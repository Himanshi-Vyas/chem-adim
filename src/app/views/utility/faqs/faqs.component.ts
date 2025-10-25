import { Component } from '@angular/core'
import { BreadcrumbComponent } from '../../../components/breadcrumb/breadcrumb.component'
import { faqSection } from './data'
import feather from 'feather-icons'

@Component({
    selector: 'app-faqs',
    imports: [BreadcrumbComponent],
    templateUrl: './faqs.component.html',
    styles: ``
})
export class FaqsComponent {
  faqSection = faqSection
  ngAfterViewInit() {
    feather.replace()
  }
}
