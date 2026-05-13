import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, User } from '../../core/services/auth.service';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="billing-page animate-fadeInUp">
      <!-- STAFF/ADMIN VIEW -->
      <ng-container *ngIf="user?.role !== 'patient'">
        <div class="page-header">
          <div>
            <h2 class="neon-text-green" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">BILLING SYSTEM</h2>
            <p style="color:var(--text-muted);font-size:13px;margin-top:4px">Financial analytics & invoice management</p>
          </div>
          <button class="btn-quantum btn-quantum-solid" (click)="showGenerate=true">
            <span class="material-icons">receipt_long</span> Generate Invoice
          </button>
        </div>

        <!-- Revenue stats -->
        <div class="stats-row">
          <div class="revenue-stat glass-card" *ngFor="let s of revenueStats">
            <div class="icon-box {{s.color}}" style="width:48px;height:48px;margin-bottom:12px"><span class="material-icons">{{s.icon}}</span></div>
            <div class="rs-val" [ngClass]="'neon-text-'+s.color">{{s.value}}</div>
            <div class="rs-label">{{s.label}}</div>
            <div class="rs-change" [class.pos]="s.pos" [class.neg]="!s.pos">
              <span class="material-icons">{{s.pos?'trending_up':'trending_down'}}</span>{{s.change}}
            </div>
          </div>
        </div>

        <!-- Charts -->
        <div class="charts-row">
          <div class="glass-card chart-card">
            <div class="section-title"><span class="material-icons" style="font-size:18px">bar_chart</span>Monthly Revenue</div>
            <canvas #revChart id="billRevChart" style="height:200px"></canvas>
          </div>
          <div class="glass-card chart-card">
            <div class="section-title"><span class="material-icons" style="font-size:18px">pie_chart</span>Revenue by Dept.</div>
            <canvas #deptChart id="billDeptChart" style="height:200px"></canvas>
          </div>
          <div class="glass-card chart-card">
            <div class="section-title"><span class="material-icons" style="font-size:18px">payments</span>Payment Methods</div>
            <canvas #payChart id="billPayChart" style="height:200px"></canvas>
          </div>
        </div>

        <!-- Bills table -->
        <div class="glass-card table-card">
          <div class="section-title"><span class="material-icons" style="font-size:18px">receipt</span>Recent Invoices</div>
          <div style="overflow-x:auto">
            <table class="quantum-table">
              <thead><tr><th>INVOICE</th><th>PATIENT</th><th>DATE</th><th>SERVICES</th><th>INSURANCE</th><th>AMOUNT</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
              <tbody>
                <tr *ngFor="let b of bills">
                  <td><span style="font-family:var(--font-display);font-size:12px;color:var(--neon-green)">{{b.id}}</span></td>
                  <td style="font-weight:600;color:var(--text-primary)">{{b.patient}}</td>
                  <td style="color:var(--text-muted)">{{b.date}}</td>
                  <td style="font-size:12px">{{b.services}}</td>
                  <td>
                    <span class="badge" [ngClass]="b.insured?'badge-green':'badge-blue'">
                      {{b.insured?'Covered':'Self-Pay'}}
                    </span>
                  </td>
                  <td><span class="neon-text-green" style="font-family:var(--font-display);font-size:14px;font-weight:700">{{b.amount}}</span></td>
                  <td><span class="badge" [ngClass]="'badge-'+b.sc">{{b.status}}</span></td>
                  <td>
                    <div style="display:flex;gap:6px">
                      <button class="action-btn blue" title="View"><span class="material-icons">visibility</span></button>
                      <button class="action-btn green" title="Print"><span class="material-icons">print</span></button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Generate Invoice Modal -->
        <div class="modal-overlay" *ngIf="showGenerate" (click)="closeGen($event)">
          <div class="modal-box glass-card" (click)="$event.stopPropagation()" style="max-width:640px">
            <div class="modal-header">
              <div class="icon-box green" style="width:40px;height:40px"><span class="material-icons">receipt_long</span></div>
              <h3 style="font-family:var(--font-display);color:var(--neon-green)">GENERATE INVOICE</h3>
              <button class="close-btn" (click)="showGenerate=false"><span class="material-icons">close</span></button>
            </div>
            <div class="quantum-divider" style="margin:14px 20px"></div>
            <div style="padding:0 20px 20px;display:flex;flex-direction:column;gap:14px">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
                <div class="form-group" style="margin-bottom:0"><label>Patient</label><input type="text" class="quantum-input" [(ngModel)]="inv.patient" placeholder="Patient name"></div>
                <div class="form-group" style="margin-bottom:0"><label>Date</label><input type="date" class="quantum-input" [(ngModel)]="inv.date"></div>
                <div class="form-group" style="margin-bottom:0;grid-column:span 2"><label>Services (comma separated)</label><input type="text" class="quantum-input" [(ngModel)]="inv.services" placeholder="Consultation, Lab Tests, Medication..."></div>
              </div>
              <div class="services-adder">
                <div class="service-row" *ngFor="let s of inv.items; let i=index">
                  <input type="text" class="quantum-input" style="flex:2" [(ngModel)]="s.desc" placeholder="Service description">
                  <input type="number" class="quantum-input" style="flex:1" [(ngModel)]="s.amount" placeholder="Amount" (ngModelChange)="calcTotal()">
                  <button class="action-btn red" (click)="inv.items.splice(i,1);calcTotal()"><span class="material-icons">close</span></button>
                </div>
                <button class="btn-quantum" style="margin-top:8px" (click)="inv.items.push({desc:'',amount:0});calcTotal()">
                  <span class="material-icons">add</span> Add Service
                </button>
              </div>
              <div class="inv-total">
                <span>Insurance:</span>
                <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                  <input type="checkbox" [(ngModel)]="inv.insured" style="accent-color:var(--neon-green)"> Covered by Insurance
                </label>
                <span style="margin-left:auto;font-family:var(--font-display);font-size:1.2rem;color:var(--neon-green)">Total: {{ '$' + inv.total.toFixed(2) }}</span>
              </div>
              <div style="display:flex;gap:10px;justify-content:flex-end">
                <button class="btn-quantum" (click)="showGenerate=false">Cancel</button>
                <button class="btn-quantum btn-quantum-solid" (click)="generateInvoice()">
                  <span class="material-icons">receipt</span> Generate Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      </ng-container>

      <!-- PATIENT VIEW -->
      <ng-container *ngIf="user?.role === 'patient'">
        <div class="page-header">
          <div>
            <h2 class="neon-text-green" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">MY PRESCRIPTIONS & BILLING</h2>
            <p style="color:var(--text-muted);font-size:13px;margin-top:4px">View prescribed medicines and payment status</p>
          </div>
        </div>

        <div class="glass-card table-card" style="margin-top:20px;">
          <div class="section-title"><span class="material-icons" style="font-size:18px">medication</span>Prescription Bills</div>
          <div style="overflow-x:auto">
            <table class="quantum-table">
              <thead><tr><th>DATE</th><th>PRESCRIBED MEDICINE</th><th>AMOUNT</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
              <tbody>
                <tr *ngFor="let pb of patientBills">
                  <td style="color:var(--text-muted)">{{pb.date}}</td>
                  <td style="font-weight:600;color:var(--text-primary)">{{pb.medicine}}</td>
                  <td><span class="neon-text-green" style="font-family:var(--font-display);font-size:14px;font-weight:700">{{pb.amount}}</span></td>
                  <td><span class="badge" [ngClass]="'badge-'+pb.sc">{{pb.status}}</span></td>
                  <td>
                    <button *ngIf="pb.status === 'Pending'" class="btn-quantum btn-quantum-solid" style="padding:4px 12px;font-size:11px">
                      Pay Now
                    </button>
                    <button *ngIf="pb.status === 'Paid'" class="action-btn green" title="Download Receipt" style="width:26px;height:26px">
                      <span class="material-icons" style="font-size:14px">download</span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </ng-container>
    </div>
  `,
  styles: [`
    .billing-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; }
    .stats-row { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:14px; }
    .revenue-stat { padding:20px; text-align:center; }
    .revenue-stat .icon-box { margin:0 auto 12px; }
    .rs-val { font-family:var(--font-display); font-size:1.6rem; font-weight:700; }
    .rs-label { font-family:var(--font-ui); font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted); margin:6px 0; }
    .rs-change { display:flex; align-items:center; gap:4px; justify-content:center; font-family:var(--font-ui); font-size:12px; font-weight:600; }
    .rs-change .material-icons { font-size:14px; }
    .rs-change.pos { color:var(--neon-green); } .rs-change.neg { color:var(--neon-red); }
    .charts-row { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
    .chart-card { padding:18px; }
    .chart-card canvas { display:block; width:100%!important; height:200px!important; }
    .table-card { padding:18px; }
    .action-btn { width:28px; height:28px; border-radius:7px; border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.15s; }
    .action-btn .material-icons { font-size:15px; }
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
    .services-adder { display:flex; flex-direction:column; gap:8px; }
    .service-row { display:flex; gap:10px; align-items:center; }
    .inv-total { display:flex; align-items:center; gap:14px; padding:14px; background:rgba(0,255,136,0.06); border:1px solid rgba(0,255,136,0.15); border-radius:10px; font-family:var(--font-ui); font-size:13px; color:var(--text-secondary); flex-wrap:wrap; }
    @media(max-width:1000px) { .charts-row{grid-template-columns:1fr 1fr;} }
    @media(max-width:700px) { .charts-row{grid-template-columns:1fr;} }
  `]
})
export class BillingComponent implements OnInit, AfterViewInit {
  @ViewChild('revChart') revRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('deptChart') deptRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('payChart') payRef!: ElementRef<HTMLCanvasElement>;

  user: User | null = null;
  showGenerate = false;
  inv: any = { patient:'', date:'', services:'', items:[{desc:'Consultation',amount:150},{desc:'Lab Tests',amount:280}], insured:false, total:430 };

  patientBills = [
    { date: '2026-05-12', medicine: 'Amoxicillin 500mg, Ibuprofen', amount: '$45.00', status: 'Paid', sc: 'green' },
    { date: '2026-05-10', medicine: 'Lisinopril 10mg', amount: '$120.00', status: 'Pending', sc: 'orange' },
    { date: '2026-04-15', medicine: 'Atorvastatin 20mg, Vitamin D', amount: '$85.00', status: 'Paid', sc: 'green' }
  ];

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
  }

  revenueStats = [
    { value:'$1.24M', label:'Monthly Revenue', change:'+15.3%', pos:true, icon:'payments', color:'green' },
    { value:'$328K', label:'Today\'s Revenue', change:'+8.2%', pos:true, icon:'today', color:'blue' },
    { value:'847', label:'Invoices Issued', change:'+22', pos:true, icon:'receipt', color:'cyan' },
    { value:'$89K', label:'Outstanding', change:'+5 bills', pos:false, icon:'pending', color:'orange' },
    { value:'94.2%', label:'Collection Rate', change:'+1.8%', pos:true, icon:'check_circle', color:'green' },
  ];

  bills: any[] = [
    { id:'#INV-8841', patient:'Robert Hawkins', date:'2026-05-12', services:'ICU, Lab, Medication', insured:true, amount:'$4,280', status:'Paid', sc:'green' },
    { id:'#INV-8840', patient:'Lisa Chambers', date:'2026-05-12', services:'Emergency, X-Ray', insured:false, amount:'$1,850', status:'Pending', sc:'orange' },
    { id:'#INV-8839', patient:'James Morrison', date:'2026-05-12', services:'Surgery, Anesthesia', insured:true, amount:'$8,900', status:'Paid', sc:'green' },
    { id:'#INV-8838', patient:'Ana Rodriguez', date:'2026-05-11', services:'General Ward, Medication', insured:false, amount:'$920', status:'Partial', sc:'blue' },
    { id:'#INV-8837', patient:'Michael Torres', date:'2026-05-11', services:'Cardiology, ECG, Medication', insured:true, amount:'$3,450', status:'Paid', sc:'green' },
    { id:'#INV-8836', patient:'David Kang', date:'2026-05-10', services:'ICU, CT Scan, Blood Work', insured:true, amount:'$12,600', status:'Pending', sc:'orange' },
  ];

  calcTotal(): void { this.inv.total = this.inv.items.reduce((s: number, i: any) => s + Number(i.amount || 0), 0); }

  generateInvoice(): void {
    const id = '#INV-' + (8842 + this.bills.length);
    this.bills.unshift({
      id, patient: this.inv.patient || 'Unknown', date: this.inv.date || new Date().toISOString().split('T')[0],
      services: this.inv.items.map((i: any) => i.desc).join(', '),
      insured: this.inv.insured,
      amount: '$' + this.inv.total.toFixed(2),
      status: 'Pending', sc: 'orange'
    });
    this.showGenerate = false;
    this.inv = { patient:'', date:'', services:'', items:[{desc:'Consultation',amount:150}], insured:false, total:150 };
  }

  closeGen(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showGenerate = false;
  }

  ngAfterViewInit(): void {
    if (this.user?.role !== 'patient') {
      setTimeout(() => { this.buildRevChart(); this.buildDeptChart(); this.buildPayChart(); }, 200);
    }
  }

  private grid = { color:'rgba(0,212,255,0.07)', drawBorder:false };
  private ticks = { color:'rgba(168,210,255,0.6)', font:{ family:"'Rajdhani',sans-serif", size:11 } };

  buildRevChart(): void {
    const C = (window as any).Chart; if (!C) return;
    new C(this.revRef.nativeElement, {
      type:'bar',
      data:{ labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets:[{ label:'Revenue', data:[820,940,880,1050,1120,980,1200,1150,1300,1240,1380,1420],
          backgroundColor:'rgba(0,255,136,0.4)', borderColor:'#00ff88', borderWidth:1, borderRadius:4 }]
      },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
        scales:{ x:{grid:this.grid,ticks:this.ticks}, y:{grid:this.grid,ticks:this.ticks} } }
    });
  }

  buildDeptChart(): void {
    const C = (window as any).Chart; if (!C) return;
    new C(this.deptRef.nativeElement, {
      type:'doughnut',
      data:{ labels:['Surgery','ICU','Emergency','Cardiology','General'],
        datasets:[{ data:[35,25,18,14,8],
          backgroundColor:['rgba(155,89,255,0.7)','rgba(255,51,102,0.7)','rgba(255,140,0,0.7)','rgba(0,212,255,0.7)','rgba(0,255,136,0.7)'],
          borderColor:['#9b59ff','#ff3366','#ff8c00','#00d4ff','#00ff88'], borderWidth:1.5 }]
      },
      options:{ responsive:true, maintainAspectRatio:false, cutout:'65%',
        plugins:{ legend:{ labels:{ color:'rgba(168,210,255,0.7)', font:{size:10} } } } }
    });
  }

  buildPayChart(): void {
    const C = (window as any).Chart; if (!C) return;
    new C(this.payRef.nativeElement, {
      type:'pie',
      data:{ labels:['Insurance','Cash','Card','Online'],
        datasets:[{ data:[58,18,16,8],
          backgroundColor:['rgba(0,255,136,0.7)','rgba(0,212,255,0.7)','rgba(155,89,255,0.7)','rgba(255,140,0,0.7)'],
          borderColor:['#00ff88','#00d4ff','#9b59ff','#ff8c00'], borderWidth:1.5 }]
      },
      options:{ responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ labels:{ color:'rgba(168,210,255,0.7)', font:{size:10} } } } }
    });
  }
}
