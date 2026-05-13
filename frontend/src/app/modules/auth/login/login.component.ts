import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="grid-bg"></div>

      <!-- Floating particles -->
      <div class="particles">
        <div class="particle" *ngFor="let p of particles" [style.left.%]="p.x" [style.top.%]="p.y"
             [style.width.px]="p.size" [style.height.px]="p.size" [style.animationDuration]="p.duration + 's'"
             [style.animationDelay]="p.delay + 's'"></div>
      </div>

      <!-- Corner decorations -->
      <div class="corner-deco tl"></div>
      <div class="corner-deco tr"></div>
      <div class="corner-deco bl"></div>
      <div class="corner-deco br"></div>

      <!-- Scanline effect -->
      <div class="scanline"></div>

      <!-- Main card -->
      <div class="login-card glass-card animate-fadeInUp">
        <!-- Card top bar -->
        <div class="card-topbar">
          <div class="status-dot"></div>
          <span>SECURE AUTHENTICATION v2.5</span>
          <div class="status-dot"></div>
        </div>

        <!-- Logo -->
        <div class="logo-section">
          <div class="logo-ring">
            <div class="logo-ring-inner">
              <span class="material-icons logo-icon">local_hospital</span>
            </div>
          </div>
          <h1 class="logo-title neon-text-blue animate-neon-flicker">QUANTUM HEALTH OS</h1>
          <p class="logo-subtitle">AI-Powered Hospital Management System</p>
        </div>

        <!-- AI Message -->
        <div class="ai-message" *ngIf="!isLoading">
          <span class="material-icons ai-icon">smart_toy</span>
          <div class="ai-text">
            <span class="ai-prefix">QHOS-AI:</span>
            <span class="ai-content">{{ aiMessage }}</span>
            <span class="typing-cursor" *ngIf="isTyping">|</span>
          </div>
        </div>

        <!-- Error message -->
        <div class="error-message" *ngIf="errorMsg">
          <span class="material-icons">warning</span>
          {{ errorMsg }}
        </div>

        <!-- Form -->
        <form class="login-form" (ngSubmit)="onLogin()" #loginForm="ngForm">
          <div class="form-group">
            <label>
              <span class="material-icons">alternate_email</span>
              ACCESS ID
            </label>
            <input
              id="login-email"
              type="email"
              class="quantum-input"
              placeholder="user@quantum.health"
              [(ngModel)]="email"
              name="email"
              required
              autocomplete="email"
            />
          </div>

          <div class="form-group">
            <label>
              <span class="material-icons">lock</span>
              SECURITY KEY
            </label>
            <div class="password-wrapper">
              <input
                id="login-password"
                [type]="showPassword ? 'text' : 'password'"
                class="quantum-input"
                placeholder="Enter security key"
                [(ngModel)]="password"
                name="password"
                required
                autocomplete="current-password"
              />
              <button type="button" class="pw-toggle" (click)="showPassword = !showPassword">
                <span class="material-icons">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
              </button>
            </div>
          </div>

          <!-- Quick Access Hints -->
          <div class="demo-hints">
            <span>Quick Access:</span>
            <button type="button" class="hint-btn" (click)="setDemo('admin')">Admin</button>
            <button type="button" class="hint-btn" (click)="setDemo('doctor')">Doctor</button>
            <button type="button" class="hint-btn" (click)="setDemo('patient')">Patient</button>
          </div>

          <!-- Submit Button -->
          <button
            id="login-submit"
            type="submit"
            class="btn-quantum btn-quantum-solid login-btn"
            [disabled]="isLoading"
          >
            <div class="quantum-spinner" *ngIf="isLoading" style="width:18px;height:18px;border-width:2px;margin-right:8px;"></div>
            <span class="material-icons" *ngIf="!isLoading">fingerprint</span>
            {{ isLoading ? 'AUTHENTICATING...' : 'INITIATE ACCESS' }}
          </button>
        </form>

        <!-- Footer -->
        <div class="login-footer">
          <span class="pulse-dot green"></span>
          <span>System Status: ONLINE</span>
          <span style="margin-left:auto; opacity:0.5; font-size:11px;">© 2050 Quantum Health OS</span>
        </div>
      </div>

      <!-- Side info panels -->
      <div class="info-panel left animate-fadeInLeft">
        <div class="info-stat" *ngFor="let stat of leftStats">
          <div class="info-stat-value neon-text-blue">{{ stat.value }}</div>
          <div class="info-stat-label">{{ stat.label }}</div>
        </div>
      </div>

      <div class="info-panel right animate-fadeInLeft" style="animation-delay:0.2s;">
        <div class="info-stat" *ngFor="let stat of rightStats">
          <div class="info-stat-value neon-text-cyan">{{ stat.value }}</div>
          <div class="info-stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-primary);
      background-image: var(--gradient-bg);
      position: relative;
      overflow: hidden;
      font-family: var(--font-body);
    }

    /* Particles */
    .particles { position: fixed; inset: 0; pointer-events: none; z-index: 1; }
    .particle {
      position: absolute;
      border-radius: 50%;
      background: rgba(0, 212, 255, 0.4);
      animation: float linear infinite;
    }

    /* Corner decorations */
    .corner-deco {
      position: fixed;
      width: 80px;
      height: 80px;
      pointer-events: none;
      z-index: 2;
    }
    .corner-deco.tl { top: 20px; left: 20px; border-top: 2px solid var(--neon-blue); border-left: 2px solid var(--neon-blue); }
    .corner-deco.tr { top: 20px; right: 20px; border-top: 2px solid var(--neon-cyan); border-right: 2px solid var(--neon-cyan); }
    .corner-deco.bl { bottom: 20px; left: 20px; border-bottom: 2px solid var(--neon-purple); border-left: 2px solid var(--neon-purple); }
    .corner-deco.br { bottom: 20px; right: 20px; border-bottom: 2px solid var(--neon-blue); border-right: 2px solid var(--neon-blue); }

    /* Scanline */
    .scanline {
      position: fixed;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent);
      animation: scanline 6s linear infinite;
      pointer-events: none;
      z-index: 2;
    }

    /* Login card */
    .login-card {
      width: 440px;
      max-width: calc(100vw - 40px);
      padding: 0;
      z-index: 10;
      position: relative;
      border: 1px solid rgba(0,212,255,0.2);
    }

    .card-topbar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: rgba(0,212,255,0.06);
      border-bottom: 1px solid rgba(0,212,255,0.1);
      font-family: var(--font-ui);
      font-size: 11px;
      letter-spacing: 0.15em;
      color: var(--text-muted);
    }

    .status-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--neon-green);
      box-shadow: 0 0 6px var(--neon-green);
      animation: pulse-dot 1.5s infinite;
      margin-left: auto;
    }

    .status-dot:first-child { margin-left: 0; }

    /* Logo */
    .logo-section {
      text-align: center;
      padding: 32px 32px 20px;
    }

    .logo-ring {
      width: 80px; height: 80px;
      border-radius: 50%;
      border: 2px solid rgba(0,212,255,0.3);
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 16px;
      animation: rotate-ring 12s linear infinite;
      box-shadow: var(--shadow-glow-blue);
      position: relative;
    }

    .logo-ring::before {
      content: '';
      position: absolute;
      inset: 4px;
      border-radius: 50%;
      border: 1px solid rgba(155,89,255,0.3);
      animation: rotate-ring 8s linear infinite reverse;
    }

    .logo-ring-inner {
      width: 56px; height: 56px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(0,212,255,0.2), rgba(155,89,255,0.2));
      display: flex; align-items: center; justify-content: center;
      animation: rotate-ring 12s linear infinite reverse;
    }

    .logo-icon { font-size: 28px; color: var(--neon-blue); }

    .logo-title {
      font-size: 1.4rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      margin-bottom: 6px;
    }

    .logo-subtitle {
      font-size: 12px;
      color: var(--text-muted);
      letter-spacing: 0.05em;
      font-family: var(--font-ui);
    }

    /* AI Message */
    .ai-message {
      margin: 0 24px 16px;
      padding: 12px 16px;
      background: rgba(155, 89, 255, 0.08);
      border: 1px solid rgba(155, 89, 255, 0.2);
      border-radius: var(--radius-md);
      display: flex;
      align-items: flex-start;
      gap: 10px;
      animation: slideDown 0.4s ease;
    }

    .ai-icon { color: var(--neon-purple); font-size: 18px; margin-top: 1px; }

    .ai-text {
      font-size: 13px;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    .ai-prefix {
      font-family: var(--font-display);
      font-size: 10px;
      color: var(--neon-purple);
      display: block;
      margin-bottom: 2px;
      letter-spacing: 0.1em;
    }

    .typing-cursor {
      animation: pulse-dot 0.8s infinite;
      color: var(--neon-purple);
    }

    /* Error message */
    .error-message {
      margin: 0 24px 16px;
      padding: 12px 16px;
      background: rgba(255, 51, 102, 0.1);
      border: 1px solid rgba(255, 51, 102, 0.3);
      border-radius: var(--radius-md);
      color: var(--neon-red);
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 8px;
      animation: slideDown 0.3s ease;
    }

    /* Form */
    .login-form {
      padding: 0 24px 24px;
    }

    .form-group {
      margin-bottom: 16px;
    }

    .form-group label {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
      font-family: var(--font-ui);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.1em;
      color: var(--neon-blue);
    }

    .form-group label .material-icons { font-size: 15px; }

    .password-wrapper { position: relative; }

    .pw-toggle {
      position: absolute;
      right: 12px; top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      padding: 4px;
      transition: color var(--transition-fast);
    }

    .pw-toggle:hover { color: var(--neon-blue); }
    .pw-toggle .material-icons { font-size: 18px; }

    .password-wrapper .quantum-input { padding-right: 44px; }

    /* Demo hints */
    .demo-hints {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 20px;
      font-size: 12px;
      color: var(--text-muted);
      font-family: var(--font-ui);
    }

    .hint-btn {
      padding: 4px 12px;
      border: 1px solid rgba(0,212,255,0.2);
      border-radius: 20px;
      background: rgba(0,212,255,0.05);
      color: var(--neon-blue);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.05em;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .hint-btn:hover {
      background: rgba(0,212,255,0.15);
      border-color: var(--neon-blue);
    }

    /* Login button */
    .login-btn {
      width: 100%;
      justify-content: center;
      padding: 14px;
      font-size: 14px;
      letter-spacing: 0.1em;
    }

    /* Footer */
    .login-footer {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      background: rgba(0,212,255,0.04);
      border-top: 1px solid rgba(0,212,255,0.08);
      font-family: var(--font-ui);
      font-size: 12px;
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    /* Info panels */
    .info-panel {
      position: fixed;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 24px;
      z-index: 5;
    }

    .info-panel.left { left: 60px; }
    .info-panel.right { right: 60px; }

    .info-stat { text-align: center; }

    .info-stat-value {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 700;
      line-height: 1;
    }

    .info-stat-label {
      font-family: var(--font-ui);
      font-size: 10px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-top: 4px;
    }

    @media (max-width: 1100px) {
      .info-panel { display: none; }
    }

    @media (max-width: 480px) {
      .login-card { width: 100%; max-width: 100%; border-radius: 0; }
    }
  `]
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  showPassword = false;
  isLoading = false;
  errorMsg = '';
  isTyping = true;
  aiMessage = '';

  particles = Array.from({ length: 25 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4
  }));

  leftStats = [
    { value: '12,847', label: 'Total Patients' },
    { value: '98.2%', label: 'Uptime' },
    { value: '247', label: 'Active Beds' }
  ];

  rightStats = [
    { value: '64', label: 'Doctors Online' },
    { value: '5.2TB', label: 'Data Processed' },
    { value: '99.9%', label: 'Accuracy' }
  ];

  private aiMessages = [
    'Welcome back, Medical Officer. All systems are nominal.',
    'Biometric scan ready. Please authenticate to continue.',
    'QHOS neural network online. 847 patients monitored.',
    'AI diagnostics active. Awaiting secure authentication.'
  ];

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/app/dashboard']);
      return;
    }
    this.typeMessage();
  }

  private typeMessage(): void {
    const msg = this.aiMessages[Math.floor(Math.random() * this.aiMessages.length)];
    this.aiMessage = '';
    let i = 0;
    const interval = setInterval(() => {
      this.aiMessage += msg[i];
      i++;
      if (i >= msg.length) {
        clearInterval(interval);
        this.isTyping = false;
      }
    }, 40);
  }

  setDemo(role: 'admin' | 'doctor' | 'nurse' | 'patient'): void {
    const map: Record<string, { email: string; password: string }> = {
      admin: { email: 'admin@quantum.health', password: 'admin123' },
      doctor: { email: 'doctor@quantum.health', password: 'doctor123' },
      nurse: { email: 'nurse@quantum.health', password: 'nurse123' },
      patient: { email: 'patient@quantum.health', password: 'patient123' }
    };
    this.email = map[role].email;
    this.password = map[role].password;
  }

  async onLogin(): Promise<void> {
    if (!this.email || !this.password) {
      this.errorMsg = 'Please enter your access ID and security key.';
      return;
    }
    this.errorMsg = '';
    this.isLoading = true;
    const result = await this.auth.login({ email: this.email, password: this.password });
    this.isLoading = false;
    if (result.success) {
      this.router.navigate(['/app/dashboard']);
    } else {
      this.errorMsg = result.message || 'Authentication failed.';
    }
  }
}
