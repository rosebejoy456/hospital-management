import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notifications-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notif-panel glass-card animate-fadeInLeft">
      <div class="notif-header">
        <div class="section-title" style="margin-bottom:0;font-size:0.85rem">
          <span class="material-icons" style="font-size:18px">notifications</span>
          Notifications
          <span class="badge badge-red" style="margin-left:auto">{{unreadCount}}</span>
        </div>
        <button class="close-btn" (click)="close.emit()"><span class="material-icons">close</span></button>
      </div>
      <div class="notif-list scroll-container">
        <div class="notif-item" *ngFor="let n of notifications" [class.unread]="!n.read" (click)="markRead(n)">
          <div class="notif-icon icon-box" [ngClass]="n.color"><span class="material-icons">{{n.icon}}</span></div>
          <div class="notif-body">
            <div class="notif-title">{{n.title}}</div>
            <div class="notif-msg">{{n.message}}</div>
            <div class="notif-time">{{n.time}}</div>
          </div>
          <div class="notif-dot" *ngIf="!n.read"></div>
        </div>
      </div>
      <div class="notif-footer">
        <button class="btn-quantum" style="width:100%;justify-content:center;padding:8px" (click)="markAllRead()">
          <span class="material-icons">done_all</span> Mark All Read
        </button>
      </div>
    </div>
  `,
  styles: [`
    .notif-panel {
      position: fixed;
      top: var(--topbar-height);
      right: 24px;
      width: 360px;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
      z-index: 200;
      border-radius: var(--radius-lg);
    }
    .notif-header { display:flex; align-items:center; justify-content:space-between; padding:16px 16px 12px; border-bottom:1px solid var(--border-glass); gap:12px; }
    .notif-header .section-title { flex:1; display:flex; align-items:center; }
    .close-btn { background:rgba(255,51,102,0.1); border:1px solid rgba(255,51,102,0.2); border-radius:8px; color:var(--neon-red); cursor:pointer; width:30px; height:30px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .close-btn:hover { background:rgba(255,51,102,0.25); }
    .close-btn .material-icons { font-size:16px; }
    .notif-list { flex:1; overflow-y:auto; padding:8px; }
    .notif-item { display:flex; align-items:flex-start; gap:12px; padding:10px; border-radius:10px; cursor:pointer; transition:all 0.15s; position:relative; margin-bottom:4px; }
    .notif-item:hover { background:rgba(0,212,255,0.05); }
    .notif-item.unread { background:rgba(0,212,255,0.04); border-left:2px solid var(--neon-blue); }
    .notif-icon { width:36px; height:36px; flex-shrink:0; }
    .notif-icon .material-icons { font-size:18px; }
    .notif-body { flex:1; }
    .notif-title { font-family:var(--font-ui); font-size:13px; font-weight:700; color:var(--text-primary); margin-bottom:3px; }
    .notif-msg { font-size:12px; color:var(--text-secondary); line-height:1.4; }
    .notif-time { font-family:var(--font-display); font-size:10px; color:var(--text-muted); margin-top:4px; }
    .notif-dot { width:7px; height:7px; background:var(--neon-blue); border-radius:50%; flex-shrink:0; margin-top:6px; box-shadow:0 0 6px var(--neon-blue); animation:pulse-dot 1.5s infinite; }
    .notif-footer { padding:12px; border-top:1px solid var(--border-glass); }
  `]
})
export class NotificationsPanelComponent {
  @Output() close = new EventEmitter<void>();

  notifications: any[] = [
    { id:1, title:'Emergency Alert', message:'Patient #4821 critical vitals in ICU Ward 3', icon:'emergency', color:'red', time:'2 min ago', read:false },
    { id:2, title:'Low Stock Alert', message:'Warfarin 5mg has only 12 units remaining', icon:'medication', color:'orange', time:'15 min ago', read:false },
    { id:3, title:'Lab Results Ready', message:'CBC results for Robert Hawkins are ready', icon:'science', color:'cyan', time:'32 min ago', read:false },
    { id:4, title:'Appointment Confirmed', message:'Dr. Chen confirmed appointment with Lisa C.', icon:'event_available', color:'green', time:'1 hr ago', read:true },
    { id:5, title:'New Patient Admitted', message:'James Morrison admitted to Surgery Ward', icon:'person_add', color:'blue', time:'1.5 hr ago', read:true },
    { id:6, title:'Invoice Generated', message:'Invoice #INV-8841 generated for $4,280', icon:'receipt', color:'green', time:'2 hr ago', read:true },
    { id:7, title:'System Update', message:'QHOS v2.5.1 maintenance scheduled for 02:00', icon:'system_update', color:'purple', time:'3 hr ago', read:true },
  ];

  get unreadCount(): number { return this.notifications.filter(n => !n.read).length; }

  markRead(n: any): void { n.read = true; }

  markAllRead(): void { this.notifications.forEach(n => n.read = true); }
}
