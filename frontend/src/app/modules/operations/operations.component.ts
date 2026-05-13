import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-operations',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="operations-page animate-fadeInUp">
      <div class="page-header">
        <div>
          <h2 class="neon-text-red" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">HOSPITAL OPERATIONS</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">Central command for Emergency, Blood Bank, ICU, and Ambulance</p>
        </div>
      </div>

      <div class="operations-grid">
        <!-- Emergency Ward -->
        <div class="glass-card module-card">
          <div class="module-header">
            <div class="icon-box red"><span class="material-icons">local_hospital</span></div>
            <h3 style="color:var(--neon-red)">Emergency Ward</h3>
          </div>
          <div class="module-stats">
            <div class="stat-item">
              <span class="stat-value">12</span>
              <span class="stat-label">Active Cases</span>
            </div>
            <div class="stat-item">
              <span class="stat-value text-red">3</span>
              <span class="stat-label">Critical</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">8</span>
              <span class="stat-label">Available Beds</span>
            </div>
          </div>
          <button class="btn-quantum mt-10">Manage Ward</button>
        </div>

        <!-- Blood Bank -->
        <div class="glass-card module-card">
          <div class="module-header">
            <div class="icon-box red"><span class="material-icons">bloodtype</span></div>
            <h3 style="color:var(--neon-red)">Blood Bank</h3>
          </div>
          <div class="blood-inventory">
            <div class="blood-type"><span>O+</span><div class="bar-container"><div class="bar fill-high" style="width: 80%"></div></div></div>
            <div class="blood-type"><span>O-</span><div class="bar-container"><div class="bar fill-low" style="width: 20%"></div></div></div>
            <div class="blood-type"><span>A+</span><div class="bar-container"><div class="bar fill-med" style="width: 60%"></div></div></div>
            <div class="blood-type"><span>AB-</span><div class="bar-container"><div class="bar fill-crit" style="width: 10%"></div></div></div>
          </div>
          <button class="btn-quantum mt-10">View Inventory</button>
        </div>

        <!-- Ambulance Tracking -->
        <div class="glass-card module-card">
          <div class="module-header">
            <div class="icon-box orange"><span class="material-icons">airport_shuttle</span></div>
            <h3 style="color:var(--neon-orange)">Ambulance Fleet</h3>
          </div>
          <div class="module-stats">
            <div class="stat-item">
              <span class="stat-value text-orange">4</span>
              <span class="stat-label">En Route</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">6</span>
              <span class="stat-label">Standby</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">2</span>
              <span class="stat-label">Maintenance</span>
            </div>
          </div>
          <button class="btn-quantum mt-10">Track Fleet</button>
        </div>

        <!-- ICU Management -->
        <div class="glass-card module-card">
          <div class="module-header">
            <div class="icon-box purple"><span class="material-icons">monitor_heart</span></div>
            <h3 style="color:var(--neon-purple)">ICU Management</h3>
          </div>
          <div class="module-stats">
            <div class="stat-item">
              <span class="stat-value">18</span>
              <span class="stat-label">Occupied Beds</span>
            </div>
            <div class="stat-item">
              <span class="stat-value text-red">2</span>
              <span class="stat-label">Available</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">5</span>
              <span class="stat-label">Ventilators In Use</span>
            </div>
          </div>
          <button class="btn-quantum mt-10">ICU Dashboard</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .operations-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; }
    .operations-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:18px; }
    .module-card { padding:20px; display:flex; flex-direction:column; }
    .module-header { display:flex; align-items:center; gap:14px; margin-bottom:20px; }
    .module-header h3 { font-family:var(--font-display); font-size:1.1rem; }
    .module-stats { display:flex; justify-content:space-between; margin-bottom:15px; flex:1; }
    .stat-item { display:flex; flex-direction:column; align-items:center; text-align:center; }
    .stat-value { font-family:var(--font-display); font-size:1.8rem; font-weight:700; color:var(--text-primary); }
    .stat-label { font-size:11px; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em; margin-top:4px; }
    .text-red { color:var(--neon-red); text-shadow:0 0 10px rgba(255,51,102,0.4); }
    .text-orange { color:var(--neon-orange); text-shadow:0 0 10px rgba(255,140,0,0.4); }
    .blood-inventory { display:flex; flex-direction:column; gap:12px; flex:1; }
    .blood-type { display:flex; align-items:center; gap:10px; font-family:var(--font-display); font-size:13px; font-weight:600; color:var(--text-primary); }
    .blood-type span { width:35px; text-align:right; }
    .bar-container { flex:1; height:8px; background:rgba(255,255,255,0.05); border-radius:4px; overflow:hidden; }
    .bar { height:100%; border-radius:4px; }
    .fill-high { background:var(--gradient-green); box-shadow:0 0 8px var(--neon-green); }
    .fill-med { background:var(--gradient-blue); box-shadow:0 0 8px var(--neon-blue); }
    .fill-low { background:var(--gradient-orange); box-shadow:0 0 8px var(--neon-orange); }
    .fill-crit { background:var(--gradient-red); box-shadow:0 0 8px var(--neon-red); }
    .mt-10 { margin-top: auto; }
  `]
})
export class OperationsComponent {}
