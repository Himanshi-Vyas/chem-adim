import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
interface TableRow {
  id: number;
  name: string;
  email: string;
  phone: string;
  isEdit?: boolean; // flag to enable editing
}
@Component({
  selector: 'app-pharm-new',
  imports: [FormsModule, CommonModule],
  templateUrl: './pharm-new.component.html',
  styleUrl: './pharm-new.component.css'
})
export class PharmNewComponent {
  tableData: TableRow[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '9876543210' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '4567891230' },
  ];

  nextId: number = 4;
  constructor(private router: Router) {}
  selectedTab: string = '';
  tabs = [
    { name: 'Product Info', icon: 'fa-solid fa-box', route: '/product-info' },
    { name: 'Technical Routes', icon: 'fa-solid fa-diagram-project' },
    { name: 'Impurity', icon: 'fa-solid fa-vial' },
    { name: 'IMP-Patents', icon: 'fa-solid fa-file-contract' },
    { name: 'Chemi Tracker', icon: 'fa-solid fa-flask' },
    { name: 'Chemical Directory', icon: 'fa-solid fa-book' },
    { name: 'Orange Book', icon: 'fa-solid fa-book-open' },
    { name: 'Purple Book', icon: 'fa-solid fa-book-journal-whills' },
    { name: 'EMA', icon: 'fa-solid fa-building-columns' },
    { name: 'DMF', icon: 'fa-solid fa-file-medical' },
    { name: 'Green Book', icon: 'fa-solid fa-leaf' },
    { name: 'Indian Medicines', icon: 'fa-solid fa-capsules' },
    { name: 'Canada', icon: 'fa-solid fa-flag' },
    { name: 'Korea', icon: 'fa-solid fa-earth-asia' },
    { name: 'Japan', icon: 'fa-solid fa-earth-americas' },
    { name: 'Exim', icon: 'fa-solid fa-truck-plane' },
    { name: 'GPPD', icon: 'fa-solid fa-database' },
    { name: 'SPCDB', icon: 'fa-solid fa-dna' },
    { name: 'Active Patents', icon: 'fa-solid fa-lightbulb' },
    { name: 'Non-Patent', icon: 'fa-solid fa-ban' },
    { name: 'Litigation', icon: 'fa-solid fa-scale-balanced' },
    { name: 'Scientific Docs', icon: 'fa-solid fa-microscope' },
  ];
  // Add new row
  addNewRow() {
    this.tableData.push({
      id: this.nextId++,
      name: '',
      email: '',
      phone: '',
      isEdit: true // immediately editable
    });
  }

  // Enable edit mode
  editRow(row: TableRow) {
    row.isEdit = true;
  }

  // Save edited row
  saveRow(row: TableRow) {
    row.isEdit = false;
  }

  // Delete row
  deleteRow(row: TableRow) {
    this.tableData = this.tableData.filter(r => r.id !== row.id);
  }
  //select tab
  selectTab(tabName: string, route?: string) {
    this.selectedTab = tabName;
    if (route) {
      this.router.navigate([route]);
    }
}
}