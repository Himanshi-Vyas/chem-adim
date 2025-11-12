import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-partner-companies',
  templateUrl: './partner-companies.component.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./partner-companies.component.scss']
})
export class PartnerCompaniesComponent {
  partnerId!: number;
  companies = [
    { id: 1, name: 'AgroInput Co.', location: 'Delhi', employees: 120 },
    { id: 2, name: 'Fertilizer Hub', location: 'Indore', employees: 80 },
    { id: 3, name: 'Seed Solutions', location: 'Nagpur', employees: 60 }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {
    this.partnerId = Number(this.route.snapshot.paramMap.get('id'));
  }

  addCompany() {
    this.router.navigate(['/add-company']);
  }

  goBack() {
    this.router.navigate(['/partner-list']);
  }
}
