import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LeadService {
  private leadsSource = new BehaviorSubject<any[]>([]);
  leads$ = this.leadsSource.asObservable();

  // Get current list of leads
  getLeads() {
    return this.leadsSource.value;
  }

  // Add a new lead
  addLead(lead: any) {
    const currentLeads = this.leadsSource.value;
    this.leadsSource.next([...currentLeads, lead]);
  }
}
