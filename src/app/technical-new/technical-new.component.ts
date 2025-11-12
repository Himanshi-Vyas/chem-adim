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
  selector: 'app-technical-new',
  imports: [CommonModule, FormsModule],
  templateUrl: './technical-new.component.html',
  styleUrl: './technical-new.component.scss'
})
export class TechnicalNewComponent {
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
    { name: 'Chemi Tracker/DMF', icon: 'fa-solid fa-flask' },
    { name: 'Chemical Directory', icon: 'fa-solid fa-book' },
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
