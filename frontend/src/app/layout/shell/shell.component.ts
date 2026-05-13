import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService, User } from '../../core/services/auth.service';
import { NotificationsPanelComponent } from '../../shared/notifications-panel/notifications-panel.component';
import { AiAssistantComponent } from '../../shared/ai-assistant/ai-assistant.component';

interface NavItem {
  id: string;
  icon: string;
  label: string;
  route: string;
  badge?: number;
  color?: string;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, NotificationsPanelComponent, AiAssistantComponent],
  template: `
    <div class="shell-layout" [class.sidebar-collapsed]="sidebarCollapsed">
      <div class="grid-bg"></div>

      <!-- SIDEBAR -->
      <aside class="sidebar glass-card" [class.collapsed]="sidebarCollapsed">
        <div class="sidebar-header">
          <div class="sidebar-logo">
            <div class="sidebar-logo-icon">
              <span class="material-icons">local_hospital</span>
            </div>
            <div class="sidebar-logo-text" *ngIf="!sidebarCollapsed">
              <div class="sidebar-logo-title neon-text-blue">QHOS</div>
              <div class="sidebar-logo-sub">Quantum Health OS</div>
            </div>
          </div>
          <button class="collapse-btn" (click)="toggleSidebar()" [title]="sidebarCollapsed ? 'Expand' : 'Collapse'">
            <span class="material-icons">{{ sidebarCollapsed ? 'chevron_right' : 'chevron_left' }}</span>
          </button>
        </div>

        <!-- User info -->
        <div class="sidebar-user" *ngIf="!sidebarCollapsed">
          <div class="user-avatar">
            <span class="material-icons">account_circle</span>
            <div class="user-online-dot"></div>
          </div>
          <div class="user-info">
            <div class="user-name">{{ currentUser?.name }}</div>
            <div class="user-role badge badge-blue">{{ currentUser?.role | uppercase }}</div>
          </div>
        </div>

        <div class="sidebar-user-mini" *ngIf="sidebarCollapsed">
          <div class="user-avatar">
            <span class="material-icons">account_circle</span>
            <div class="user-online-dot"></div>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="sidebar-nav">
          <div class="nav-label" *ngIf="!sidebarCollapsed">MAIN MODULES</div>
          <a
            *ngFor="let item of navItems"
            [routerLink]="item.route"
            routerLinkActive="active"
            class="nav-item tooltip-container"
            [id]="'nav-' + item.id"
          >
            <div class="nav-icon icon-box" [ngClass]="item.color || 'blue'">
              <span class="material-icons">{{ item.icon }}</span>
            </div>
            <span class="nav-label-text" *ngIf="!sidebarCollapsed">{{ item.label }}</span>
            <span class="nav-badge notif-badge" *ngIf="item.badge && !sidebarCollapsed">{{ item.badge }}</span>
            <!-- Tooltip when collapsed -->
            <div class="tooltip-text" *ngIf="sidebarCollapsed">{{ item.label }}</div>
          </a>
        </nav>

        <!-- Bottom actions -->
        <div class="sidebar-bottom">
          <button class="nav-item" (click)="showNotifications = !showNotifications" id="btn-notifications">
            <div class="nav-icon icon-box blue" style="position:relative">
              <span class="material-icons">notifications</span>
              <span class="notif-badge" style="top:-6px;right:-6px;position:absolute;font-size:9px;min-width:16px;height:16px;">{{ notifCount }}</span>
            </div>
            <span class="nav-label-text" *ngIf="!sidebarCollapsed">Notifications</span>
          </button>
          <button class="nav-item" (click)="showAI = !showAI" id="btn-ai-assistant">
            <div class="nav-icon icon-box purple">
              <span class="material-icons">smart_toy</span>
            </div>
            <span class="nav-label-text" *ngIf="!sidebarCollapsed">AI Assistant</span>
          </button>
          <button class="nav-item logout-btn" (click)="logout()" id="btn-logout">
            <div class="nav-icon icon-box red">
              <span class="material-icons">logout</span>
            </div>
            <span class="nav-label-text" *ngIf="!sidebarCollapsed">Logout</span>
          </button>
        </div>

        <!-- Live status indicator -->
        <div class="sidebar-status" *ngIf="!sidebarCollapsed">
          <div class="status-line">
            <span class="pulse-dot green"></span>
            <span>System Operational</span>
          </div>
          <div class="status-time">{{ currentTime }}</div>
        </div>
      </aside>

      <!-- TOPBAR -->
      <header class="topbar glass-card">
        <div class="topbar-left">
          <h2 class="page-title neon-text-blue">{{ pageTitle }}</h2>
          <div class="breadcrumb">
            <span>QHOS</span>
            <span class="material-icons" style="font-size:14px">chevron_right</span>
            <span>{{ pageTitle }}</span>
          </div>
        </div>
        <div class="topbar-right">
          <!-- Emergency alert ticker -->
          <div class="emergency-ticker" *ngIf="emergencyAlert">
            <span class="pulse-dot red"></span>
            <span class="ticker-text">EMERGENCY: {{ emergencyAlert }}</span>
          </div>
          <!-- System stats -->
          <div class="topbar-stat">
            <span class="material-icons" style="color:var(--neon-green);font-size:16px">favorite</span>
            <span>{{ systemLoad }}% Load</span>
          </div>
          <div class="topbar-stat">
            <span class="material-icons" style="color:var(--neon-blue);font-size:16px">people</span>
            <span>{{ onlineUsers }} Online</span>
          </div>
        </div>
      </header>

      <!-- MAIN CONTENT -->
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <!-- Notifications panel -->
      <app-notifications-panel
        *ngIf="showNotifications"
        (close)="showNotifications = false"
      ></app-notifications-panel>

      <!-- AI Assistant -->
      <app-ai-assistant
        *ngIf="showAI"
        (close)="showAI = false"
      ></app-ai-assistant>
    </div>
  `,
  styles: [`
    .shell-layout {
      display: grid;
      grid-template-columns: var(--sidebar-width) 1fr;
      grid-template-rows: var(--topbar-height) 1fr;
      grid-template-areas: "sidebar topbar" "sidebar content";
      min-height: 100vh;
      position: relative;
      transition: grid-template-columns var(--transition-med);
    }

    .shell-layout.sidebar-collapsed {
      grid-template-columns: var(--sidebar-collapsed) 1fr;
    }

    /* Sidebar */
    .sidebar {
      grid-area: sidebar;
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0; bottom: 0;
      width: var(--sidebar-width);
      border-radius: 0;
      border-left: none;
      border-top: none;
      border-bottom: none;
      border-right: 1px solid var(--border-glass);
      z-index: 100;
      transition: width var(--transition-med);
      overflow: hidden;
    }

    .sidebar.collapsed {
      width: var(--sidebar-collapsed);
    }

    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 14px;
      border-bottom: 1px solid var(--border-glass);
      flex-shrink: 0;
    }

    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      overflow: hidden;
    }

    .sidebar-logo-icon {
      width: 36px; height: 36px;
      border-radius: 10px;
      background: linear-gradient(135deg, rgba(0,212,255,0.3), rgba(155,89,255,0.2));
      border: 1px solid rgba(0,212,255,0.3);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      box-shadow: var(--shadow-glow-blue);
    }

    .sidebar-logo-icon .material-icons { color: var(--neon-blue); font-size: 20px; }

    .sidebar-logo-title {
      font-family: var(--font-display);
      font-size: 14px;
      font-weight: 800;
      letter-spacing: 0.1em;
      white-space: nowrap;
    }

    .sidebar-logo-sub {
      font-family: var(--font-ui);
      font-size: 10px;
      color: var(--text-muted);
      letter-spacing: 0.05em;
      white-space: nowrap;
    }

    .collapse-btn {
      background: rgba(0,212,255,0.08);
      border: 1px solid rgba(0,212,255,0.15);
      border-radius: 8px;
      color: var(--text-muted);
      cursor: pointer;
      width: 28px; height: 28px;
      display: flex; align-items: center; justify-content: center;
      transition: all var(--transition-fast);
      flex-shrink: 0;
    }

    .collapse-btn:hover { color: var(--neon-blue); border-color: var(--neon-blue); }
    .collapse-btn .material-icons { font-size: 18px; }

    /* User section */
    .sidebar-user, .sidebar-user-mini {
      padding: 14px;
      border-bottom: 1px solid var(--border-glass);
      flex-shrink: 0;
    }

    .sidebar-user {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .sidebar-user-mini {
      display: flex;
      justify-content: center;
    }

    .user-avatar {
      position: relative;
      flex-shrink: 0;
    }

    .user-avatar .material-icons { font-size: 36px; color: var(--neon-blue); }

    .user-online-dot {
      position: absolute;
      bottom: 2px; right: 2px;
      width: 9px; height: 9px;
      border-radius: 50%;
      background: var(--neon-green);
      border: 2px solid var(--bg-primary);
      box-shadow: 0 0 6px var(--neon-green);
    }

    .user-info { overflow: hidden; }

    .user-name {
      font-family: var(--font-ui);
      font-size: 14px;
      font-weight: 600;
      color: var(--text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-role { margin-top: 4px; font-size: 10px; }

    /* Nav */
    .sidebar-nav {
      flex: 1;
      padding: 12px 10px;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .nav-label {
      font-family: var(--font-ui);
      font-size: 10px;
      letter-spacing: 0.15em;
      color: var(--text-muted);
      padding: 0 8px;
      margin-bottom: 8px;
      margin-top: 4px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px;
      border-radius: var(--radius-md);
      text-decoration: none;
      color: var(--text-secondary);
      font-family: var(--font-ui);
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.03em;
      cursor: pointer;
      background: none;
      border: none;
      width: 100%;
      transition: all var(--transition-fast);
      margin-bottom: 4px;
      position: relative;
      white-space: nowrap;
    }

    .nav-item:hover, .nav-item.active {
      background: rgba(0, 212, 255, 0.08);
      color: var(--text-primary);
    }

    .nav-item.active {
      border-right: 2px solid var(--neon-blue);
    }

    .nav-item.active .nav-icon {
      box-shadow: 0 0 12px rgba(0,212,255,0.4);
    }

    .nav-item .nav-icon { flex-shrink: 0; }
    .nav-item .nav-icon .material-icons { font-size: 20px; }

    .nav-label-text { flex: 1; }

    .nav-badge {
      position: static !important;
      width: auto;
      min-width: 18px;
    }

    .logout-btn:hover { color: var(--neon-red); }
    .logout-btn:hover .nav-icon { background: rgba(255,51,102,0.15); }

    /* Sidebar bottom */
    .sidebar-bottom {
      padding: 8px 10px;
      border-top: 1px solid var(--border-glass);
      flex-shrink: 0;
    }

    /* Sidebar status */
    .sidebar-status {
      padding: 10px 14px;
      border-top: 1px solid var(--border-glass);
      flex-shrink: 0;
    }

    .status-line {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-ui);
      font-size: 11px;
      color: var(--text-muted);
      margin-bottom: 4px;
    }

    .status-time {
      font-family: var(--font-display);
      font-size: 11px;
      color: var(--neon-blue);
      letter-spacing: 0.08em;
    }

    /* Topbar */
    .topbar {
      grid-area: topbar;
      position: fixed;
      top: 0;
      left: var(--sidebar-width);
      right: 0;
      height: var(--topbar-height);
      border-radius: 0;
      border-top: none;
      border-right: none;
      border-left: none;
      border-bottom: 1px solid var(--border-glass);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      z-index: 50;
      transition: left var(--transition-med);
    }

    .shell-layout.sidebar-collapsed .topbar {
      left: var(--sidebar-collapsed);
    }

    .topbar-left { display: flex; flex-direction: column; }

    .page-title {
      font-family: var(--font-display);
      font-size: 1rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      line-height: 1.2;
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 4px;
      font-family: var(--font-ui);
      font-size: 11px;
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    .topbar-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .emergency-ticker {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      background: rgba(255,51,102,0.1);
      border: 1px solid rgba(255,51,102,0.3);
      border-radius: 20px;
      font-family: var(--font-ui);
      font-size: 12px;
      font-weight: 600;
      color: var(--neon-red);
      letter-spacing: 0.05em;
      animation: pulse-glow 2s infinite;
    }

    .topbar-stat {
      display: flex;
      align-items: center;
      gap: 6px;
      font-family: var(--font-ui);
      font-size: 12px;
      color: var(--text-secondary);
      letter-spacing: 0.05em;
    }

    /* Main content */
    .main-content {
      grid-area: content;
      margin-left: var(--sidebar-width);
      margin-top: var(--topbar-height);
      padding: 24px;
      min-height: calc(100vh - var(--topbar-height));
      overflow-y: auto;
      transition: margin-left var(--transition-med);
    }

    .shell-layout.sidebar-collapsed .main-content {
      margin-left: var(--sidebar-collapsed);
    }

    @media (max-width: 768px) {
      .sidebar { transform: translateX(-100%); width: var(--sidebar-width) !important; }
      .topbar { left: 0 !important; }
      .main-content { margin-left: 0 !important; }
      .topbar-stat, .emergency-ticker { display: none; }
    }
  `]
})
export class ShellComponent implements OnInit {
  sidebarCollapsed = false;
  showNotifications = false;
  showAI = false;
  currentUser: User | null = null;
  currentTime = '';
  notifCount = 3;
  systemLoad = 42;
  onlineUsers = 18;
  emergencyAlert = 'Patient #4821 - Critical Vitals in ICU Ward 3';
  pageTitle = 'Dashboard';

