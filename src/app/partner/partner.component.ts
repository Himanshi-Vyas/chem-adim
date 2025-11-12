import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

interface Partner {
  id: number;
  name: string;
  email: string;
  contact: string;
}
@Component({
  selector: 'app-partner',
  imports: [CommonModule, FormsModule],
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.scss'
})
export class PartnerComponent {
  partners: Partner[] = [
    { id: 1, name: 'AgroTech Pvt Ltd', email: 'info@agrotech.com', contact: '9876543210' },
    { id: 2, name: 'FarmLink Solutions', email: 'contact@farmlink.com', contact: '9876501234' },
    { id: 3, name: 'GreenGrow Enterprises', email: 'hello@greengrow.com', contact: '9812345678' },
  ];

  constructor(private router: Router) {}

  addPartner() {
    this.router.navigate(['/add-partner']); 
  }

  editPartner(partner: Partner) {
    alert(`Editing Partner: ${partner.name}`);
  }

  deletePartner(id: number) {
    this.partners = this.partners.filter(p => p.id !== id);
  }

  viewCompanies(partner: Partner) {
    this.router.navigate([`/partners-company`]); 
  }
}
