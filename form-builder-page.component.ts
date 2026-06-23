import { Component, OnInit } from '@angular/core';
import { FormConfigService, FormConfig } from '../services/form-config.service';

@Component({
  selector: 'app-form-builder-page',
  template: `
    <div class="page-wrap">
      <h1 class="page-title">Dynamic Form Builder</h1>
      <p class="page-subtitle">JSON-driven forms rendered at runtime — switch forms to see conditional logic</p>

      <div class="builder-layout">

        <aside class="sidebar">
          <p class="sidebar-label">Available forms</p>
          <button
            *ngFor="let f of forms"
            class="form-item"
            [class.form-item-active]="selectedForm?.id === f.id"
            (click)="selectForm(f)">
            <mat-icon>description</mat-icon>
            <div>
              <p class="form-item-name">{{ f.title }}</p>
              <p class="form-item-count">{{ f.fields.length }} fields</p>
            </div>
          </button>

          <div class="hint-card">
            <div class="hint-head">
              <mat-icon>tips_and_updates</mat-icon>
              Conditional fields
            </div>
            <p>In <strong>Job Application</strong>, select "Frontend Developer" to reveal a new field.</p>
            <p>In <strong>Contact Us</strong>, select "Billing" to reveal Order ID.</p>
          </div>
        </aside>

        <div class="form-panel" *ngIf="selectedForm">
          <div class="form-panel-head">
            <div>
              <h2 class="form-panel-title">{{ selectedForm.title }}</h2>
              <p class="form-panel-meta">{{ selectedForm.fields.length }} fields · JSON config</p>
            </div>
            <span class="json-badge">JSON</span>
          </div>
          <app-dynamic-form [config]="selectedForm"></app-dynamic-form>
        </div>

        <div class="form-panel form-panel-empty" *ngIf="!selectedForm">
          <mat-icon>dynamic_form</mat-icon>
          <p>Select a form from the sidebar</p>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .builder-layout {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 18px;
      align-items: start;
    }
    .sidebar {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: 18px;
      padding: 16px;
      position: sticky;
      top: 80px;
    }
    .sidebar-label {
      font-size: 0.6875rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--c-muted);
      margin: 0 0 8px;
      padding: 0 4px;
    }
    .form-item {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      background: transparent;
      border: none;
      border-radius: 10px;
      padding: 10px;
      cursor: pointer;
      text-align: left;
      transition: background 0.15s;
      font-family: 'Inter', sans-serif;
    }
    .form-item mat-icon {
      color: var(--c-muted);
      font-size: 18px;
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }
    .form-item:hover { background: var(--c-bg); }
    .form-item-active { background: var(--c-indigo-soft) !important; }
    .form-item-active mat-icon { color: var(--c-indigo) !important; }
    .form-item-active .form-item-name { color: var(--c-indigo) !important; }

    .form-item-name {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--c-text);
      margin: 0;
    }
    .form-item-count {
      font-size: 0.75rem;
      color: var(--c-muted);
      margin: 0;
    }
    .hint-card {
      background: var(--c-bg);
      border: 1px solid var(--c-border);
      border-radius: 10px;
      padding: 12px;
      margin-top: 16px;
      font-size: 0.8125rem;
      color: var(--c-muted);
    }
    .hint-card p { margin: 6px 0 0; line-height: 1.5; }
    .hint-card strong { color: var(--c-text); }
    .hint-head {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
      color: var(--c-text);
    }
    .hint-head mat-icon {
      font-size: 15px;
      width: 15px;
      height: 15px;
      color: var(--c-amber);
    }
    .form-panel {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: 18px;
      padding: 28px;
    }
    .form-panel-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--c-border);
    }
    .form-panel-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--c-text);
      margin: 0 0 4px;
    }
    .form-panel-meta {
      font-size: 0.8125rem;
      color: var(--c-muted);
      margin: 0;
    }
    .json-badge {
      font-size: 0.6875rem;
      font-weight: 700;
      padding: 3px 8px;
      background: var(--c-amber-soft);
      color: var(--c-amber);
      border: 1px solid rgba(217,119,6,0.2);
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .form-panel-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 320px;
      color: var(--c-muted);
      gap: 12px;
    }
    .form-panel-empty mat-icon {
      font-size: 44px;
      width: 44px;
      height: 44px;
    }
    .form-panel-empty p { font-size: 0.9375rem; margin: 0; }

    @media (max-width: 768px) {
      .builder-layout { grid-template-columns: 1fr; }
      .sidebar { position: static; }
    }
  `]
})
export class FormBuilderPageComponent implements OnInit {
  forms: FormConfig[] = [];
  selectedForm: FormConfig | null = null;

  constructor(private svc: FormConfigService) {}

  ngOnInit(): void {
    this.svc.getAll().subscribe(f => {
      this.forms = f;
      this.selectedForm = f[0];
    });
  }

  selectForm(f: FormConfig): void { this.selectedForm = f; }
}
