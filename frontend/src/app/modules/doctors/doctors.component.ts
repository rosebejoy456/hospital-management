import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="doctors-page animate-fadeInUp">
      <div class="page-header">
        <div>
          <h2 class="neon-text-green" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">DOCTOR PORTAL</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">{{doctors.length}} physicians registered</p>
        </div>
        <button class="btn-quantum btn-quantum-solid" style="border-color:var(--neon-green);background:linear-gradient(135deg,rgba(0,255,136,0.2),rgba(0,204,102,0.1));color:var(--neon-green)">
          <span class="material-icons">person_add</span> Add Doctor
        </button>
      </div>

      <!-- Doctor cards grid -->
      <div class="doctors-grid">
        <div class="doctor-card glass-card" *ngFor="let doc of doctors" (click)="selectDoctor(doc)" [class.selected]="selectedDoc?.id === doc.id">
          <div class="doc-header">
            <div class="doc-avatar">{{doc.initials}}</div>
            <div class="doc-status-dot" [ngClass]="doc.available ? 'green' : 'red'"></div>
          </div>
          <div class="doc-name">{{doc.name}}</div>
          <div class="doc-specialty badge badge-green" style="margin:8px auto;display:inline-block">{{doc.specialty}}</div>
          <div class="doc-stats">
            <div class="doc-stat"><div class="ds-val neon-text-blue">{{doc.patients}}</div><div class="ds-lbl">Patients</div></div>
            <div class="doc-stat"><div class="ds-val neon-text-cyan">{{doc.appointments}}</div><div class="ds-lbl">Appts Today</div></div>
            <div class="doc-stat"><div class="ds-val neon-text-green">{{doc.experience}}y</div><div class="ds-lbl">Experience</div></div>
          </div>
          <div class="doc-availability">
            <span class="pulse-dot" [ngClass]="doc.available ? 'green' : 'red'" style="width:6px;height:6px"></span>
            {{doc.available ? 'Available Now' : 'Busy'}}
          </div>
        </div>
      </div>

      <!-- Selected Doctor Detail Panel -->
      <div class="glass-card doc-detail" *ngIf="selectedDoc">
        <div class="section-title"><span class="material-icons" style="font-size:18px">medical_services</span>Doctor Dashboard — {{selectedDoc.name}}</div>
        <div class="detail-grid">
          <!-- Patient Queue -->
          <div class="queue-panel">
            <div class="sub-title">Today's Patient Queue</div>
            <div class="queue-list">
              <div class="queue-item" *ngFor="let q of selectedDoc.queue; let i=index">
                <div class="queue-num" [style.color]="i===0?'var(--neon-red)':i===1?'var(--neon-orange)':'var(--neon-blue)'">{{i+1}}</div>
                <div class="queue-info">
                  <div class="queue-name">{{q.patient}}</div>
                  <div class="queue-reason">{{q.reason}}</div>
                </div>
                <span class="badge" [ngClass]="q.priority==='Urgent'?'badge-red':q.priority==='High'?'badge-orange':'badge-blue'">{{q.priority}}</span>
                <div class="queue-time">{{q.time}}</div>
              </div>
            </div>
          </div>

          <!-- Prescription Panel -->
          <div class="rx-panel">
            <div class="sub-title">Generate Prescription</div>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div class="form-group" style="margin-bottom:0">
                <label>Patient</label>
                <input type="text" class="quantum-input" [(ngModel)]="rx.patient" placeholder="Patient name or ID">
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Diagnosis</label>
                <input type="text" class="quantum-input" [(ngModel)]="rx.diagnosis" placeholder="Diagnosis">
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Medication</label>
                <input type="text" class="quantum-input" [(ngModel)]="rx.medication" placeholder="Drug name & dosage">
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <div class="form-group" style="margin-bottom:0">
                  <label>Frequency</label>
                  <select class="quantum-select" [(ngModel)]="rx.frequency">
                    <option>Once daily</option><option>Twice daily</option>
                    <option>Three times daily</option><option>Every 8 hours</option>
                  </select>
                </div>
                <div class="form-group" style="margin-bottom:0">
                  <label>Duration</label>
                  <select class="quantum-select" [(ngModel)]="rx.duration">
                    <option>3 days</option><option>5 days</option><option>7 days</option>
                    <option>14 days</option><option>30 days</option>
                  </select>
                </div>
              </div>
              <div class="form-group" style="margin-bottom:0">
                <label>Notes</label>
                <input type="text" class="quantum-input" [(ngModel)]="rx.notes" placeholder="Special instructions">
              </div>
              <button class="btn-quantum btn-quantum-solid" (click)="generateRx()" style="justify-content:center">
                <span class="material-icons">description</span> Generate Prescription
              </button>
              <div class="rx-success" *ngIf="rxGenerated">
                <span class="material-icons">check_circle</span> Prescription generated & sent to pharmacy!
              </div>
            </div>
          </div>

          <!-- Medical notes -->
          <div class="notes-panel">
            <div class="sub-title">Quick Medical Notes</div>
            <textarea class="quantum-input notes-area" placeholder="Add clinical observations, notes, orders..." [(ngModel)]="medNotes"></textarea>
            <button class="btn-quantum" style="margin-top:10px;width:100%;justify-content:center" (click)="saveNotes()">
              <span class="material-icons">save</span> Save Notes
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .doctors-page { display:flex; flex-direction:column; gap:20px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; }
    .doctors-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:14px; }
    .doctor-card { padding:20px; text-align:center; cursor:pointer; transition:all 0.2s; }
    .doctor-card.selected { border-color:var(--neon-green); box-shadow:0 0 20px rgba(0,255,136,0.2); }
    .doctor-card:hover { border-color:var(--neon-green); }
    .doc-header { position:relative; display:flex; justify-content:center; margin-bottom:12px; }
    .doc-avatar { width:64px; height:64px; border-radius:50%; background:linear-gradient(135deg,rgba(0,255,136,0.25),rgba(0,212,255,0.15)); border:2px solid rgba(0,255,136,0.3); display:flex; align-items:center; justify-content:center; font-family:var(--font-display); font-size:1.2rem; color:var(--neon-green); }
    .doc-status-dot { position:absolute; bottom:2px; right:calc(50% - 38px); width:12px; height:12px; border-radius:50%; border:2px solid var(--bg-primary); }
    .doc-status-dot.green { background:var(--neon-green); box-shadow:0 0 6px var(--neon-green); }
    .doc-status-dot.red { background:var(--neon-red); box-shadow:0 0 6px var(--neon-red); }
    .doc-name { font-family:var(--font-ui); font-size:14px; font-weight:700; color:var(--text-primary); }
    .doc-specialty { font-size:10px; }
    .doc-stats { display:flex; gap:8px; justify-content:center; margin:12px 0; }
    .doc-stat { flex:1; }
    .ds-val { font-family:var(--font-display); font-size:1rem; font-weight:700; }
    .ds-lbl { font-family:var(--font-ui); font-size:10px; color:var(--text-muted); letter-spacing:0.05em; }
    .doc-availability { font-family:var(--font-ui); font-size:11px; color:var(--text-muted); display:flex; align-items:center; gap:6px; justify-content:center; }
    .doc-detail { padding:20px; }
    .detail-grid { display:grid; grid-template-columns:1.2fr 1fr 1fr; gap:20px; margin-top:16px; }
    .sub-title { font-family:var(--font-ui); font-size:12px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:var(--neon-cyan); margin-bottom:14px; }
    .queue-list { display:flex; flex-direction:column; gap:8px; }
    .queue-item { display:flex; align-items:center; gap:10px; padding:10px; background:rgba(0,212,255,0.04); border-radius:10px; border:1px solid rgba(0,212,255,0.08); }
    .queue-num { font-family:var(--font-display); font-size:1.2rem; font-weight:700; width:24px; text-align:center; flex-shrink:0; }
    .queue-info { flex:1; }
    .queue-name { font-size:13px; font-weight:600; color:var(--text-primary); }
    .queue-reason { font-size:11px; color:var(--text-muted); }
    .queue-time { font-family:var(--font-display); font-size:11px; color:var(--text-muted); flex-shrink:0; }
    .notes-area { min-height:150px; resize:vertical; }
    .rx-success { padding:10px 14px; background:rgba(0,255,136,0.1); border:1px solid rgba(0,255,136,0.3); border-radius:10px; color:var(--neon-green); font-size:13px; display:flex; align-items:center; gap:8px; animation:slideDown 0.3s ease; }
    @media(max-width:1000px) { .detail-grid{grid-template-columns:1fr 1fr;} }
    @media(max-width:700px) { .detail-grid{grid-template-columns:1fr;} .doctors-grid{grid-template-columns:1fr 1fr;} }
  `]
})
export class DoctorsComponent {
  selectedDoc: any = null;
  medNotes = '';
  rxGenerated = false;
  rx = { patient:'', diagnosis:'', medication:'', frequency:'Once daily', duration:'7 days', notes:'' };

  doctors = [
    { id:1, name:'Dr. Sarah Chen', initials:'SC', specialty:'Cardiology', patients:24, appointments:8, experience:12, available:true,
      queue:[{patient:'R. Hawkins',reason:'Chest pain follow-up',priority:'Urgent',time:'09:00'},{patient:'M. Torres',reason:'Medication review',priority:'High',time:'09:30'},{patient:'N. Ahmed',reason:'ECG results',priority:'Normal',time:'10:00'},{patient:'J. Park',reason:'Consultation',priority:'Normal',time:'10:30'}] },
    { id:2, name:'Dr. Raj Patel', initials:'RP', specialty:'Emergency Med.', patients:31, appointments:12, experience:8, available:true,
      queue:[{patient:'L. Chambers',reason:'Asthma attack',priority:'Urgent',time:'16:15'},{patient:'T. Morgan',reason:'Laceration',priority:'High',time:'16:45'},{patient:'S. Davis',reason:'Fracture eval',priority:'Normal',time:'17:00'}] },
    { id:3, name:'Dr. Ji-Ho Kim', initials:'JK', specialty:'Surgery', patients:15, appointments:5, experience:15, available:false,
      queue:[{patient:'J. Morrison',reason:'Appendectomy prep',priority:'Urgent',time:'14:00'},{patient:'C. Vega',reason:'Post-op check',priority:'Normal',time:'17:00'}] },
    { id:4, name:'Dr. Amara Okafor', initials:'AO', specialty:'General Medicine', patients:28, appointments:9, experience:6, available:true,
      queue:[{patient:'A. Rodriguez',reason:'Pneumonia review',priority:'High',time:'09:30'},{patient:'E. Foster',reason:'Annual checkup',priority:'Normal',time:'10:00'}] },
    { id:5, name:'Dr. Priya Singh', initials:'PS', specialty:'Neurology', patients:19, appointments:6, experience:10, available:false,
      queue:[{patient:'D. Kang',reason:'Stroke monitoring',priority:'Urgent',time:'11:00'},{patient:'B. Wilson',reason:'MRI review',priority:'High',time:'11:30'}] },
    { id:6, name:'Dr. Marcus Williams', initials:'MW', specialty:'Orthopedics', patients:22, appointments:7, experience:14, available:true,
      queue:[{patient:'P. Nguyen',reason:'Hip replacement prep',priority:'High',time:'08:30'},{patient:'K. Brown',reason:'Physio consult',priority:'Normal',time:'09:30'}] },
  ];

  selectDoctor(doc: any): void {
    this.selectedDoc = this.selectedDoc?.id === doc.id ? null : doc;
  }

  generateRx(): void {
    if (!this.rx.patient || !this.rx.medication) return;
    this.rxGenerated = true;
    setTimeout(() => { this.rxGenerated = false; this.rx = { patient:'', diagnosis:'', medication:'', frequency:'Once daily', duration:'7 days', notes:'' }; }, 3000);
  }

  saveNotes(): void {
    if (this.medNotes.trim()) { alert('Notes saved successfully.'); }
  }
}
