import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="staff-page animate-fadeInUp">
      <div class="page-header">
        <div>
          <h2 class="neon-text-blue" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">STAFF MANAGEMENT</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">Manage nurses, technicians, and administrative personnel</p>
        </div>
        <button class="btn-quantum btn-quantum-solid" style="background:var(--gradient-blue);border:none;color:#fff">
          <span class="material-icons">person_add</span> Add Staff
        </button>
      </div>

      <div class="glass-card table-card">
        <div class="section-title"><span class="material-icons" style="font-size:18px">groups</span>Staff Directory</div>
        <div style="overflow-x:auto">
          <table class="quantum-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>ROLE</th>
                <th>DEPARTMENT</th>
                <th>SHIFT</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let member of staffList">
                <td><span style="font-family:var(--font-display);font-size:12px;color:var(--neon-blue)">{{member.id}}</span></td>
                <td style="font-weight:600;color:var(--text-primary)">
                  <div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar-circle">
                      <span class="material-icons">account_circle</span>
                    </div>
                    {{member.name}}
                  </div>
                </td>
                <td><span class="badge badge-purple">{{member.role}}</span></td>
                <td style="color:var(--text-secondary)">{{member.department}}</td>
                <td>{{member.shift}}</td>
                <td><span class="badge" [ngClass]="'badge-'+member.statusColor">{{member.status}}</span></td>
                <td>
                  <div style="display:flex;gap:6px">
                    <button class="action-btn cyan" title="View"><span class="material-icons">visibility</span></button>
                    <button class="action-btn blue" title="Edit"><span class="material-icons">edit</span></button>
                    <button class="action-btn red" title="Delete"><span class="material-icons">delete</span></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .staff-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; }
    .table-card { padding:18px; }
    .avatar-circle { width:32px; height:32px; border-radius:50%; background:rgba(0,212,255,0.1); display:flex; align-items:center; justify-content:center; color:var(--neon-blue); }
    .avatar-circle .material-icons { font-size:20px; }
    .action-btn { width:28px; height:28px; border-radius:7px; border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.15s; }
    .action-btn .material-icons { font-size:15px; }
    .action-btn.cyan { background:rgba(0,212,255,0.1); color:var(--neon-cyan); }
    .action-btn.cyan:hover { background:rgba(0,212,255,0.25); }
    .action-btn.blue { background:rgba(0,123,255,0.1); color:var(--neon-blue); }
    .action-btn.blue:hover { background:rgba(0,123,255,0.25); }
    .action-btn.red { background:rgba(255,51,102,0.1); color:var(--neon-red); }
    .action-btn.red:hover { background:rgba(255,51,102,0.25); }
  `]
})
export class StaffComponent {
  staffList = [
    { id: '#STF-101', name: 'Sarah Jenkins', role: 'Head Nurse', department: 'ICU', shift: 'Morning (06:00 - 14:00)', status: 'On Duty', statusColor: 'green' },
    { id: '#STF-102', name: 'Michael Chang', role: 'Lab Technician', department: 'Laboratory', shift: 'Evening (14:00 - 22:00)', status: 'Off Duty', statusColor: 'red' },
    { id: '#STF-103', name: 'Emily Thorne', role: 'Pharmacist', department: 'Pharmacy', shift: 'Morning (08:00 - 16:00)', status: 'On Duty', statusColor: 'green' },
    { id: '#STF-104', name: 'James Wilson', role: 'Nurse', department: 'Emergency', shift: 'Night (22:00 - 06:00)', status: 'On Leave', statusColor: 'orange' },
    { id: '#STF-105', name: 'Maria Garcia', role: 'Receptionist', department: 'Front Desk', shift: 'Morning (08:00 - 16:00)', status: 'On Duty', statusColor: 'green' }
  ];
}
