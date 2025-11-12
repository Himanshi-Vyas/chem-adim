import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-leadcategory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leadcategory.component.html',
  styleUrls: ['./leadcategory.component.scss']
})
export class LeadcategoryComponent {
  leadTypeName: string = '';
  leadTypes: string[] = [];
  editIndex: number | null = null;

  addLeadType(): void {
    if (!this.leadTypeName.trim()) return;

    if (this.editIndex !== null) {
      // Update existing
      this.leadTypes[this.editIndex] = this.leadTypeName.trim();
      this.editIndex = null;
    } else {
      // Add new
      this.leadTypes.push(this.leadTypeName.trim());
    }

    this.leadTypeName = '';
  }

  editLeadType(index: number): void {
    this.leadTypeName = this.leadTypes[index];
    this.editIndex = index;
  }

  deleteLeadType(index: number): void {
    this.leadTypes.splice(index, 1);
  }

  cancelEdit(): void {
    this.editIndex = null;
    this.leadTypeName = '';
  }
}