  navItems: NavItem[] = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard', route: '/app/dashboard', color: 'blue' },
    { id: 'patients', icon: 'people', label: 'Patients', route: '/app/patients', color: 'cyan' },
    { id: 'doctors', icon: 'medical_services', label: 'Doctors', route: '/app/doctors', color: 'green' },
    { id: 'staff', icon: 'badge', label: 'Staff', route: '/app/staff', color: 'purple' },
    { id: 'appointments', icon: 'calendar_month', label: 'Appointments', route: '/app/appointments', color: 'purple' },
    { id: 'operations', icon: 'local_hospital', label: 'Operations', route: '/app/operations', color: 'red' },
    { id: 'pharmacy', icon: 'medication', label: 'Pharmacy', route: '/app/pharmacy', color: 'orange' },
    { id: 'laboratory', icon: 'science', label: 'Laboratory', route: '/app/laboratory', color: 'blue' },
    { id: 'billing', icon: 'receipt_long', label: 'Billing', route: '/app/billing', color: 'green' },
    { id: 'settings', icon: 'settings', label: 'Settings', route: '/app/settings', color: 'cyan' }
  ];

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.currentUser = this.auth.getCurrentUser();
    
    // Hide management modules from patients
    if (this.currentUser?.role === 'patient') {
      const patientAllowed = ['dashboard', 'appointments', 'billing'];
      this.navItems = this.navItems.filter(item => patientAllowed.includes(item.id));
    }

    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
    // Rotate emergency alert
    setInterval(() => this.rotateAlert(), 8000);
    this.router.events.subscribe(() => {
      const url = this.router.url;
      const match = this.navItems.find(n => url.includes(n.id));
      if (match) this.pageTitle = match.label.toUpperCase();
    });
  }

  private updateClock(): void {
    this.currentTime = new Date().toLocaleTimeString('en-US', { hour12: false });
  }

  private alerts = [
    'Patient #4821 - Critical Vitals in ICU Ward 3',
    'OR-2 Emergency Surgery - Prep Required',
    'Low Blood Supply - Type O Negative Critical',
    'Dr. Chen Urgent Call - Room 714'
  ];
  private alertIndex = 0;

  private rotateAlert(): void {
    this.alertIndex = (this.alertIndex + 1) % this.alerts.length;
    this.emergencyAlert = this.alerts[this.alertIndex];
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  logout(): void {
    this.auth.logout();
  }
}
