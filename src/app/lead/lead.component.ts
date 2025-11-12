import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  MatDialog,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatTabsModule } from '@angular/material/tabs';
import { LeadService } from '../services/lead.services';

interface Lead {
  leadType: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  createdDate: string;
  remarks?: string;
}

/* ------------------- REMARK DIALOG -------------------- */
@Component({
  selector: 'app-remark-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <div class="dialog-header">
      <span><i class="fa-solid fa-comment-dots"></i> Add Remark</span>
      <button mat-icon-button (click)="close()" class="close-btn">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    <div class="dialog-body">
      <mat-form-field appearance="outline" class="full-width">
        <mat-label><i class="fa-solid fa-pen-to-square"></i> Remark</mat-label>
        <textarea matInput [(ngModel)]="remark" rows="3"></textarea>
      </mat-form-field>
    </div>

    <div class="dialog-actions">
      <button mat-flat-button color="primary" (click)="save()">
        <i class="fa-solid fa-floppy-disk"></i> Save
      </button>
    </div>
  `,
  styles: [`
    .dialog-header {
      background: linear-gradient(90deg, #1565c0, #42a5f5);
      color: white;
      padding: 12px 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top-left-radius: 8px;
      border-top-right-radius: 8px;
    }
    .dialog-body { padding: 20px; }
    .dialog-actions {
      padding: 10px 20px;
      text-align: right;
      background-color: #f8f9fa;
      border-top: 1px solid #e0e0e0;
    }
    .close-btn { color: white; }
    .full-width { width: 100%; }
    mat-label i { margin-right: 6px; }
  `]
})
export class RemarkDialogComponent {
  remark: string = '';

  constructor(
    public dialogRef: MatDialogRef<RemarkDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Lead
  ) {
    this.remark = data.remarks || '';
  }

  close() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(this.remark);
  }
}

/* ------------------- VIEW LEAD DIALOG -------------------- */
@Component({
  selector: 'app-view-lead-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  template: `
    <div class="dialog-header">
      <span><i class="fa-solid fa-user-tie"></i> Lead Details</span>
      <button mat-icon-button (click)="close()" class="close-btn">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    <div class="dialog-body">
      <p><strong><i class="fa-solid fa-layer-group"></i> Lead Type:</strong> {{ data.leadType }}</p>
      <p><strong><i class="fa-solid fa-user"></i> Name:</strong> {{ data.name }}</p>
      <p><strong><i class="fa-solid fa-envelope"></i> Email:</strong> {{ data.email }}</p>
      <p><strong><i class="fa-solid fa-phone"></i> Phone:</strong> {{ data.phone }}</p>
      <p><strong><i class="fa-solid fa-city"></i> City:</strong> {{ data.city }}</p>
      <p><strong><i class="fa-solid fa-globe"></i> Country:</strong> {{ data.country }}</p>
      <p><strong><i class="fa-solid fa-calendar-days"></i> Created Date:</strong> {{ data.createdDate }}</p>
      <p><strong><i class="fa-solid fa-note-sticky"></i> Remarks:</strong> {{ data.remarks || 'None' }}</p>
    </div>
  `,
  styles: [`
    .dialog-header {
      background: linear-gradient(90deg, #1565c0, #42a5f5);
      color: white;
      padding: 12px 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top-left-radius: 8px;
      border-top-right-radius: 8px;
    }
    .dialog-body {
      padding: 20px;
      line-height: 1.6;
      font-size: 15px;
    }
    .dialog-body p {
      margin: 6px 0;
    }
    .close-btn { color: white; }
  `]
})
export class ViewLeadDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ViewLeadDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Lead
  ) { }

  close() {
    this.dialogRef.close();
  }
}

/* ------------------- MAIN LEAD COMPONENT -------------------- */
@Component({
  selector: 'app-lead',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTabsModule,
    MatTableModule,
    MatSelectModule,
    MatOptionModule
  ],
  templateUrl: './lead.component.html',
  styleUrls: ['./lead.component.scss']
})
export class LeadComponent implements OnInit {
  leadTypes = ['MASTER LEAD', 'SUB LEAD', 'OTHER'];
  selectedLead: string = '';
  leads: Lead[] = [];
  filteredLeads: Lead[] = [];
  nameSearch: string = '';
  emailSearch: string = '';
  phoneSearch: string = '';
  displayedColumns: string[] = [
    'leadType',
    'name',
    'email',
    'phone',
    'cityCountry',
    'created',
    'remarks',
    'action'
  ];

  constructor(private dialog: MatDialog, private leadService: LeadService) { }

  ngOnInit() {
    // Initial static lead
    const defaultLead = {
      leadType: 'MASTER LEAD',
      name: 'Test Dhakad',
      email: 'test1@gmail.com',
      phone: '1010010010',
      city: 'Indore',
      country: 'India',
      createdDate: '07-10-2025',
      remarks: ''
    };

    this.leadService.addLead(defaultLead);

    // Subscribe to all leads
    this.leadService.leads$.subscribe((data) => {
      this.leads = data;
      this.filteredLeads = [...data];
    });
  }

  filterData() {
    this.filteredLeads = this.leads.filter((lead) => {
      const matchType = this.selectedLead ? lead.leadType === this.selectedLead : true;
      const matchName = this.nameSearch
        ? lead.name.toLowerCase().includes(this.nameSearch.toLowerCase())
        : true;
      const matchEmail = this.emailSearch
        ? lead.email.toLowerCase().includes(this.emailSearch.toLowerCase())
        : true;
      const matchPhone = this.phoneSearch
        ? lead.phone.includes(this.phoneSearch)
        : true;

      return matchType && matchName && matchEmail && matchPhone;
    });
  }


  clearFilter() {
    this.selectedLead = '';
    this.nameSearch = '';
    this.emailSearch = '';
    this.phoneSearch = '';
    this.filteredLeads = [...this.leads];
  }


  addRemark(item: Lead) {
    const dialogRef = this.dialog.open(RemarkDialogComponent, {
      width: '420px',
      data: { ...item },
      panelClass: 'custom-dialog'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result !== undefined) item.remarks = result;
    });
  }

  viewDetails(item: Lead) {
    this.dialog.open(ViewLeadDialogComponent, {
      width: '480px',
      data: { ...item },
      panelClass: 'custom-dialog'
    });
  }
}
