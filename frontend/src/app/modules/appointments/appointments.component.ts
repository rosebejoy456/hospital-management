import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="appts-page animate-fadeInUp">
      <div class="page-header">
        <div>
          <h2 class="neon-text-purple" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">APPOINTMENT MANAGEMENT</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">{{appointments.length}} appointments this week</p>
        </div>
        <button class="btn-quantum btn-quantum-solid" style="background:var(--gradient-purple);border:none;color:#fff" (click)="showBook=true">
          <span class="material-icons">add_circle</span> Book Appointment
        </button>
      </div>

      <!-- Calendar Week View -->
      <div class="glass-card calendar-card">
        <div class="section-title"><span class="material-icons" style="font-size:18px">calendar_month</span>Weekly Schedule — {{currentWeekLabel}}</div>
        <div class="calendar-nav">
          <button class="btn-quantum" (click)="prevWeek()"><span class="material-icons">chevron_left</span></button>
          <span style="font-family:var(--font-ui);font-size:13px;color:var(--text-secondary)">{{currentWeekLabel}}</span>
          <button class="btn-quantum" (click)="nextWeek()"><span class="material-icons">chevron_right</span></button>
        </div>
        <div class="calendar-grid">
          <div class="cal-day-col" *ngFor="let day of weekDays">
            <div class="cal-day-header" [class.today]="day.isToday">
              <div class="cal-day-name">{{day.name}}</div>
              <div class="cal-day-num" [class.today-circle]="day.isToday">{{day.num}}</div>
            </div>
            <div class="cal-slots">
              <div class="cal-slot" *ngFor="let slot of day.slots"
                [ngClass]="slot.type" [class.empty]="!slot.patient">
                <ng-container *ngIf="slot.patient">
                  <div class="slot-time">{{slot.time}}</div>
                  <div class="slot-name">{{slot.patient}}</div>
                  <div class="slot-type-lbl">{{slot.reason}}</div>
                </ng-container>
                <ng-container *ngIf="!slot.patient">
                  <div class="slot-empty">Available</div>
                </ng-container>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Appointments table -->
      <div class="glass-card table-card">
        <div class="section-title"><span class="material-icons" style="font-size:18px">list</span>All Appointments</div>
        <div style="overflow-x:auto">
          <table class="quantum-table">
            <thead><tr><th>ID</th><th>PATIENT</th><th>DOCTOR</th><th>DATE</th><th>TIME</th><th>TYPE</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
            <tbody>
              <tr *ngFor="let a of appointments">
                <td><span style="font-family:var(--font-display);font-size:12px;color:var(--neon-purple)">{{a.id}}</span></td>
                <td style="font-weight:600;color:var(--text-primary)">{{a.patient}}</td>
                <td style="color:var(--neon-cyan)">{{a.doctor}}</td>
                <td>{{a.date}}</td>
                <td style="font-family:var(--font-display);font-size:13px">{{a.time}}</td>
                <td><span class="badge badge-purple">{{a.type}}</span></td>
                <td><span class="badge" [ngClass]="'badge-'+a.sc">{{a.status}}</span></td>
                <td>
                  <div style="display:flex;gap:6px">
                    <button class="action-btn green" title="Confirm"><span class="material-icons">check</span></button>
                    <button class="action-btn red" title="Cancel"><span class="material-icons">close</span></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Book Appointment Modal -->
      <div class="modal-overlay" *ngIf="showBook" (click)="closeBook($event)">
        <div class="modal-box glass-card" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div class="icon-box purple" style="width:40px;height:40px"><span class="material-icons">event</span></div>
            <h3 style="font-family:var(--font-display);color:var(--neon-purple)">BOOK APPOINTMENT</h3>
            <button class="close-btn" (click)="showBook=false"><span class="material-icons">close</span></button>
          </div>
          <div class="quantum-divider" style="margin:16px 20px"></div>
          <form (ngSubmit)="bookAppointment()" style="padding:0 20px 20px;display:flex;flex-direction:column;gap:14px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
              <div class="form-group" style="margin-bottom:0"><label>Patient Name</label><input type="text" class="quantum-input" [(ngModel)]="newAppt.patient" name="ap" placeholder="Patient name"></div>
              <div class="form-group" style="margin-bottom:0"><label>Doctor</label>
                <select class="quantum-select" [(ngModel)]="newAppt.doctor" name="ad">
                  <option>Dr. Chen</option><option>Dr. Patel</option><option>Dr. Kim</option><option>Dr. Okafor</option><option>Dr. Singh</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0"><label>Date</label><input type="date" class="quantum-input" [(ngModel)]="newAppt.date" name="adate"></div>
              <div class="form-group" style="margin-bottom:0"><label>Time</label>
                <select class="quantum-select" [(ngModel)]="newAppt.time" name="atime">
                  <option>09:00</option><option>09:30</option><option>10:00</option><option>10:30</option>
                  <option>11:00</option><option>11:30</option><option>14:00</option><option>14:30</option>
                  <option>15:00</option><option>15:30</option><option>16:00</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0;grid-column:span 2"><label>Type</label>
                <select class="quantum-select" [(ngModel)]="newAppt.type" name="atype">
                  <option>Consultation</option><option>Follow-up</option><option>Emergency</option><option>Surgery</option><option>Lab Work</option>
                </select>
              </div>
            </div>
            <div style="display:flex;gap:10px;justify-content:flex-end">
              <button type="button" class="btn-quantum" (click)="showBook=false">Cancel</button>
              <button type="submit" class="btn-quantum btn-quantum-solid" style="background:var(--gradient-purple);border:none;color:#fff">
                <span class="material-icons">event_available</span> Confirm Booking
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .appts-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; }
    .calendar-card { padding:18px; }
    .calendar-nav { display:flex; align-items:center; gap:12px; margin-bottom:16px; }
    .calendar-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:8px; overflow-x:auto; min-width:0; }
    .cal-day-col { min-width:110px; }
    .cal-day-header { text-align:center; padding:8px 4px 12px; border-bottom:1px solid rgba(0,212,255,0.1); margin-bottom:8px; }
    .cal-day-name { font-family:var(--font-ui); font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:var(--text-muted); }
    .cal-day-num { font-family:var(--font-display); font-size:1.2rem; font-weight:700; color:var(--text-primary); margin-top:4px; }
    .today .cal-day-name { color:var(--neon-purple); }
    .today-circle { background:var(--neon-purple); color:var(--bg-primary)!important; border-radius:50%; width:32px; height:32px; display:flex; align-items:center; justify-content:center; margin:4px auto 0; font-size:1rem!important; }
    .cal-slots { display:flex; flex-direction:column; gap:6px; }
    .cal-slot { padding:8px; border-radius:8px; border:1px solid transparent; cursor:pointer; transition:all 0.15s; min-height:62px; }
    .cal-slot.consultation { background:rgba(155,89,255,0.12); border-color:rgba(155,89,255,0.25); }
    .cal-slot.followup { background:rgba(0,212,255,0.1); border-color:rgba(0,212,255,0.2); }
    .cal-slot.emergency { background:rgba(255,51,102,0.12); border-color:rgba(255,51,102,0.25); }
    .cal-slot.surgery { background:rgba(255,140,0,0.12); border-color:rgba(255,140,0,0.25); }
    .cal-slot.empty { background:rgba(0,212,255,0.03); border:1px dashed rgba(0,212,255,0.12); display:flex; align-items:center; justify-content:center; }
    .slot-empty { font-size:11px; color:var(--text-muted); }
    .slot-time { font-family:var(--font-display); font-size:10px; color:var(--neon-purple); margin-bottom:4px; }
    .slot-name { font-size:12px; font-weight:600; color:var(--text-primary); }
    .slot-type-lbl { font-size:10px; color:var(--text-muted); margin-top:2px; }
    .table-card { padding:18px; }
    .action-btn { width:28px; height:28px; border-radius:7px; border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.15s; }
    .action-btn .material-icons { font-size:15px; }
    .action-btn.green { background:rgba(0,255,136,0.1); color:var(--neon-green); }
    .action-btn.green:hover { background:rgba(0,255,136,0.25); }
    .action-btn.red { background:rgba(255,51,102,0.1); color:var(--neon-red); }
    .action-btn.red:hover { background:rgba(255,51,102,0.25); }
    .modal-header { display:flex; align-items:center; gap:14px; padding:20px 20px 0; }
    .close-btn { margin-left:auto; background:rgba(255,51,102,0.1); border:1px solid rgba(255,51,102,0.2); border-radius:8px; color:var(--neon-red); cursor:pointer; width:32px; height:32px; display:flex; align-items:center; justify-content:center; transition:all 0.15s; }
    .close-btn:hover { background:rgba(255,51,102,0.25); }
    .close-btn .material-icons { font-size:18px; }
  `]
})
export class AppointmentsComponent implements OnInit {
  showBook = false;
  newAppt: any = { patient:'', doctor:'Dr. Chen', date:'', time:'09:00', type:'Consultation' };
  weekOffset = 0;
  currentWeekLabel = '';
  weekDays: any[] = [];

  appointments = [
    { id:'#APT-001', patient:'Robert Hawkins', doctor:'Dr. Chen', date:'2026-05-12', time:'09:00', type:'Consultation', status:'Confirmed', sc:'green' },
    { id:'#APT-002', patient:'Lisa Chambers', doctor:'Dr. Patel', date:'2026-05-12', time:'09:30', type:'Emergency', status:'In Progress', sc:'orange' },
    { id:'#APT-003', patient:'James Morrison', doctor:'Dr. Kim', date:'2026-05-12', time:'14:00', type:'Surgery', status:'Scheduled', sc:'purple' },
    { id:'#APT-004', patient:'Ana Rodriguez', doctor:'Dr. Okafor', date:'2026-05-13', time:'10:00', type:'Follow-up', status:'Confirmed', sc:'green' },
    { id:'#APT-005', patient:'Michael Torres', doctor:'Dr. Singh', date:'2026-05-13', time:'11:00', type:'Consultation', status:'Pending', sc:'blue' },
    { id:'#APT-006', patient:'Sarah Blake', doctor:'Dr. Chen', date:'2026-05-14', time:'09:00', type:'Follow-up', status:'Confirmed', sc:'green' },
    { id:'#APT-007', patient:'David Kang', doctor:'Dr. Williams', date:'2026-05-14', time:'10:30', type:'Consultation', status:'Cancelled', sc:'red' },
  ];

  ngOnInit(): void { this.buildWeek(); }

  buildWeek(): void {
    const base = new Date();
    base.setDate(base.getDate() + this.weekOffset * 7);
    const mon = new Date(base);
    mon.setDate(mon.getDate() - mon.getDay() + 1);
    const today = new Date();
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    this.weekDays = days.map((name, i) => {
      const d = new Date(mon); d.setDate(d.getDate() + i);
      const isToday = d.toDateString() === today.toDateString();
      return { name, num: d.getDate(), isToday, slots: this.slotsFor(i) };
    });
    this.currentWeekLabel = `${mon.toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${new Date(mon.getTime()+6*86400000).toLocaleDateString('en-US',{month:'short',day:'numeric', year:'numeric'})}`;
  }

  slotsFor(di: number): any[] {
    const sampleSlots: any[][] = [
      [{time:'09:00',patient:'R. Hawkins',reason:'Consultation',type:'consultation'},{time:'10:30',patient:'N. Ahmed',reason:'Follow-up',type:'followup'},{time:'',patient:null,reason:'',type:''}],
      [{time:'09:30',patient:'L. Chambers',reason:'Emergency',type:'emergency'},{time:'',patient:null,reason:'',type:''},{time:'14:00',patient:'J. Morrison',reason:'Surgery',type:'surgery'}],
      [{time:'',patient:null,reason:'',type:''},{time:'10:00',patient:'A. Rodriguez',reason:'Follow-up',type:'followup'},{time:'',patient:null,reason:'',type:''}],
      [{time:'11:00',patient:'M. Torres',reason:'Consultation',type:'consultation'},{time:'',patient:null,reason:'',type:''},{time:'',patient:null,reason:'',type:''}],
      [{time:'09:00',patient:'S. Blake',reason:'Follow-up',type:'followup'},{time:'10:30',patient:'D. Kang',reason:'Consult',type:'consultation'},{time:'',patient:null,reason:'',type:''}],
      [{time:'',patient:null,reason:'',type:''},{time:'',patient:null,reason:'',type:''},{time:'',patient:null,reason:'',type:''}],
      [{time:'',patient:null,reason:'',type:''},{time:'',patient:null,reason:'',type:''},{time:'',patient:null,reason:'',type:''}],
    ];
    return sampleSlots[di] || [];
  }

  prevWeek(): void { this.weekOffset--; this.buildWeek(); }
  nextWeek(): void { this.weekOffset++; this.buildWeek(); }

  bookAppointment(): void {
    const id = '#APT-' + String(this.appointments.length + 1).padStart(3,'0');
    this.appointments.unshift({ id, ...this.newAppt, status:'Pending', sc:'blue' });
    this.showBook = false;
    this.newAppt = { patient:'', doctor:'Dr. Chen', date:'', time:'09:00', type:'Consultation' };
  }

  closeBook(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showBook = false;
  }
}
