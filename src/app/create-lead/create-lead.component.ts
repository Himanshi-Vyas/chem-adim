import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { LeadService } from '../services/lead.services';

@Component({
  selector: 'app-create-lead',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './create-lead.component.html',
  styleUrl: './create-lead.component.scss'
})
export class CreateLeadComponent implements OnInit {
  leadForm!: FormGroup;

  // Dropdown data
  leadSources: string[] = ['Website', 'Referral', 'Advertisement', 'Social Media', 'Other'];
  leadStatus: string[] = ['New', 'Contacted', 'Qualified', 'Lost', 'Converted'];
  assignedUsers: string[] = ['Default', 'Ravi Kumar', 'Anjali Sharma', 'Marketing Team'];
  countries: string[] = ['India', 'USA', 'Canada', 'Australia', 'UK'];

  constructor(private fb: FormBuilder, private leadService: LeadService) {}

  ngOnInit(): void {
    this.leadForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      altPhone: [''],
      company: [''],
      source: ['', Validators.required],
      assignTo: ['Default', Validators.required],
      country: ['', Validators.required],
      status: ['New', Validators.required],
      remarks: ['']
    });
  }

  onSubmit(): void {
    if (this.leadForm.valid) {
      const newLead = {
        leadType: 'MASTER LEAD',
        name: this.leadForm.value.name,
        email: this.leadForm.value.email,
        phone: this.leadForm.value.phone,
        altPhone: this.leadForm.value.altPhone,
        company: this.leadForm.value.company,
        source: this.leadForm.value.source,
        assignTo: this.leadForm.value.assignTo,
        country: this.leadForm.value.country,
        status: this.leadForm.value.status,
        remarks: this.leadForm.value.remarks,
        city: 'Indore',
        createdDate: new Date().toLocaleDateString('en-GB')
      };
  
      this.leadService.addLead(newLead);
      console.log('✅ Lead Created:', newLead);
      alert('Lead created successfully!');
      this.leadForm.reset({ status: 'New', assignTo: 'Default' });
    } else {
      alert('Please fill all required fields correctly.');
    }
  }
}
