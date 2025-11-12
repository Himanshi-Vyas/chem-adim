import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface AttendanceRecord {
  id: number;
  employeeName: string;
  punchIn: string;
  punchOut: string;
  locationIn: string;
  locationOut: string;
  workedHours: string;
}

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.component.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./attendance.component.scss'],
})
export class AttendanceComponent implements OnInit {
  employees = ['Admin', 'Himanshi', 'Ravi', 'Priya'];
  selectedUser: string = '';
  dateFrom: string = '';
  dateTo: string = '';
  punchTime: string = new Date().toLocaleString();
  currentUser: string = 'Admin';
  attendanceData: AttendanceRecord[] = [];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.attendanceData = [
      {
        id: 1,
        employeeName: 'Admin',
        punchIn: '13:08:00 - 30/09/2025',
        punchOut: '14:10:00 - 30/09/2025',
        locationIn: 'Indore City, Indore, Madhya Pradesh, India',
        locationOut: 'Indore City, Indore, Madhya Pradesh, India',
        workedHours: '1 Hour 2 Minutes',
      },
      {
        id: 2,
        employeeName: 'Admin',
        punchIn: '10:29:00 - 13/08/2025',
        punchOut: '14:33:00 - 13/08/2025',
        locationIn: 'Indore City, Indore, Madhya Pradesh, India',
        locationOut: 'Indore City, Indore, Madhya Pradesh, India',
        workedHours: '4 Hour 4 Minutes',
      },
    ];
  }

  punchIn() {
    alert(`${this.currentUser} punched in at ${new Date().toLocaleTimeString()}`);
  }

  punchOut() {
    alert(`${this.currentUser} punched out at ${new Date().toLocaleTimeString()}`);
  }

  search() {
    alert('Search clicked');
  }

  refresh() {
    this.selectedUser = '';
    this.dateFrom = '';
    this.dateTo = '';
    this.loadData();
  }
}
