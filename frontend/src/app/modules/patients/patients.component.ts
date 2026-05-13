import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Patient {
  id: string; name: string; age: number; gender: string; blood: string;
  ward: string; doctor: string; status: string; statusColor: string;
  diagnosis: string; admitted: string; phone: string;
}

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="patients-page animate-fadeInUp">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h2 class="neon-text-blue" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">PATIENT MANAGEMENT</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">{{filteredPatients.length}} records found</p>
        </div>
        <button class="btn-quantum btn-quantum-solid" (click)="openAdd()" id="btn-add-patient">
          <span class="material-icons">person_add</span> Add Patient
        </button>
      </div>

      <!-- Search & Filter -->
      <div class="glass-card filter-bar">
        <div style="position:relative;flex:1">
          <span class="material-icons search-icon">search</span>
          <input id="patient-search" type="text" class="quantum-input" style="padding-left:40px" placeholder="Search by name, ID, diagnosis..."
            [(ngModel)]="searchQuery" (ngModelChange)="filterPatients()" />
        </div>
        <select class="quantum-select" style="width:180px" [(ngModel)]="filterStatus" (ngModelChange)="filterPatients()">
          <option value="">All Status</option>
          <option value="Admitted">Admitted</option>
          <option value="Outpatient">Outpatient</option>
          <option value="Discharged">Discharged</option>
          <option value="Critical">Critical</option>
        </select>
        <select class="quantum-select" style="width:180px" [(ngModel)]="filterWard" (ngModelChange)="filterPatients()">
          <option value="">All Wards</option>
          <option value="ICU">ICU</option>
          <option value="General">General</option>
          <option value="Emergency">Emergency</option>
          <option value="Surgery">Surgery</option>
          <option value="Cardiology">Cardiology</option>
        </select>
      </div>

      <!-- Stats row -->
      <div class="stats-row">
        <div class="mini-stat glass-card" *ngFor="let s of patientStats">
          <div class="mini-stat-val" [ngClass]="'neon-text-'+s.color">{{s.value}}</div>
          <div class="mini-stat-label">{{s.label}}</div>
        </div>
      </div>

      <!-- Patient table -->
      <div class="glass-card table-card">
        <div style="overflow-x:auto">
          <table class="quantum-table">
            <thead>
              <tr>
                <th>PATIENT ID</th><th>NAME</th><th>AGE/GENDER</th>
                <th>BLOOD</th><th>WARD</th><th>DOCTOR</th>
                <th>DIAGNOSIS</th><th>STATUS</th><th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of filteredPatients" class="table-row-hover">
                <td><span style="font-family:var(--font-display);font-size:12px;color:var(--neon-blue)">{{p.id}}</span></td>
                <td>
                  <div style="display:flex;align-items:center;gap:8px">
                    <div class="patient-avatar">{{p.name[0]}}</div>
                    <div>
                      <div style="font-weight:600;color:var(--text-primary)">{{p.name}}</div>
                      <div style="font-size:11px;color:var(--text-muted)">Admitted: {{p.admitted}}</div>
                    </div>
                  </div>
                </td>
                <td>{{p.age}} / {{p.gender}}</td>
                <td><span class="badge badge-red">{{p.blood}}</span></td>
                <td>{{p.ward}}</td>
                <td style="color:var(--neon-cyan)">{{p.doctor}}</td>
                <td style="font-size:12px">{{p.diagnosis}}</td>
                <td><span class="badge" [ngClass]="'badge-'+p.statusColor">{{p.status}}</span></td>
                <td>
                  <div style="display:flex;gap:6px">
                    <button class="action-btn blue" (click)="viewPatient(p)" title="View Profile"><span class="material-icons">visibility</span></button>
                    <button class="action-btn green" (click)="editPatient(p)" title="Edit"><span class="material-icons">edit</span></button>
                    <button class="action-btn red" (click)="deletePatient(p)" title="Delete"><span class="material-icons">delete</span></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Patient Profile Modal -->
      <div class="modal-overlay" *ngIf="selectedPatient" (click)="closeModal($event)">
        <div class="modal-box glass-card" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div class="patient-avatar large">{{selectedPatient.name[0]}}</div>
            <div>
              <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--neon-blue)">{{selectedPatient.name}}</h3>
              <div style="color:var(--text-muted);font-size:13px">{{selectedPatient.id}} · {{selectedPatient.diagnosis}}</div>
            </div>
            <button class="close-btn" (click)="selectedPatient=null"><span class="material-icons">close</span></button>
          </div>
          <div class="quantum-divider"></div>
          <div class="profile-grid">
            <div class="profile-field"><span class="pf-label">Age</span><span class="pf-val">{{selectedPatient.age}}</span></div>
            <div class="profile-field"><span class="pf-label">Gender</span><span class="pf-val">{{selectedPatient.gender}}</span></div>
            <div class="profile-field"><span class="pf-label">Blood Type</span><span class="pf-val neon-text-red">{{selectedPatient.blood}}</span></div>
            <div class="profile-field"><span class="pf-label">Ward</span><span class="pf-val">{{selectedPatient.ward}}</span></div>
            <div class="profile-field"><span class="pf-label">Doctor</span><span class="pf-val neon-text-cyan">{{selectedPatient.doctor}}</span></div>
            <div class="profile-field"><span class="pf-label">Phone</span><span class="pf-val">{{selectedPatient.phone}}</span></div>
            <div class="profile-field"><span class="pf-label">Status</span><span class="badge" [ngClass]="'badge-'+selectedPatient.statusColor">{{selectedPatient.status}}</span></div>
            <div class="profile-field"><span class="pf-label">Admitted</span><span class="pf-val">{{selectedPatient.admitted}}</span></div>
          </div>
          <div class="quantum-divider"></div>
          <div class="section-title" style="font-size:0.85rem">Medical Timeline</div>
          <div class="timeline">
            <div class="timeline-item" *ngFor="let t of timeline">
              <div class="timeline-dot" [style.background]="t.color"></div>
              <div class="timeline-content">
                <div class="timeline-date">{{t.date}}</div>
                <div class="timeline-event">{{t.event}}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Patient Modal -->
      <div class="modal-overlay" *ngIf="showAddModal" (click)="closeModal($event)">
        <div class="modal-box glass-card" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div class="icon-box blue" style="width:40px;height:40px"><span class="material-icons">person_add</span></div>
            <h3 style="font-family:var(--font-display);color:var(--neon-blue)">NEW PATIENT REGISTRATION</h3>
            <button class="close-btn" (click)="showAddModal=false"><span class="material-icons">close</span></button>
          </div>
          <div class="quantum-divider"></div>
          <form (ngSubmit)="savePatient()" style="display:flex;flex-direction:column;gap:14px;padding:4px 0 8px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
              <div class="form-group" style="margin-bottom:0">
                <label>Full Name</label>
                <input type="text" class="quantum-input" [(ngModel)]="newPatient.name" name="pname" placeholder="Full name" required>
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Age</label>
                <input type="number" class="quantum-input" [(ngModel)]="newPatient.age" name="page" placeholder="Age" required>
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Gender</label>
                <select class="quantum-select" [(ngModel)]="newPatient.gender" name="pgender">
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Blood Type</label>
                <select class="quantum-select" [(ngModel)]="newPatient.blood" name="pblood">
                  <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
                  <option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Ward</label>
                <select class="quantum-select" [(ngModel)]="newPatient.ward" name="pward">
                  <option>General</option><option>ICU</option><option>Emergency</option><option>Surgery</option><option>Cardiology</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Phone</label>
                <input type="tel" class="quantum-input" [(ngModel)]="newPatient.phone" name="pphone" placeholder="+1 555 000 0000">
              </div>
            </div>
            <div class="form-group" style="margin-bottom:0">
              <label>Diagnosis</label>
              <input type="text" class="quantum-input" [(ngModel)]="newPatient.diagnosis" name="pdiag" placeholder="Primary diagnosis">
            </div>
            <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px">
              <button type="button" class="btn-quantum" (click)="showAddModal=false">Cancel</button>
              <button type="submit" class="btn-quantum btn-quantum-solid">
                <span class="material-icons">save</span> Register Patient
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .patients-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; }
    .filter-bar { padding:14px 18px; display:flex; gap:12px; align-items:center; flex-wrap:wrap; }
    .filter-bar .search-icon { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--text-muted); font-size:18px; }
    .stats-row { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:12px; }
    .mini-stat { padding:14px 18px; text-align:center; }
    .mini-stat-val { font-family:var(--font-display); font-size:1.6rem; font-weight:700; }
    .mini-stat-label { font-family:var(--font-ui); font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted); margin-top:4px; }
    .table-card { padding:18px; }
    .patient-avatar { width:34px; height:34px; border-radius:50%; background:linear-gradient(135deg,rgba(0,212,255,0.3),rgba(155,89,255,0.2)); border:1px solid rgba(0,212,255,0.3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-size:13px; color:var(--neon-blue); flex-shrink:0; }
    .patient-avatar.large { width:52px; height:52px; font-size:20px; }
    .action-btn { width:30px; height:30px; border-radius:8px; border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.15s; }
    .action-btn .material-icons { font-size:16px; }
    .action-btn.blue { background:rgba(0,212,255,0.1); color:var(--neon-blue); }
    .action-btn.blue:hover { background:rgba(0,212,255,0.25); }
    .action-btn.green { background:rgba(0,255,136,0.1); color:var(--neon-green); }
    .action-btn.green:hover { background:rgba(0,255,136,0.25); }
    .action-btn.red { background:rgba(255,51,102,0.1); color:var(--neon-red); }
    .action-btn.red:hover { background:rgba(255,51,102,0.25); }
    .modal-header { display:flex; align-items:center; gap:14px; padding:20px 20px 0; }
    .close-btn { margin-left:auto; background:rgba(255,51,102,0.1); border:1px solid rgba(255,51,102,0.2); border-radius:8px; color:var(--neon-red); cursor:pointer; width:32px; height:32px; display:flex; align-items:center; justify-content:center; transition:all 0.15s; }
    .close-btn:hover { background:rgba(255,51,102,0.25); }
    .close-btn .material-icons { font-size:18px; }
    .profile-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; padding:0 20px; }
    .profile-field { display:flex; flex-direction:column; gap:4px; }
    .pf-label { font-family:var(--font-ui); font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted); }
    .pf-val { font-size:14px; font-weight:500; color:var(--text-primary); }
    .quantum-divider { margin:16px 20px; }
    .section-title { padding:0 20px; margin-bottom:12px; }
    .timeline { padding:0 20px 20px; display:flex; flex-direction:column; gap:0; }
    .timeline-item { display:flex; gap:14px; position:relative; padding-bottom:16px; }
    .timeline-item:last-child { padding-bottom:0; }
    .timeline-item:not(:last-child)::before { content:''; position:absolute; left:7px; top:16px; bottom:0; width:1px; background:rgba(0,212,255,0.2); }
    .timeline-dot { width:15px; height:15px; border-radius:50%; flex-shrink:0; margin-top:2px; box-shadow:0 0 8px currentColor; }
    .timeline-content { flex:1; }
    .timeline-date { font-family:var(--font-display); font-size:10px; color:var(--text-muted); margin-bottom:2px; }
    .timeline-event { font-size:13px; color:var(--text-secondary); }
    form { padding:0 20px; }
    @media(max-width:600px) { .filter-bar{flex-direction:column;} .filter-bar select{width:100%!important;} }
  `]
})
export class PatientsComponent implements OnInit {
  searchQuery = '';
  filterStatus = '';
  filterWard = '';
  selectedPatient: Patient | null = null;
  showAddModal = false;
  newPatient: any = { name:'', age:'', gender:'Male', blood:'O+', ward:'General', phone:'', diagnosis:'' };

  patientStats = [
    { value:'12,847', label:'Total Patients', color:'blue' },
    { value:'1,243', label:'Admitted', color:'orange' },
    { value:'347', label:'Today\'s Visits', color:'cyan' },
    { value:'23', label:'Critical', color:'red' },
    { value:'89', label:'Discharged Today', color:'green' },
  ];

  timeline = [
    { date:'2026-05-10', event:'Initial consultation – Chest pain symptoms', color:'var(--neon-blue)' },
    { date:'2026-05-11', event:'ECG & blood work ordered', color:'var(--neon-cyan)' },
    { date:'2026-05-11', event:'Diagnosed with acute myocarditis', color:'var(--neon-orange)' },
    { date:'2026-05-12', event:'Admitted to Cardiology Ward 3', color:'var(--neon-purple)' },
    { date:'2026-05-12', event:'Echocardiogram scheduled for tomorrow', color:'var(--neon-green)' },
  ];

  allPatients: Patient[] = [
    { id:'#QH-0001', name:'Robert Hawkins', age:54, gender:'Male', blood:'O+', ward:'ICU', doctor:'Dr. Chen', status:'Critical', statusColor:'red', diagnosis:'Myocardial Infarction', admitted:'2026-05-10', phone:'+1 555 010 1001' },
    { id:'#QH-0002', name:'Lisa Chambers', age:32, gender:'Female', blood:'A-', ward:'Emergency', doctor:'Dr. Patel', status:'Admitted', statusColor:'orange', diagnosis:'Severe Asthma', admitted:'2026-05-11', phone:'+1 555 010 1002' },
    { id:'#QH-0003', name:'James Morrison', age:47, gender:'Male', blood:'B+', ward:'Surgery', doctor:'Dr. Kim', status:'In Surgery', statusColor:'purple', diagnosis:'Appendicitis', admitted:'2026-05-12', phone:'+1 555 010 1003' },
    { id:'#QH-0004', name:'Ana Rodriguez', age:28, gender:'Female', blood:'AB+', ward:'General', doctor:'Dr. Okafor', status:'Admitted', statusColor:'blue', diagnosis:'Pneumonia', admitted:'2026-05-09', phone:'+1 555 010 1004' },
    { id:'#QH-0005', name:'Michael Torres', age:61, gender:'Male', blood:'O-', ward:'Cardiology', doctor:'Dr. Singh', status:'Admitted', statusColor:'blue', diagnosis:'Heart Failure', admitted:'2026-05-08', phone:'+1 555 010 1005' },
    { id:'#QH-0006', name:'Sarah Blake', age:39, gender:'Female', blood:'B-', ward:'General', doctor:'Dr. Chen', status:'Outpatient', statusColor:'green', diagnosis:'Diabetes Type 2', admitted:'2026-05-12', phone:'+1 555 010 1006' },
    { id:'#QH-0007', name:'David Kang', age:73, gender:'Male', blood:'A+', ward:'ICU', doctor:'Dr. Williams', status:'Critical', statusColor:'red', diagnosis:'Stroke', admitted:'2026-05-07', phone:'+1 555 010 1007' },
    { id:'#QH-0008', name:'Emily Ross', age:24, gender:'Female', blood:'O+', ward:'General', doctor:'Dr. Patel', status:'Discharged', statusColor:'green', diagnosis:'Appendectomy Recovery', admitted:'2026-05-05', phone:'+1 555 010 1008' },
    { id:'#QH-0009', name:'Carlos Vega', age:45, gender:'Male', blood:'B+', ward:'Surgery', doctor:'Dr. Kim', status:'Admitted', statusColor:'blue', diagnosis:'Hernia Repair', admitted:'2026-05-11', phone:'+1 555 010 1009' },
    { id:'#QH-0010', name:'Nadia Ahmed', age:31, gender:'Female', blood:'AB-', ward:'Cardiology', doctor:'Dr. Singh', status:'Admitted', statusColor:'orange', diagnosis:'Arrhythmia', admitted:'2026-05-10', phone:'+1 555 010 1010' },
  ];

  filteredPatients: Patient[] = [];

  ngOnInit(): void { this.filteredPatients = [...this.allPatients]; }

  filterPatients(): void {
    this.filteredPatients = this.allPatients.filter(p => {
      const matchSearch = !this.searchQuery ||
        p.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        p.diagnosis.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchStatus = !this.filterStatus || p.status === this.filterStatus;
      const matchWard = !this.filterWard || p.ward === this.filterWard;
      return matchSearch && matchStatus && matchWard;
    });
  }

  openAdd(): void { this.newPatient = { name:'', age:'', gender:'Male', blood:'O+', ward:'General', phone:'', diagnosis:'' }; this.showAddModal = true; }

  viewPatient(p: Patient): void { this.selectedPatient = p; }

  editPatient(p: Patient): void { this.newPatient = { ...p }; this.showAddModal = true; }

  deletePatient(p: Patient): void {
    if (confirm(`Remove patient ${p.name}?`)) {
      this.allPatients = this.allPatients.filter(x => x.id !== p.id);
      this.filterPatients();
    }
  }

  savePatient(): void {
    const id = '#QH-' + String(this.allPatients.length + 1).padStart(4, '0');
    const today = new Date().toISOString().split('T')[0];
    this.allPatients.unshift({ ...this.newPatient, id, status:'Admitted', statusColor:'blue', admitted: today, doctor:'Unassigned' });
    this.filterPatients();
    this.showAddModal = false;
  }

  closeModal(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
      this.selectedPatient = null;
      this.showAddModal = false;
    }
  }
}
