import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, User } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard animate-fadeInUp">
      <!-- ADMIN VIEW -->
      <ng-container *ngIf="user?.role === 'admin'">
        <div class="kpi-grid">
        <div class="kpi-card glass-card" *ngFor="let card of kpiCards; let i = index" [style.animationDelay]="i*0.08+'s'" [style.animation]="'fadeInUp 0.5s ease both'">
          <div class="kpi-content">
            <div class="icon-box kpi-icon" [ngClass]="card.color"><span class="material-icons">{{card.icon}}</span></div>
            <div class="kpi-data">
              <div class="kpi-value" [ngClass]="'neon-text-'+card.color">{{card.value}}</div>
              <div class="kpi-title">{{card.title}}</div>
              <div class="kpi-change" [class.positive]="card.positive" [class.negative]="!card.positive">
                <span class="material-icons">{{card.positive?'trending_up':'trending_down'}}</span>{{card.change}}
              </div>
            </div>
          </div>
          <div class="kpi-gradient" [style.background]="card.gradient"></div>
        </div>
      </div>

      <div class="charts-row">
        <div class="chart-card glass-card">
          <div class="section-title"><span class="material-icons" style="font-size:18px">show_chart</span>Revenue Analytics</div>
          <canvas #revenueChart id="revenueChart" style="height:200px"></canvas>
        </div>
        <div class="chart-card glass-card">
          <div class="section-title"><span class="material-icons" style="font-size:18px">bed</span>Bed Occupancy</div>
          <canvas #bedChart id="bedChart" style="height:200px"></canvas>
        </div>
        <div class="chart-card glass-card">
          <div class="section-title"><span class="material-icons" style="font-size:18px">calendar_month</span>Appointments</div>
          <canvas #apptChart id="apptChart" style="height:200px"></canvas>
        </div>
      </div>

      <div class="lower-row">
        <div class="glass-card activity-card">
          <div class="section-title"><span class="material-icons" style="font-size:18px">timeline</span>Live Activity <span class="pulse-dot green" style="margin-left:8px"></span></div>
          <div class="scroll-container" style="max-height:280px">
            <div class="activity-item" *ngFor="let a of activities">
              <span class="activity-time">{{a.time}}</span>
              <div class="act-icon" [ngClass]="a.type"><span class="material-icons">{{a.icon}}</span></div>
              <span class="activity-event">{{a.event}}</span>
            </div>
          </div>
        </div>

        <div class="glass-card dept-card">
          <div class="section-title"><span class="material-icons" style="font-size:18px">account_tree</span>Department Load</div>
          <div class="dept-list">
            <div class="dept-item" *ngFor="let d of departments">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                <span class="dept-name">{{d.name}}</span>
                <span class="dept-pts" [ngClass]="d.status">{{d.patients}} pts</span>
              </div>
              <div class="progress-bar-track">
                <div class="progress-bar-fill" [style.width.%]="d.load"
                  [style.background]="d.load>85?'var(--neon-red)':d.load>65?'var(--neon-orange)':'var(--neon-green)'"></div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:4px">
                <span>{{d.doctors}} doctors</span><span>{{d.load}}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="glass-card emergency-panel">
        <div class="section-title" style="color:var(--neon-red)">
          <span class="pulse-dot red"></span>
          <span class="material-icons" style="font-size:18px">emergency</span>
          Active Emergencies
        </div>
        <div style="overflow-x:auto">
          <table class="quantum-table">
            <thead><tr><th>ID</th><th>PATIENT</th><th>WARD</th><th>CONDITION</th><th>DOCTOR</th><th>STATUS</th></tr></thead>
            <tbody>
              <tr *ngFor="let e of emergencies">
                <td><span class="neon-text-blue" style="font-family:var(--font-display);font-size:12px">{{e.id}}</span></td>
                <td>{{e.name}}</td><td>{{e.ward}}</td>
                <td><span class="badge" [ngClass]="'badge-'+e.cc">{{e.condition}}</span></td>
                <td>{{e.doctor}}</td>
                <td><span class="badge" [ngClass]="'badge-'+e.sc">{{e.status}}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      </ng-container>

      <!-- DOCTOR VIEW -->
      <ng-container *ngIf="user?.role === 'doctor'">
        <div class="welcome-header">
          <h2 class="neon-text-green" style="font-family:var(--font-display);font-size:1.5rem">Welcome, {{user?.name}}</h2>
          <p style="color:var(--text-muted)">You have 8 appointments scheduled today.</p>
        </div>
        <div class="lower-row" style="margin-top: 20px;">
          <div class="glass-card activity-card">
            <div class="section-title"><span class="material-icons" style="font-size:18px">event</span>Today's Schedule</div>
            <div class="scroll-container">
              <div class="activity-item" *ngFor="let i of [1,2,3,4,5]">
                <span class="activity-time">09:{{i}}0</span>
                <div class="act-icon admission"><span class="material-icons">person</span></div>
                <span class="activity-event">Consultation with Patient #{{1000 + i}}</span>
              </div>
            </div>
          </div>
        </div>
      </ng-container>

      <!-- PATIENT VIEW -->
      <ng-container *ngIf="user?.role === 'patient'">
        <div class="page-header" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <h2 class="neon-text-cyan" style="font-family:var(--font-display);font-size:1.5rem">Welcome, {{user?.name}}</h2>
            <p style="color:var(--text-muted)">Your health summary and upcoming appointments.</p>
          </div>
          <button class="btn-quantum btn-quantum-solid" style="background:var(--gradient-cyan);border:none;color:#fff" (click)="showPatientBook=true">
            <span class="material-icons">event_note</span> Book Appointment
          </button>
        </div>

        <div class="kpi-grid" style="margin-top:20px;">
          <div class="kpi-card glass-card">
            <div class="kpi-content">
              <div class="icon-box cyan"><span class="material-icons">favorite</span></div>
              <div class="kpi-data">
                <div class="kpi-value neon-text-cyan">72 bpm</div>
                <div class="kpi-title">Resting Heart Rate</div>
              </div>
            </div>
          </div>
          <div class="kpi-card glass-card">
            <div class="kpi-content">
              <div class="icon-box blue"><span class="material-icons">water_drop</span></div>
              <div class="kpi-data">
                <div class="kpi-value neon-text-blue">120/80</div>
                <div class="kpi-title">Blood Pressure</div>
              </div>
            </div>
          </div>
          <div class="kpi-card glass-card">
            <div class="kpi-content">
              <div class="icon-box green"><span class="material-icons">monitor_weight</span></div>
              <div class="kpi-data">
                <div class="kpi-value neon-text-green">68 kg</div>
                <div class="kpi-title">Current Weight</div>
              </div>
            </div>
          </div>
        </div>

        <div class="lower-row" style="margin-top: 20px;">
          <div class="glass-card table-card">
            <div class="section-title"><span class="material-icons" style="font-size:18px">event</span>My Appointments</div>
            <div style="overflow-x:auto">
              <table class="quantum-table">
                <thead><tr><th>DATE</th><th>TIME</th><th>DOCTOR</th><th>TYPE</th><th>STATUS</th></tr></thead>
                <tbody>
                  <tr *ngFor="let a of patientAppointments">
                    <td>{{a.date}}</td>
                    <td><span style="font-family:var(--font-display);font-size:13px">{{a.time}}</span></td>
                    <td style="color:var(--neon-cyan)">{{a.doctor}}</td>
                    <td><span class="badge badge-purple">{{a.type}}</span></td>
                    <td><span class="badge" [ngClass]="'badge-'+a.sc">{{a.status}}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="glass-card activity-card">
            <div class="section-title"><span class="material-icons" style="font-size:18px">monitor_heart</span>Medical Progress</div>
            <div class="scroll-container">
              <div class="activity-item">
                <span class="activity-time">Yesterday</span>
                <div class="act-icon admission"><span class="material-icons">check_circle</span></div>
                <span class="activity-event">Prescription completely filled</span>
              </div>
              <div class="activity-item">
                <span class="activity-time">Oct 12</span>
                <div class="act-icon lab"><span class="material-icons">science</span></div>
                <span class="activity-event">Annual blood panel results normal</span>
              </div>
              <div class="activity-item">
                <span class="activity-time">Oct 05</span>
                <div class="act-icon surgery"><span class="material-icons">medical_information</span></div>
                <span class="activity-event">Consultation with Dr. Chen</span>
              </div>
            </div>
          </div>
        </div>
      </ng-container>

      <!-- Book Appointment Modal (Patient) -->
      <div class="modal-overlay" *ngIf="showPatientBook" (click)="closeBookModal($event)">
        <div class="modal-box glass-card" (click)="$event.stopPropagation()">
          <div class="modal-header" style="display:flex; justify-content:space-between; align-items:center; padding: 20px 20px 0;">
            <h3 style="font-family:var(--font-display);color:var(--neon-cyan);display:flex;align-items:center;gap:10px;">
              <div class="icon-box cyan" style="width:36px;height:36px"><span class="material-icons">event</span></div>
              BOOK NEW APPOINTMENT
            </h3>
            <button class="close-btn" (click)="showPatientBook=false" style="background:none;border:none;color:var(--text-muted);cursor:pointer;"><span class="material-icons">close</span></button>
          </div>
          <div class="quantum-divider" style="margin:16px 20px"></div>
          <form (ngSubmit)="bookPatientAppointment()" style="padding:0 20px 20px;display:flex;flex-direction:column;gap:14px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
              <div class="form-group" style="margin-bottom:0"><label>Doctor</label>
                <select class="quantum-select" [(ngModel)]="newPatientAppt.doctor" name="pd">
                  <option>Dr. Chen</option><option>Dr. Patel</option><option>Dr. Kim</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0"><label>Type</label>
                <select class="quantum-select" [(ngModel)]="newPatientAppt.type" name="pt">
                  <option>Consultation</option><option>Follow-up</option><option>Check-up</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0"><label>Date</label><input type="date" class="quantum-input" [(ngModel)]="newPatientAppt.date" name="pdate"></div>
              <div class="form-group" style="margin-bottom:0"><label>Time</label>
                <select class="quantum-select" [(ngModel)]="newPatientAppt.time" name="ptime">
                  <option>09:00</option><option>10:00</option><option>11:00</option><option>14:00</option><option>15:00</option>
                </select>
              </div>
            </div>
            <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
              <button type="button" class="btn-quantum" (click)="showPatientBook=false">Cancel</button>
              <button type="submit" class="btn-quantum btn-quantum-solid" style="background:var(--gradient-cyan);border:none;color:#fff">Confirm Booking</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { display:flex; flex-direction:column; gap:20px; }
    .kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; }
    .kpi-card { padding:20px; position:relative; overflow:hidden; }
    .kpi-content { position:relative; z-index:1; display:flex; gap:14px; align-items:flex-start; }
    .kpi-icon { width:50px; height:50px; }
    .kpi-icon .material-icons { font-size:22px; }
    .kpi-value { font-family:var(--font-display); font-size:1.8rem; font-weight:700; line-height:1; margin-bottom:4px; }
    .kpi-title { font-family:var(--font-ui); font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted); margin-bottom:6px; }
    .kpi-change { display:flex; align-items:center; gap:3px; font-family:var(--font-ui); font-size:11px; font-weight:600; }
    .kpi-change .material-icons { font-size:13px; }
    .kpi-change.positive { color:var(--neon-green); }
    .kpi-change.negative { color:var(--neon-red); }
    .kpi-gradient { position:absolute; inset:0; opacity:0.06; border-radius:inherit; }
    .charts-row { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
    .chart-card { padding:18px; }
    .chart-card canvas { display:block; width:100%!important; height:200px!important; }
    .lower-row { display:grid; grid-template-columns:1.5fr 1fr; gap:14px; }
    .activity-card, .dept-card { padding:18px; }
    .activity-item { display:flex; align-items:center; gap:10px; padding:7px 6px; border-radius:8px; transition:background 0.15s; }
    .activity-item:hover { background:rgba(0,212,255,0.04); }
    .activity-time { font-family:var(--font-display); font-size:10px; color:var(--text-muted); width:44px; flex-shrink:0; }
    .act-icon { width:26px; height:26px; border-radius:7px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .act-icon .material-icons { font-size:14px; }
    .act-icon.admission { background:rgba(0,212,255,0.15); color:var(--neon-blue); }
    .act-icon.discharge { background:rgba(0,255,136,0.15); color:var(--neon-green); }
    .act-icon.emergency { background:rgba(255,51,102,0.15); color:var(--neon-red); }
    .act-icon.surgery { background:rgba(155,89,255,0.15); color:var(--neon-purple); }
    .act-icon.lab { background:rgba(0,255,204,0.15); color:var(--neon-cyan); }
    .activity-event { font-size:12px; color:var(--text-secondary); flex:1; }
    .dept-list { display:flex; flex-direction:column; gap:14px; }
    .dept-name { font-family:var(--font-ui); font-size:13px; font-weight:600; color:var(--text-primary); }
    .dept-pts { font-family:var(--font-display); font-size:12px; }
    .dept-pts.red { color:var(--neon-red); } .dept-pts.orange { color:var(--neon-orange); } .dept-pts.green { color:var(--neon-green); }
    .emergency-panel { padding:18px; }
    @media(max-width:1100px) { .charts-row{grid-template-columns:1fr 1fr;} }
    @media(max-width:800px) { .charts-row{grid-template-columns:1fr;} .lower-row{grid-template-columns:1fr;} }
    @media(max-width:600px) { .kpi-grid{grid-template-columns:1fr 1fr;} }
  `]
})
export class DashboardComponent implements OnInit, AfterViewInit {
  @ViewChild('revenueChart') revenueRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('bedChart') bedRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('apptChart') apptRef!: ElementRef<HTMLCanvasElement>;

  user: User | null = null;
  showPatientBook = false;
  newPatientAppt: any = { doctor: 'Dr. Chen', type: 'Consultation', date: '', time: '09:00' };

  patientAppointments = [
    { date: '2026-05-15', time: '10:00', doctor: 'Dr. Chen', type: 'Consultation', status: 'Upcoming', sc: 'blue' },
    { date: '2026-04-12', time: '14:30', doctor: 'Dr. Patel', type: 'Follow-up', status: 'Completed', sc: 'green' }
  ];

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
  }

  bookPatientAppointment(): void {
    if (this.newPatientAppt.date) {
      this.patientAppointments.unshift({
        ...this.newPatientAppt,
        status: 'Pending',
        sc: 'orange'
      });
      this.showPatientBook = false;
      this.newPatientAppt = { doctor: 'Dr. Chen', type: 'Consultation', date: '', time: '09:00' };
    }
  }

  closeBookModal(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showPatientBook = false;
  }

  kpiCards = [
    { title:'Total Patients', value:'12,847', change:'+8.2% this month', positive:true, icon:'people', color:'blue', gradient:'linear-gradient(135deg,#00d4ff,#0066ff)' },
    { title:'Active Emergencies', value:'23', change:'+3 in last hour', positive:false, icon:'emergency', color:'red', gradient:'linear-gradient(135deg,#ff3366,#cc0033)' },
    { title:'Bed Occupancy', value:'78.4%', change:'+2.1% today', positive:false, icon:'bed', color:'orange', gradient:'linear-gradient(135deg,#ff8c00,#cc5500)' },
    { title:'Revenue (MTD)', value:'$1.24M', change:'+15.3% vs last month', positive:true, icon:'attach_money', color:'green', gradient:'linear-gradient(135deg,#00ff88,#00cc66)' },
    { title:'Appointments Today', value:'347', change:'+22 from yesterday', positive:true, icon:'calendar_month', color:'purple', gradient:'linear-gradient(135deg,#9b59ff,#5500cc)' },
    { title:'Doctors Online', value:'64', change:'18 in surgery', positive:true, icon:'medical_services', color:'cyan', gradient:'linear-gradient(135deg,#00ffcc,#00d4ff)' },
  ];

  activities = [
    { time:'16:42', event:'Patient John D. admitted to Ward 7B', type:'admission', icon:'login' },
    { time:'16:38', event:'Emergency surgery initiated - OR 3', type:'emergency', icon:'emergency' },
    { time:'16:35', event:'Lab CBC report for Patient #4821 ready', type:'lab', icon:'science' },
    { time:'16:29', event:'Patient Maria S. discharged from Ward 4A', type:'discharge', icon:'logout' },
    { time:'16:20', event:'Orthopedic surgery completed - OR 1', type:'surgery', icon:'medical_services' },
    { time:'16:15', event:'Patient David K. admitted to ICU', type:'admission', icon:'login' },
    { time:'16:08', event:'Blood type O- stock critically low', type:'emergency', icon:'warning' },
    { time:'16:01', event:'MRI results uploaded - Patient #3299', type:'lab', icon:'biotech' },
  ];

  departments = [
    { name:'Intensive Care Unit', patients:47, doctors:8, load:94, status:'red' },
    { name:'Emergency Dept.', patients:83, doctors:12, load:85, status:'orange' },
    { name:'General Surgery', patients:62, doctors:9, load:74, status:'orange' },
    { name:'Cardiology', patients:55, doctors:7, load:68, status:'green' },
    { name:'Pediatrics', patients:41, doctors:6, load:52, status:'green' },
  ];

  emergencies = [
    { id:'#QH-4821', name:'Robert Hawkins', ward:'ICU Ward 3', condition:'Critical', cc:'red', doctor:'Dr. Chen', status:'In Treatment', sc:'red' },
    { id:'#QH-4756', name:'Lisa Chambers', ward:'Emergency 1', condition:'Severe', cc:'orange', doctor:'Dr. Patel', status:'Monitoring', sc:'orange' },
    { id:'#QH-4811', name:'James Morrison', ward:'OR 2', condition:'Surgery', cc:'purple', doctor:'Dr. Kim', status:'In Surgery', sc:'purple' },
    { id:'#QH-4733', name:'Ana Rodriguez', ward:'ICU Ward 1', condition:'Stable', cc:'green', doctor:'Dr. Okafor', status:'Recovering', sc:'green' },
  ];

  ngAfterViewInit(): void {
    if (this.user?.role === 'admin') {
      setTimeout(() => {
        this.buildRevenue(); this.buildBed(); this.buildAppt();
      }, 200);
    }
  }

  private grid = { color:'rgba(0,212,255,0.07)', drawBorder:false };
  private ticks = { color:'rgba(168,210,255,0.6)', font:{ family:"'Rajdhani',sans-serif", size:11 } };

  buildRevenue(): void {
    const C = (window as any).Chart; if (!C) return;
    new C(this.revenueRef.nativeElement, {
      type:'line',
      data:{ labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets:[{ label:'Revenue ($K)', data:[820,940,880,1050,1120,980,1200,1150,1300,1240,1380,1420],
          borderColor:'#00d4ff', backgroundColor:'rgba(0,212,255,0.07)', borderWidth:2, fill:true, tension:0.4, pointBackgroundColor:'#00d4ff', pointRadius:3 }]
      },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
        scales:{ x:{grid:this.grid,ticks:this.ticks}, y:{grid:this.grid,ticks:this.ticks} } }
    });
  }

  buildBed(): void {
    const C = (window as any).Chart; if (!C) return;
    new C(this.bedRef.nativeElement, {
      type:'doughnut',
      data:{ labels:['General','ICU','Emergency','Surgery','Available'],
        datasets:[{ data:[72,94,85,65,22],
          backgroundColor:['rgba(0,212,255,0.7)','rgba(255,51,102,0.7)','rgba(255,140,0,0.7)','rgba(155,89,255,0.7)','rgba(0,255,136,0.2)'],
          borderColor:['#00d4ff','#ff3366','#ff8c00','#9b59ff','#00ff88'], borderWidth:1.5 }]
      },
      options:{ responsive:true, maintainAspectRatio:false, cutout:'70%', plugins:{legend:{labels:{color:'rgba(168,210,255,0.7)',font:{size:10}}}} }
    });
  }

  buildAppt(): void {
    const C = (window as any).Chart; if (!C) return;
    new C(this.apptRef.nativeElement, {
      type:'bar',
      data:{ labels:['Mon','Tue','Wed','Thu','Fri','Sat'],
        datasets:[
          { label:'Scheduled', data:[65,82,74,91,87,45], backgroundColor:'rgba(0,212,255,0.5)', borderColor:'#00d4ff', borderWidth:1 },
          { label:'Completed', data:[58,76,69,88,80,40], backgroundColor:'rgba(0,255,136,0.4)', borderColor:'#00ff88', borderWidth:1 }
        ]
      },
      options:{ responsive:true, maintainAspectRatio:false,
        plugins:{legend:{labels:{color:'rgba(168,210,255,0.7)',font:{size:10}}}},
        scales:{ x:{grid:this.grid,ticks:this.ticks}, y:{grid:this.grid,ticks:this.ticks} } }
    });
  }
}
