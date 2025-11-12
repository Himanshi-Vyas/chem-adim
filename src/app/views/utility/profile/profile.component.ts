import { Component } from '@angular/core'
import { BreadcrumbComponent } from '../../../components/breadcrumb/breadcrumb.component'
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap'

@Component({
    selector: 'app-profile',
    imports: [
        BreadcrumbComponent,
        NgbNavModule,
    ],
    templateUrl: './profile.component.html',
    styles: ``
})
export class ProfileComponent {
    employee = {
        id: 'EMP1024',
        name: 'John Smith',
        email: 'john.smith@company.com',
        phone: '+91 98765 43210',
        designation: 'Software Engineer',
        department: 'IT Department',
        joiningDate: '12 Jan 2022',
        role: 'Full Stack Developer',
        manager: 'Jane Doe'
      };
}
