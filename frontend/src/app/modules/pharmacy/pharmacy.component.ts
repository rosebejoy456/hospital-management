import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pharmacy-page animate-fadeInUp">
      <div class="page-header">
        <div>
          <h2 class="neon-text-orange" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">PHARMACY MODULE</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">{{medicines.length}} medicines in inventory</p>
        </div>
        <div style="display:flex;gap:10px">
          <button class="btn-quantum" style="border-color:var(--neon-orange);color:var(--neon-orange)" (click)="showLowStock()">
            <span class="material-icons">warning</span> Low Stock ({{lowStockCount}})
          </button>
          <button class="btn-quantum btn-quantum-solid" style="background:linear-gradient(135deg,rgba(255,140,0,0.3),rgba(255,80,0,0.15));border-color:var(--neon-orange);color:var(--neon-orange)" (click)="showAdd=true">
            <span class="material-icons">add</span> Add Medicine
          </button>
        </div>
      </div>

      <!-- Stats -->
      <div class="stats-row">
        <div class="mini-stat glass-card" *ngFor="let s of pharmStats">
          <div class="mini-stat-val" [ngClass]="'neon-text-'+s.color">{{s.value}}</div>
          <div class="mini-stat-label">{{s.label}}</div>
        </div>
      </div>

      <!-- Search -->
      <div class="glass-card filter-bar">
        <div style="position:relative;flex:1">
          <span class="material-icons search-icon">search</span>
          <input type="text" class="quantum-input" style="padding-left:40px" placeholder="Search medicines..." [(ngModel)]="searchQuery" (ngModelChange)="filterMeds()">
        </div>
        <select class="quantum-select" style="width:180px" [(ngModel)]="filterCat" (ngModelChange)="filterMeds()">
          <option value="">All Categories</option>
          <option>Analgesic</option><option>Antibiotic</option><option>Antihypertensive</option>
          <option>Cardiac</option><option>Antidiabetic</option><option>Anticoagulant</option>
        </select>
      </div>

      <!-- Medicine grid -->
      <div class="medicine-grid">
        <div class="med-card glass-card" *ngFor="let m of filteredMeds" [class.low-stock]="m.stock < m.threshold">
          <div class="med-header">
            <div class="med-icon icon-box" [ngClass]="m.stock < m.threshold ? 'red' : 'orange'">
              <span class="material-icons">medication</span>
            </div>
            <div class="med-stock-badge">
              <span *ngIf="m.stock < m.threshold" class="badge badge-red">
                <span class="pulse-dot red" style="width:5px;height:5px;margin-right:4px"></span>LOW STOCK
              </span>
              <span *ngIf="m.stock >= m.threshold" class="badge badge-green">IN STOCK</span>
            </div>
          </div>
          <div class="med-name">{{m.name}}</div>
          <div class="med-category badge badge-orange" style="margin:6px 0;font-size:10px">{{m.category}}</div>
          <div class="med-details">
            <div class="med-detail-row"><span>Dosage:</span><span>{{m.dosage}}</span></div>
            <div class="med-detail-row"><span>Stock:</span><span [ngClass]="m.stock < m.threshold ? 'neon-text-red' : 'neon-text-green'" style="font-family:var(--font-display);font-size:1rem;font-weight:700">{{m.stock}}</span></div>
            <div class="med-detail-row"><span>Threshold:</span><span>{{m.threshold}}</span></div>
            <div class="med-detail-row"><span>Supplier:</span><span>{{m.supplier}}</span></div>
            <div class="med-detail-row"><span>Expires:</span><span>{{m.expiry}}</span></div>
          </div>
          <div class="progress-bar-track" style="margin-top:10px">
            <div class="progress-bar-fill" [style.width.%]="(m.stock/m.maxStock)*100"
              [style.background]="m.stock < m.threshold ? 'var(--neon-red)' : m.stock < m.threshold*2 ? 'var(--neon-orange)' : 'var(--neon-green)'"></div>
          </div>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn-quantum" style="flex:1;justify-content:center;padding:7px;font-size:12px" (click)="restock(m)">
              <span class="material-icons" style="font-size:14px">add</span>Restock
            </button>
            <button class="action-btn red" (click)="deleteMed(m)"><span class="material-icons">delete</span></button>
          </div>
        </div>
      </div>

      <!-- Add Medicine Modal -->
      <div class="modal-overlay" *ngIf="showAdd" (click)="closeAdd($event)">
        <div class="modal-box glass-card" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div class="icon-box orange" style="width:40px;height:40px"><span class="material-icons">medication</span></div>
            <h3 style="font-family:var(--font-display);color:var(--neon-orange)">ADD MEDICINE</h3>
            <button class="close-btn" (click)="showAdd=false"><span class="material-icons">close</span></button>
          </div>
          <div style="margin:0 20px;height:1px;background:linear-gradient(90deg,transparent,var(--neon-orange),transparent);opacity:0.3;margin-bottom:16px"></div>
          <form (ngSubmit)="addMedicine()" style="padding:0 20px 20px;display:flex;flex-direction:column;gap:14px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
              <div class="form-group" style="margin-bottom:0"><label>Medicine Name</label><input type="text" class="quantum-input" [(ngModel)]="newMed.name" name="mn" placeholder="Drug name" required></div>
              <div class="form-group" style="margin-bottom:0"><label>Category</label>
                <select class="quantum-select" [(ngModel)]="newMed.category" name="mc">
                  <option>Analgesic</option><option>Antibiotic</option><option>Antihypertensive</option><option>Cardiac</option><option>Antidiabetic</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0"><label>Dosage</label><input type="text" class="quantum-input" [(ngModel)]="newMed.dosage" name="md" placeholder="e.g. 500mg"></div>
              <div class="form-group" style="margin-bottom:0"><label>Initial Stock</label><input type="number" class="quantum-input" [(ngModel)]="newMed.stock" name="ms" placeholder="Units"></div>
              <div class="form-group" style="margin-bottom:0"><label>Low Stock Threshold</label><input type="number" class="quantum-input" [(ngModel)]="newMed.threshold" name="mt" placeholder="Min units"></div>
              <div class="form-group" style="margin-bottom:0"><label>Expiry Date</label><input type="date" class="quantum-input" [(ngModel)]="newMed.expiry" name="me"></div>
              <div class="form-group" style="margin-bottom:0;grid-column:span 2"><label>Supplier</label><input type="text" class="quantum-input" [(ngModel)]="newMed.supplier" name="msup" placeholder="Supplier name"></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:flex-end">
              <button type="button" class="btn-quantum" (click)="showAdd=false">Cancel</button>
              <button type="submit" class="btn-quantum btn-quantum-solid" style="background:linear-gradient(135deg,rgba(255,140,0,0.4),rgba(255,80,0,0.2));border-color:var(--neon-orange);color:var(--neon-orange)">
                <span class="material-icons">add</span> Add Medicine
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pharmacy-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:10px; }
    .stats-row { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:12px; }
    .mini-stat { padding:14px 18px; text-align:center; }
    .mini-stat-val { font-family:var(--font-display); font-size:1.6rem; font-weight:700; }
    .mini-stat-label { font-family:var(--font-ui); font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-muted); margin-top:4px; }
    .filter-bar { padding:14px 18px; display:flex; gap:12px; align-items:center; flex-wrap:wrap; }
    .filter-bar .search-icon { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:var(--text-muted); font-size:18px; }
    .medicine-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:14px; }
    .med-card { padding:18px; }
    .med-card.low-stock { border-color:rgba(255,51,102,0.3); }
    .med-card.low-stock:hover { box-shadow:0 0 20px rgba(255,51,102,0.2); }
    .med-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; }
    .med-icon { width:42px; height:42px; }
    .med-icon .material-icons { font-size:20px; }
    .med-name { font-family:var(--font-ui); font-size:15px; font-weight:700; color:var(--text-primary); }
    .med-details { display:flex; flex-direction:column; gap:6px; margin-top:8px; }
    .med-detail-row { display:flex; justify-content:space-between; font-size:12px; }
    .med-detail-row span:first-child { color:var(--text-muted); font-family:var(--font-ui); }
    .med-detail-row span:last-child { color:var(--text-secondary); font-weight:500; }
    .action-btn { width:30px; height:30px; border-radius:8px; border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.15s; }
    .action-btn .material-icons { font-size:16px; }
    .action-btn.red { background:rgba(255,51,102,0.1); color:var(--neon-red); }
    .action-btn.red:hover { background:rgba(255,51,102,0.25); }
    .modal-header { display:flex; align-items:center; gap:14px; padding:20px 20px 0; }
    .close-btn { margin-left:auto; background:rgba(255,51,102,0.1); border:1px solid rgba(255,51,102,0.2); border-radius:8px; color:var(--neon-red); cursor:pointer; width:32px; height:32px; display:flex; align-items:center; justify-content:center; transition:all 0.15s; }
    .close-btn:hover { background:rgba(255,51,102,0.25); }
    .close-btn .material-icons { font-size:18px; }
    @media(max-width:600px) { .medicine-grid{grid-template-columns:1fr 1fr;} }
  `]
})
export class PharmacyComponent {
  searchQuery = '';
  filterCat = '';
  showAdd = false;
  newMed: any = { name:'', category:'Analgesic', dosage:'', stock:0, threshold:0, expiry:'', supplier:'' };

  pharmStats = [
    { value:'847', label:'Total Medicines', color:'orange' },
    { value:'23', label:'Low Stock', color:'red' },
    { value:'1,204', label:'Dispensed Today', color:'blue' },
    { value:'156', label:'Prescriptions', color:'cyan' },
    { value:'$28K', label:'Inventory Value', color:'green' },
  ];

  medicines: any[] = [
    { id:1, name:'Paracetamol 500mg', category:'Analgesic', dosage:'500mg', stock:2400, threshold:200, maxStock:3000, supplier:'MedPharm Ltd', expiry:'2027-03-15' },
    { id:2, name:'Amoxicillin 250mg', category:'Antibiotic', dosage:'250mg', stock:45, threshold:100, maxStock:1000, supplier:'BioHealth', expiry:'2026-11-20' },
    { id:3, name:'Metformin 500mg', category:'Antidiabetic', dosage:'500mg', stock:890, threshold:150, maxStock:1200, supplier:'DiaCare', expiry:'2027-06-10' },
    { id:4, name:'Amlodipine 5mg', category:'Antihypertensive', dosage:'5mg', stock:32, threshold:80, maxStock:500, supplier:'CardioMed', expiry:'2026-09-30' },
    { id:5, name:'Aspirin 75mg', category:'Cardiac', dosage:'75mg', stock:1800, threshold:300, maxStock:2000, supplier:'HeartCare', expiry:'2028-01-15' },
    { id:6, name:'Warfarin 5mg', category:'Anticoagulant', dosage:'5mg', stock:12, threshold:50, maxStock:200, supplier:'BloodMed', expiry:'2026-07-22' },
    { id:7, name:'Ibuprofen 400mg', category:'Analgesic', dosage:'400mg', stock:1100, threshold:200, maxStock:1500, supplier:'MedPharm Ltd', expiry:'2027-05-18' },
    { id:8, name:'Omeprazole 20mg', category:'Antidiabetic', dosage:'20mg', stock:560, threshold:100, maxStock:800, supplier:'GastroCare', expiry:'2026-12-01' },
  ];

  filteredMeds: any[] = [...this.medicines];

  get lowStockCount(): number { return this.medicines.filter(m => m.stock < m.threshold).length; }

  filterMeds(): void {
    this.filteredMeds = this.medicines.filter(m => {
      const ms = !this.searchQuery || m.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      const mc = !this.filterCat || m.category === this.filterCat;
      return ms && mc;
    });
  }

  showLowStock(): void { this.filterCat = ''; this.searchQuery = ''; this.filteredMeds = this.medicines.filter(m => m.stock < m.threshold); }

  restock(m: any): void { m.stock = m.maxStock; this.filterMeds(); }

  deleteMed(m: any): void {
    this.medicines = this.medicines.filter(x => x.id !== m.id);
    this.filteredMeds = this.filteredMeds.filter(x => x.id !== m.id);
  }

  addMedicine(): void {
    this.medicines.unshift({ ...this.newMed, id: Date.now(), maxStock: this.newMed.stock * 2 });
    this.filteredMeds = [...this.medicines];
    this.showAdd = false;
    this.newMed = { name:'', category:'Analgesic', dosage:'', stock:0, threshold:0, expiry:'', supplier:'' };
  }

  closeAdd(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showAdd = false;
  }
}
