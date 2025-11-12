import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Attendance {
  sl: number;
  employeeName: string;
  punchDetails: string;
  locationIn: string;
  locationOut: string;
  workedHours: string;
}

@Component({
  selector: 'app-monthly-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './monthly-attendance.component.html',
  styleUrls: ['./monthly-attendance.component.scss'],
})
export class MonthlyAttendanceComponent {
  fromDate: string = '';
  toDate: string = '';

  attendances: Attendance[] = [
    // Example data — you can fetch this from API later
    {
      sl: 1,
      employeeName: 'Admin',
      punchDetails: 'Time In: 09:10 AM | Time Out: 05:00 PM | 30/10/2025',
      locationIn: 'Indore, MP, India',
      locationOut: 'Indore, MP, India',
      workedHours: '7 Hours 50 Minutes',
    },
  ];

  filteredAttendances: Attendance[] = [];

  constructor() {
    this.filteredAttendances = this.attendances;
  }

  searchAttendance() {
    if (!this.fromDate || !this.toDate) {
      this.filteredAttendances = this.attendances;
      return;
    }

    // Example filter (for now just mock filtering)
    this.filteredAttendances = this.attendances.filter(() => true);
  }

  clearFilter() {
    this.fromDate = '';
    this.toDate = '';
    this.filteredAttendances = this.attendances;
  }
}
