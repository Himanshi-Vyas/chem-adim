import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-company',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-company.component.html',
  styleUrl: './add-company.component.scss'
})
export class AddCompanyComponent {
  company = {
    companyName: '',
    registrationNumber: '',
    contactPerson: '',
    email: '',
    contactNumber: '',
    gstNumber: '',
    panNumber: '',
    website: '',
    address: '',
    location: ''
  };

  onSubmit() {
    console.log('Company details saved:', this.company);
  }
}
