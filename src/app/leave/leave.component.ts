import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Leave {
  sl: number;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  leaveDays: string;
  status: 'Approve' | 'Reject' | 'Pending';
}

@Component({
  selector: 'app-leave',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leave.component.html',
  styleUrls: ['./leave.component.scss'],
})
export class LeaveComponent {
  leaves: Leave[] = [
    {
      sl: 1,
      employeeName: 'Admin',
      leaveType: 'Casual Leave',
      startDate: '07/05/2025',
      endDate: '09/05/2025',
      leaveDays: '2 Days',
      status: 'Approve',
    },
  ];

  addLeave() {
    alert('Add Leave form will open here!');
  }

  deleteLeave(sl: number) {
    if (confirm('Are you sure you want to delete this leave record?')) {
      this.leaves = this.leaves.filter((l) => l.sl !== sl);
    }
  }
}
