import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface LeaveType {
  leaveName: string;
  totalDays: string;
}

@Component({
  selector: 'app-leave-type',
  templateUrl: './leave-type.component.html',
  imports: [CommonModule],
  styleUrls: ['./leave-type.component.scss']
})
export class LeaveTypeComponent {
  leaveTypes: LeaveType[] = [
    { leaveName: 'Casual Leave', totalDays: '10 Days' },
    { leaveName: 'Sick Leave', totalDays: '2 Days' },
  ];

  addLeaveType() {
    alert('Add Leave Type clicked!');
  }

  editLeaveType(leave: LeaveType) {
    alert(`Edit Leave Type: ${leave.leaveName}`);
  }
}
