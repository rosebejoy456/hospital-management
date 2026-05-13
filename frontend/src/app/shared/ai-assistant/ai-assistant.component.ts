import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatMessage { role: 'ai' | 'user'; content: string; time: string; }

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="ai-panel glass-card animate-fadeInUp">
      <div class="ai-header">
        <div class="ai-logo">
          <div class="ai-logo-ring">
            <span class="material-icons">smart_toy</span>
          </div>
          <div>
            <div class="ai-name neon-text-purple">QHOS-AI Assistant</div>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="pulse-dot green" style="width:5px;height:5px"></span>
              <span style="font-size:11px;color:var(--text-muted);font-family:var(--font-ui)">Online · Neural v3.2</span>
            </div>
          </div>
        </div>
        <button class="close-btn" (click)="close.emit()"><span class="material-icons">close</span></button>
      </div>

      <!-- Quick Actions -->
      <div class="quick-actions">
        <button class="quick-btn" *ngFor="let q of quickActions" (click)="sendMessage(q)">{{q}}</button>
      </div>

      <!-- Chat -->
      <div class="chat-area scroll-container" #chatArea>
        <div class="chat-msg" *ngFor="let msg of messages" [class.user]="msg.role==='user'" [class.ai]="msg.role==='ai'">
          <div class="msg-icon" *ngIf="msg.role==='ai'">
            <span class="material-icons">smart_toy</span>
          </div>
          <div class="msg-bubble">
            <div class="msg-content">{{msg.content}}</div>
            <div class="msg-time">{{msg.time}}</div>
          </div>
        </div>
        <div class="typing-indicator" *ngIf="isTyping">
          <div class="msg-icon"><span class="material-icons">smart_toy</span></div>
          <div class="typing-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>

      <!-- Input -->
      <div class="chat-input-area">
        <input type="text" class="quantum-input" placeholder="Ask QHOS-AI anything..." [(ngModel)]="userInput"
          (keydown.enter)="sendUserMessage()" id="ai-chat-input">
        <button class="send-btn" (click)="sendUserMessage()" [disabled]="!userInput.trim()">
          <span class="material-icons">send</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .ai-panel {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 380px;
      height: 520px;
      display: flex;
      flex-direction: column;
      z-index: 200;
    }
    .ai-header { display:flex; align-items:center; justify-content:space-between; padding:14px 16px; border-bottom:1px solid var(--border-glass); gap:10px; }
    .ai-logo { display:flex; align-items:center; gap:10px; flex:1; }
    .ai-logo-ring { width:38px; height:38px; border-radius:50%; background:linear-gradient(135deg,rgba(155,89,255,0.3),rgba(0,212,255,0.2)); border:1px solid rgba(155,89,255,0.4); display:flex; align-items:center; justify-content:center; animation:pulse-glow 3s infinite; }
    .ai-logo-ring .material-icons { color:var(--neon-purple); font-size:20px; }
    .ai-name { font-family:var(--font-display); font-size:13px; font-weight:700; letter-spacing:0.05em; }
    .close-btn { background:rgba(255,51,102,0.1); border:1px solid rgba(255,51,102,0.2); border-radius:8px; color:var(--neon-red); cursor:pointer; width:30px; height:30px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .close-btn:hover { background:rgba(255,51,102,0.25); }
    .close-btn .material-icons { font-size:16px; }
    .quick-actions { display:flex; gap:6px; padding:10px 12px; flex-wrap:wrap; border-bottom:1px solid var(--border-glass); }
    .quick-btn { padding:5px 12px; border:1px solid rgba(155,89,255,0.25); border-radius:20px; background:rgba(155,89,255,0.08); color:var(--text-secondary); font-family:var(--font-ui); font-size:11px; cursor:pointer; transition:all 0.15s; }
    .quick-btn:hover { background:rgba(155,89,255,0.2); color:var(--neon-purple); border-color:var(--neon-purple); }
    .chat-area { flex:1; overflow-y:auto; padding:12px; display:flex; flex-direction:column; gap:12px; }
    .chat-msg { display:flex; align-items:flex-end; gap:8px; }
    .chat-msg.user { flex-direction:row-reverse; }
    .msg-icon { width:28px; height:28px; border-radius:50%; background:rgba(155,89,255,0.2); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .msg-icon .material-icons { font-size:15px; color:var(--neon-purple); }
    .msg-bubble { max-width:80%; }
    .msg-content { padding:10px 14px; border-radius:14px; font-size:13px; line-height:1.5; }
    .ai .msg-content { background:rgba(155,89,255,0.12); border:1px solid rgba(155,89,255,0.2); color:var(--text-secondary); border-bottom-left-radius:4px; }
    .user .msg-content { background:linear-gradient(135deg,rgba(0,212,255,0.2),rgba(0,102,255,0.1)); border:1px solid rgba(0,212,255,0.2); color:var(--text-primary); border-bottom-right-radius:4px; }
    .msg-time { font-family:var(--font-display); font-size:10px; color:var(--text-muted); margin-top:4px; padding:0 4px; }
    .ai .msg-time { text-align:left; }
    .user .msg-time { text-align:right; }
    .typing-indicator { display:flex; align-items:flex-end; gap:8px; }
    .typing-dots { display:flex; gap:4px; padding:12px 16px; background:rgba(155,89,255,0.12); border:1px solid rgba(155,89,255,0.2); border-radius:14px; border-bottom-left-radius:4px; }
    .typing-dots span { width:6px; height:6px; border-radius:50%; background:var(--neon-purple); animation:pulse-dot 1.2s infinite; }
    .typing-dots span:nth-child(2) { animation-delay:0.2s; }
    .typing-dots span:nth-child(3) { animation-delay:0.4s; }
    .chat-input-area { display:flex; gap:8px; padding:12px; border-top:1px solid var(--border-glass); }
    .chat-input-area .quantum-input { flex:1; }
    .send-btn { width:40px; height:40px; border-radius:10px; background:var(--gradient-purple); border:none; color:white; cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:all 0.15s; }
    .send-btn:hover { box-shadow:0 0 15px rgba(155,89,255,0.5); transform:scale(1.05); }
    .send-btn:disabled { opacity:0.4; cursor:not-allowed; transform:none; }
    .send-btn .material-icons { font-size:18px; }
  `]
})
export class AiAssistantComponent {
  @Output() close = new EventEmitter<void>();

  userInput = '';
  isTyping = false;

  quickActions = ['Patient Summary', 'Emergency Status', 'Bed Availability', 'Low Stock Meds', 'Today\'s Schedule'];

  messages: ChatMessage[] = [
    { role:'ai', content:'Hello! I\'m QHOS-AI, your intelligent healthcare assistant. I have access to real-time hospital data and can help you with patient summaries, emergency alerts, inventory status, and clinical insights. How can I assist you?', time:this.now() }
  ];

  private responses: Record<string, string> = {
    'patient summary': 'Currently monitoring 12,847 patients. 23 in critical condition (ICU), 83 in Emergency. Today\'s admissions: 47 new patients. Discharge rate: 89 today. Overall patient satisfaction: 4.7/5.',
    'emergency status': 'ACTIVE EMERGENCIES:\n• Robert Hawkins (#QH-4821) — Critical vitals, ICU Ward 3\n• Lisa Chambers (#QH-4756) — Severe asthma, Emergency 1\n• James Morrison (#QH-4811) — In surgery, OR 2\nAll attending physicians have been notified.',
    'bed availability': 'BED STATUS:\n• General Wards: 72% occupancy (86 available)\n• ICU: 94% occupancy (3 available) ⚠️\n• Emergency: 85% occupancy (6 available)\n• Surgery: 65% occupancy (14 available)\nRecommendation: Consider ICU overflow protocol.',
    'low stock meds': 'LOW STOCK ALERTS:\n• Warfarin 5mg: 12 units (threshold: 50) 🔴\n• Amoxicillin 250mg: 45 units (threshold: 100) 🔴\n• Amlodipine 5mg: 32 units (threshold: 80) 🟡\nAuto-reorder requests sent to suppliers.',
    'today\'s schedule': 'TODAY\'S SCHEDULE (May 12, 2026):\n• 347 appointments scheduled\n• 280 completed so far\n• 8 surgeries (5 completed, 2 in progress, 1 pending)\n• 284 lab tests (198 completed, 47 pending)\n• Peak hours: 09:00–11:30 and 14:00–16:00',
  };

  sendMessage(text: string): void {
    this.userInput = text;
    this.sendUserMessage();
  }

  sendUserMessage(): void {
    const text = this.userInput.trim();
    if (!text) return;
    this.messages.push({ role:'user', content:text, time:this.now() });
    this.userInput = '';
    this.isTyping = true;
    setTimeout(() => {
      this.isTyping = false;
      const key = Object.keys(this.responses).find(k => text.toLowerCase().includes(k));
      const response = key ? this.responses[key] : `I've analyzed your query: "${text}"\n\nBased on current hospital data, I recommend consulting the relevant department head for detailed information. All systems are operational and I can provide real-time data on patients, medications, lab results, appointments, or billing. What specific information do you need?`;
      this.messages.push({ role:'ai', content:response, time:this.now() });
    }, 1200);
  }

  private now(): string { return new Date().toLocaleTimeString('en-US',{ hour:'2-digit', minute:'2-digit', hour12:false }); }
}
