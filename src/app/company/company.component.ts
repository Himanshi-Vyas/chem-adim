import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Company {
  id: number;
  name: string;
  location: string;
  employees: number;
}
@Component({
  selector: 'app-company',
  imports: [CommonModule, FormsModule],
  templateUrl: './company.component.html',
  styleUrl: './company.component.scss'
})
export class CompanyComponent {
  partnerId: number | null = null;
  companies: Company[] = [
    { id: 1, name: 'Company A', location: 'Delhi', employees: 45 },
    { id: 2, name: 'Company B', location: 'Mumbai', employees: 30 },
    { id: 3, name: 'Company C', location: 'Bangalore', employees: 60 },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.partnerId = Number(this.route.snapshot.paramMap.get('id'));
  }

  addCompany() {
    const newCompany: Company = {
      id: this.companies.length + 1,
      name: `New Company ${this.companies.length + 1}`,
      location: 'Unknown',
      employees: 10
    };
    this.companies.push(newCompany);
  }

  editCompany(company: Company) {
    alert(`Editing Company: ${company.name}`);
  }

  deleteCompany(id: number) {
    this.companies = this.companies.filter(c => c.id !== id);
  }
}
