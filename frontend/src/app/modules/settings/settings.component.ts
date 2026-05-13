import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="settings-page animate-fadeInUp">
      <div class="page-header">
        <div>
          <h2 class="neon-text-purple" style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:0.08em">SYSTEM SETTINGS</h2>
          <p style="color:var(--text-muted);font-size:13px;margin-top:4px">Configure hospital parameters and system preferences</p>
        </div>
      </div>

      <div class="settings-grid">
        <div class="settings-sidebar">
          <ul class="settings-nav">
            <li class="active"><span class="material-icons">business</span> General Settings</li>
            <li><span class="material-icons">account_tree</span> Departments</li>
            <li><span class="material-icons">security</span> Roles & Permissions</li>
            <li><span class="material-icons">notifications</span> Notification Rules</li>
            <li><span class="material-icons">palette</span> Appearance</li>
          </ul>
        </div>

        <div class="settings-content glass-card">
          <div class="section-title"><span class="material-icons" style="font-size:18px">business</span>Hospital Profile</div>
          
          <div class="form-grid">
            <div class="form-group">
              <label>Hospital Name</label>
              <input type="text" class="quantum-input" value="Quantum Medical Center">
            </div>
            <div class="form-group">
              <label>Registration Number</label>
              <input type="text" class="quantum-input" value="QMC-2026-90812">
            </div>
            <div class="form-group" style="grid-column: span 2">
              <label>Address</label>
              <input type="text" class="quantum-input" value="1010 Neon Avenue, Cyber District">
            </div>
            <div class="form-group">
              <label>Contact Email</label>
              <input type="email" class="quantum-input" value="admin@quantumhealth.os">
            </div>
            <div class="form-group">
              <label>Emergency Helpline</label>
              <input type="text" class="quantum-input" value="+1 (555) 911-0000">
            </div>
          </div>

          <div class="quantum-divider" style="margin: 24px 0"></div>

          <div class="section-title"><span class="material-icons" style="font-size:18px">settings</span>System Preferences</div>
          
          <div class="form-grid">
            <div class="form-group">
              <label>Timezone</label>
              <select class="quantum-select">
                <option selected>UTC-05:00 (Eastern Time)</option>
                <option>UTC+00:00 (GMT)</option>
              </select>
            </div>
            <div class="form-group">
              <label>Currency</label>
              <select class="quantum-select">
                <option selected>USD ($)</option>
                <option>EUR (€)</option>
                <option>Credits (Cr)</option>
              </select>
            </div>
            <div class="form-group" style="grid-column: span 2; display:flex; align-items:center; gap:10px">
              <input type="checkbox" checked id="autoBackup">
              <label for="autoBackup" style="margin:0; font-size:14px">Enable Automated Daily Backups</label>
            </div>
          </div>

          <div style="display:flex; justify-content:flex-end; margin-top:24px">
            <button class="btn-quantum btn-quantum-solid" style="background:var(--gradient-purple);border:none;color:#fff">
              <span class="material-icons">save</span> Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-page { display:flex; flex-direction:column; gap:18px; }
    .page-header { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom: 10px; }
    .settings-grid { display:grid; grid-template-columns: 240px 1fr; gap: 24px; align-items: start; }
    .settings-nav { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; }
    .settings-nav li { display:flex; align-items:center; gap:10px; padding:12px 16px; border-radius:10px; color:var(--text-secondary); font-family:var(--font-ui); font-size:14px; cursor:pointer; transition:all 0.2s; border:1px solid transparent; }
    .settings-nav li .material-icons { font-size:18px; }
    .settings-nav li:hover { background:rgba(255,255,255,0.03); color:var(--text-primary); }
    .settings-nav li.active { background:rgba(155,89,255,0.1); color:var(--neon-purple); border-color:rgba(155,89,255,0.2); box-shadow:0 0 15px rgba(155,89,255,0.1); }
    .settings-content { padding: 24px; }
    .form-grid { display:grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    
    @media (max-width: 768px) {
      .settings-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class SettingsComponent {}
