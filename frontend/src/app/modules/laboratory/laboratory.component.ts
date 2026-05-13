import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-laboratory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="lab-page animate-fadeInUp">
      <div class="page-header">
        <div>
          <h2 class="neon-text-cyan" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">LABORATORY MODULE</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">{{tests.length}} tests in system today</p>
        </div>
        <button class="btn-quantum btn-quantum-solid" style="background:linear-gradient(135deg,rgba(0,255,204,0.2),rgba(0,212,255,0.1));border-color:var(--neon-cyan);color:var(--neon-cyan)" (click)="showRequest=true">
          <span class="material-icons">add</span> New Test Request
        </button>
      </div>

      <!-- Stats -->
      <div class="stats-row">
        <div class="mini-stat glass-card" *ngFor="let s of labStats">
          <div class="mini-stat-val" [ngClass]="'neon-text-'+s.color">{{s.value}}</div>
          <div class="mini-stat-label">{{s.label}}</div>
        </div>
      </div>

      <!-- Test cards -->
      <div class="tests-grid">
        <div class="test-card glass-card" *ngFor="let t of tests" (click)="viewTest(t)">
          <div class="test-header">
            <div class="test-id">{{t.id}}</div>
            <span class="badge" [ngClass]="statusBadge(t.status)">
              <span class="pulse-dot" [ngClass]="statusDot(t.status)" style="width:5px;height:5px;margin-right:4px"></span>
              {{t.status}}
            </span>
          </div>
          <div class="test-name">{{t.test}}</div>
          <div class="test-patient">
            <span class="material-icons" style="font-size:14px;color:var(--text-muted)">person</span>
            {{t.patient}}
          </div>
          <div class="test-meta">
            <div><span class="material-icons" style="font-size:12px">science</span> {{t.type}}</div>
            <div><span class="material-icons" style="font-size:12px">schedule</span> {{t.time}}</div>
            <div><span class="material-icons" style="font-size:12px">person_outline</span> {{t.doctor}}</div>
          </div>
          <div class="test-priority" *ngIf="t.priority==='Urgent'">
            <span class="pulse-dot red" style="width:6px;height:6px"></span>
            <span style="color:var(--neon-red);font-size:11px;font-family:var(--font-ui);font-weight:600">URGENT</span>
          </div>
        </div>
      </div>

      <!-- Report Viewer Modal -->
      <div class="modal-overlay" *ngIf="selectedTest" (click)="closeTest($event)">
        <div class="modal-box glass-card" (click)="$event.stopPropagation()" style="max-width:700px">
          <div class="modal-header">
            <div class="icon-box cyan" style="width:40px;height:40px"><span class="material-icons">biotech</span></div>
            <div>
              <h3 style="font-family:var(--font-display);color:var(--neon-cyan);font-size:0.95rem">{{selectedTest.test}}</h3>
              <div style="color:var(--text-muted);font-size:12px">{{selectedTest.id}} · {{selectedTest.patient}}</div>
            </div>
            <button class="close-btn" (click)="selectedTest=null"><span class="material-icons">close</span></button>
          </div>
          <div class="quantum-divider" style="margin:14px 20px"></div>
          <div style="padding:0 20px 20px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
              <div class="report-field"><span class="rf-label">Doctor</span><span class="rf-val neon-text-cyan">{{selectedTest.doctor}}</span></div>
              <div class="report-field"><span class="rf-label">Type</span><span class="rf-val">{{selectedTest.type}}</span></div>
              <div class="report-field"><span class="rf-label">Requested</span><span class="rf-val">{{selectedTest.time}}</span></div>
              <div class="report-field"><span class="rf-label">Status</span><span class="badge" [ngClass]="statusBadge(selectedTest.status)">{{selectedTest.status}}</span></div>
            </div>
            <div class="report-results">
              <div class="section-title" style="font-size:0.85rem;padding:0;margin-bottom:14px">Test Results</div>
              <table class="quantum-table" *ngIf="selectedTest.results && selectedTest.results.length">
                <thead><tr><th>PARAMETER</th><th>VALUE</th><th>REFERENCE</th><th>STATUS</th></tr></thead>
                <tbody>
                  <tr *ngFor="let r of selectedTest.results">
                    <td>{{r.param}}</td>
                    <td style="font-family:var(--font-display);font-size:13px" [ngClass]="r.abnormal?'neon-text-red':'neon-text-green'">{{r.value}}</td>
                    <td style="color:var(--text-muted);font-size:12px">{{r.ref}}</td>
                    <td><span class="badge" [ngClass]="r.abnormal?'badge-red':'badge-green'">{{r.abnormal?'Abnormal':'Normal'}}</span></td>
                  </tr>
                </tbody>
              </table>
              <div *ngIf="!selectedTest.results || !selectedTest.results.length" style="color:var(--text-muted);font-size:13px;text-align:center;padding:20px">
                Results pending...
              </div>
            </div>
            <div style="display:flex;gap:10px;margin-top:16px;justify-content:flex-end">
              <button class="btn-quantum"><span class="material-icons">download</span> Download Report</button>
              <button class="btn-quantum btn-quantum-solid" (click)="selectedTest=null">Close</button>
            </div>
          </div>
        </div>
      </div>

      <!-- New Test Request Modal -->
      <div class="modal-overlay" *ngIf="showRequest" (click)="closeRequest($event)">
        <div class="modal-box glass-card" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div class="icon-box cyan" style="width:40px;height:40px"><span class="material-icons">science</span></div>
            <h3 style="font-family:var(--font-display);color:var(--neon-cyan)">NEW TEST REQUEST</h3>
            <button class="close-btn" (click)="showRequest=false"><span class="material-icons">close</span></button>
          </div>
          <div class="quantum-divider" style="margin:14px 20px"></div>
          <form (ngSubmit)="submitRequest()" style="padding:0 20px 20px;display:flex;flex-direction:column;gap:14px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
              <div class="form-group" style="margin-bottom:0"><label>Patient Name</label><input type="text" class="quantum-input" [(ngModel)]="newTest.patient" name="tp" placeholder="Patient name" required></div>
              <div class="form-group" style="margin-bottom:0"><label>Requesting Doctor</label>
                <select class="quantum-select" [(ngModel)]="newTest.doctor" name="td">
                  <option>Dr. Chen</option><option>Dr. Patel</option><option>Dr. Kim</option><option>Dr. Okafor</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0;grid-column:span 2"><label>Test Name</label>
                <select class="quantum-select" [(ngModel)]="newTest.test" name="tn">
                  <option>Complete Blood Count (CBC)</option><option>Metabolic Panel</option><option>Lipid Panel</option>
                  <option>Thyroid Function Test</option><option>Liver Function Test</option><option>MRI Scan</option><option>CT Scan</option>
                  <option>X-Ray</option><option>Urinalysis</option><option>Blood Culture</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0"><label>Type</label>
                <select class="quantum-select" [(ngModel)]="newTest.type" name="tt">
                  <option>Hematology</option><option>Biochemistry</option><option>Radiology</option><option>Microbiology</option><option>Immunology</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0"><label>Priority</label>
                <select class="quantum-select" [(ngModel)]="newTest.priority" name="pri">
                  <option>Normal</option><option>High</option><option>Urgent</option>
                </select>
              </div>
            </div>
            <div style="display:flex;gap:10px;justify-content:flex-end">
              <button type="button" class="btn-quantum" (click)="showRequest=false">Cancel</button>
              <button type="submit" class="btn-quantum btn-quantum-solid" style="background:linear-gradient(135deg,rgba(0,255,204,0.2),rgba(0,212,255,0.1));border-color:var(--neon-cyan);color:var(--neon-cyan)">
                <span class="material-icons">send</span> Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .lab-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:10px; }
    .stats-row { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:12px; }
    .mini-stat { padding:14px 18px; text-align:center; }
    .mini-stat-val { font-family:var(--font-display); font-size:1.6rem; font-weight:700; }
    .mini-stat-label { font-family:var(--font-ui); font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted); margin-top:4px; }
    .tests-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:14px; }
    .test-card { padding:16px; cursor:pointer; }
    .test-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; }
    .test-id { font-family:var(--font-display); font-size:11px; color:var(--neon-cyan); letter-spacing:0.1em; }
    .test-name { font-family:var(--font-ui); font-size:14px; font-weight:700; color:var(--text-primary); margin-bottom:8px; }
    .test-patient { display:flex; align-items:center; gap:6px; font-size:13px; color:var(--text-secondary); margin-bottom:10px; }
    .test-meta { display:flex; flex-direction:column; gap:4px; font-family:var(--font-ui); font-size:12px; color:var(--text-muted); }
    .test-meta div { display:flex; align-items:center; gap:6px; }
    .test-meta .material-icons { color:var(--neon-cyan); }
    .test-priority { display:flex; align-items:center; gap:6px; margin-top:10px; padding-top:10px; border-top:1px solid rgba(255,51,102,0.2); }
    .report-field { display:flex; flex-direction:column; gap:4px; }
    .rf-label { font-family:var(--font-ui); font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted); }
    .rf-val { font-size:14px; font-weight:500; color:var(--text-primary); }
    .modal-header { display:flex; align-items:center; gap:14px; padding:20px 20px 0; }
    .close-btn { margin-left:auto; background:rgba(255,51,102,0.1); border:1px solid rgba(255,51,102,0.2); border-radius:8px; color:var(--neon-red); cursor:pointer; width:32px; height:32px; display:flex; align-items:center; justify-content:center; transition:all 0.15s; }
    .close-btn:hover { background:rgba(255,51,102,0.25); }
    .close-btn .material-icons { font-size:18px; }
    @media(max-width:600px) { .tests-grid{grid-template-columns:1fr;} }
  `]
})
export class LaboratoryComponent {
  selectedTest: any = null;
  showRequest = false;
  newTest: any = { patient:'', doctor:'Dr. Chen', test:'Complete Blood Count (CBC)', type:'Hematology', priority:'Normal' };

  labStats = [
    { value:'284', label:'Tests Today', color:'cyan' },
    { value:'47', label:'Pending', color:'orange' },
    { value:'198', label:'Completed', color:'green' },
    { value:'12', label:'Critical Results', color:'red' },
    { value:'27', label:'Urgent', color:'purple' },
  ];

  tests: any[] = [
    { id:'#LAB-4821', test:'Complete Blood Count', patient:'Robert Hawkins', doctor:'Dr. Chen', type:'Hematology', time:'14:30', status:'Completed', priority:'Urgent',
      results:[{param:'WBC',value:'11.2 K/μL',ref:'4.5–11.0',abnormal:true},{param:'RBC',value:'4.8 M/μL',ref:'4.5–5.9',abnormal:false},{param:'Hemoglobin',value:'14.2 g/dL',ref:'13.5–17.5',abnormal:false},{param:'Platelets',value:'145 K/μL',ref:'150–400',abnormal:true}]},
    { id:'#LAB-4756', test:'Metabolic Panel', patient:'Lisa Chambers', doctor:'Dr. Patel', type:'Biochemistry', time:'15:00', status:'Processing', priority:'High', results:[] },
    { id:'#LAB-4811', test:'Thyroid Function Test', patient:'James Morrison', doctor:'Dr. Kim', type:'Immunology', time:'13:45', status:'Completed', priority:'Normal',
      results:[{param:'TSH',value:'0.4 mIU/L',ref:'0.4–4.0',abnormal:false},{param:'T4 Free',value:'1.1 ng/dL',ref:'0.8–1.8',abnormal:false},{param:'T3 Free',value:'2.3 pg/mL',ref:'2.3–4.2',abnormal:false}]},
    { id:'#LAB-4733', test:'CT Scan – Chest', patient:'Ana Rodriguez', doctor:'Dr. Okafor', type:'Radiology', time:'16:00', status:'Pending', priority:'Urgent', results:[] },
    { id:'#LAB-4699', test:'Lipid Panel', patient:'Michael Torres', doctor:'Dr. Singh', type:'Biochemistry', time:'11:30', status:'Completed', priority:'Normal',
      results:[{param:'Total Cholesterol',value:'248 mg/dL',ref:'<200',abnormal:true},{param:'LDL',value:'162 mg/dL',ref:'<100',abnormal:true},{param:'HDL',value:'42 mg/dL',ref:'>40',abnormal:false},{param:'Triglycerides',value:'188 mg/dL',ref:'<150',abnormal:true}]},
    { id:'#LAB-4655', test:'Blood Culture', patient:'David Kang', doctor:'Dr. Williams', type:'Microbiology', time:'10:15', status:'Processing', priority:'Urgent', results:[] },
  ];

  statusBadge(status: string): string {
    const map: any = { 'Completed':'badge-green','Processing':'badge-blue','Pending':'badge-orange' };
    return map[status] || 'badge-blue';
  }

  statusDot(status: string): string {
    const map: any = { 'Completed':'green','Processing':'blue','Pending':'orange' };
    return map[status] || 'blue';
  }

  viewTest(t: any): void { this.selectedTest = t; }

  closeTest(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.selectedTest = null;
  }

  submitRequest(): void {
    const id = '#LAB-' + (4900 + this.tests.length);
    this.tests.unshift({ id, ...this.newTest, time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}), status:'Pending', results:[] });
    this.showRequest = false;
    this.newTest = { patient:'', doctor:'Dr. Chen', test:'Complete Blood Count (CBC)', type:'Hematology', priority:'Normal' };
  }

  closeRequest(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showRequest = false;
  }
}
