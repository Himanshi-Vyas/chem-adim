import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-partner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './new-partner.component.html',
  styleUrls: ['./new-partner.component.scss']
})
export class NewPartnerComponent {
  partner = {
    companyName: '',
    contactPerson: '',
    contactNumber: '',
    email: '',
    location: '',
    address: '',
    gstNumber: '',
    panNumber: '',
    website: '',
    partnershipType: ''  // ✅ Added this field to fix the error
  };

  constructor(private router: Router) {}

  onSubmit(form: any) {
    if (form.valid) {
      console.log('✅ Partner saved successfully:', this.partner);
      alert('Partner saved successfully!');
      this.router.navigate(['/partner-list']);
    } else {
      alert('Please fill all required fields.');
    }
  }

  onCancel() {
    this.router.navigate(['/partner-list']);
  }
  goBack() {
    this.router.navigate(['/partner-list']);
  }
}
