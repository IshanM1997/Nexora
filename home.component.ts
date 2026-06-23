import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `

    <!-- ══ EDITORIAL HERO ═══════════════════════════════ -->
    <section class="hero">
      <div class="hero__inner">

        <!-- Left col: text -->
        <div class="hero__text">
          <p class="hero__eyebrow">Angular 15 · Single Page Application</p>
          <h1 class="hero__title">
            One app.<br>
            <em>Every</em> pattern.
          </h1>
          <p class="hero__desc">
            A production-grade SPA housing three independent lazy-loaded
            modules — each demonstrating a distinct Angular architecture.
            Guards, interceptors, state management, charts, and dynamic
            forms in one codebase.
          </p>
          <div class="hero__actions">
            <a class="btn-primary" routerLink="/store">Get started</a>
            <a class="btn-ghost"   routerLink="/dashboard">View dashboard</a>
          </div>
          <div class="hero__meta">
            <span class="meta-item"><span class="meta-dot"></span>3 lazy modules</span>
            <span class="meta-sep">·</span>
            <span class="meta-item">Angular 15</span>
            <span class="meta-sep">·</span>
            <span class="meta-item">TypeScript</span>
            <span class="meta-sep">·</span>
            <span class="meta-item">Angular Material</span>
          </div>
        </div>

        <!-- Right col: bento grid -->
        <div class="bento">

          <!-- Large hero tile -->
          <div class="b-hero-tile">
            <div class="b-hero-tile__inner">
              <p class="b-hero-tile__label">Architecture</p>
              <h2 class="b-hero-tile__title">Three modules.<br>One codebase.</h2>
              <div class="b-arch-diagram">
                <div class="b-arch-item b-arch-item--store">
                  <mat-icon>storefront</mat-icon>
                  <span>Store</span>
                </div>
                <div class="b-arch-item b-arch-item--dash">
                  <mat-icon>dashboard</mat-icon>
                  <span>Dashboard</span>
                </div>
                <div class="b-arch-item b-arch-item--form">
                  <mat-icon>dynamic_form</mat-icon>
                  <span>Forms</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Stat tiles -->
          <div class="b-stat">
            <span class="b-stat__v">3</span>
            <span class="b-stat__l">Lazy Modules</span>
          </div>
          <div class="b-stat">
            <span class="b-stat__v">8+</span>
            <span class="b-stat__l">Patterns</span>
          </div>
          <div class="b-stat">
            <span class="b-stat__v">15+</span>
            <span class="b-stat__l">Tests</span>
          </div>

          <!-- Tech stack tile -->
          <div class="b-stack-tile">
            <p class="b-stack-tile__label">Tech stack</p>
            <div class="b-stack-chips">
              <span class="b-chip">RxJS</span>
              <span class="b-chip">Material</span>
              <span class="b-chip">ng2-charts</span>
              <span class="b-chip">Jasmine</span>
              <span class="b-chip">Guards</span>
              <span class="b-chip">Interceptors</span>
            </div>
          </div>

        </div>

      </div>
    </section>

    <!-- ══ DIVIDER ═══════════════════════════════════════ -->
    <div class="section-divider">
      <span>Explore the modules</span>
    </div>

    <!-- ══ BENTO MODULE GRID ══════════════════════════════ -->
    <section class="modules">
      <div class="modules__inner">

        <!-- ── Store ── large left tile -->
        <div class="m-tile m-tile--large m-tile--store" routerLink="/store">
          <div class="m-tile__top">
            <div class="m-tile__icon m-tile__icon--store">
              <mat-icon>storefront</mat-icon>
            </div>
            <div class="m-tile__meta">
              <h3 class="m-tile__title">E-Commerce Store</h3>
              <span class="m-tile__sub">Cart &amp; checkout</span>
            </div>
          </div>
          <p class="m-tile__desc">
            Reactive cart powered by <strong>BehaviorSubject</strong>, category
            filtering, multi-step checkout with full form validation, JWT auth
            guard, and loading interceptor with error snackbars.
          </p>
          <div class="m-tile__stats">
            <div class="m-tile__stat"><strong>8</strong><span>Products</span></div>
            <div class="m-tile__stat"><strong>3</strong><span>Checkout steps</span></div>
            <div class="m-tile__stat"><strong>JWT</strong><span>Auth</span></div>
          </div>
          <div class="m-tile__tags">
            <span class="m-tag m-tag--store">BehaviorSubject</span>
            <span class="m-tag m-tag--store">Reactive Forms</span>
            <span class="m-tag m-tag--store">Interceptors</span>
            <span class="m-tag m-tag--store">Auth Guard</span>
          </div>
          <span class="m-tile__cta m-tile__cta--store">Browse store →</span>
        </div>

        <!-- ── Right column: Dashboard + Forms stacked -->
        <div class="m-right-col">

          <!-- Dashboard tile -->
          <div class="m-tile m-tile--dash" routerLink="/dashboard">
            <div class="m-tile__top">
              <div class="m-tile__icon m-tile__icon--dash">
                <mat-icon>dashboard</mat-icon>
              </div>
              <div class="m-tile__meta">
                <h3 class="m-tile__title">Admin Dashboard</h3>
                <span class="m-tile__sub">Analytics &amp; tables</span>
              </div>
            </div>
            <p class="m-tile__desc">
              KPI cards, bar &amp; doughnut charts via ng2-charts, paginated
              sortable MatTable, and a role-based admin guard.
            </p>
            <div class="m-tile__tags">
              <span class="m-tag m-tag--dash">MatTable</span>
              <span class="m-tag m-tag--dash">ng2-charts</span>
              <span class="m-tag m-tag--dash">Role Guard</span>
              <span class="m-tag m-tag--dash">Unit Tests</span>
            </div>
            <span class="m-tile__cta m-tile__cta--dash">Open dashboard →</span>
          </div>

          <!-- Form Builder tile -->
          <div class="m-tile m-tile--form" routerLink="/forms">
            <div class="m-tile__top">
              <div class="m-tile__icon m-tile__icon--form">
                <mat-icon>dynamic_form</mat-icon>
              </div>
              <div class="m-tile__meta">
                <h3 class="m-tile__title">Form Builder</h3>
                <span class="m-tile__sub">JSON-driven forms</span>
              </div>
            </div>
            <p class="m-tile__desc">
              Any form rendered at runtime from a JSON config — conditional
              field visibility, custom validators, all field types.
            </p>
            <div class="m-tile__tags">
              <span class="m-tag m-tag--form">Dynamic Forms</span>
              <span class="m-tag m-tag--form">Custom Validators</span>
              <span class="m-tag m-tag--form">Conditional Logic</span>
            </div>
            <span class="m-tile__cta m-tile__cta--form">Try builder →</span>
          </div>

        </div>

      </div>
    </section>

    <!-- ══ AUTH GUIDE STRIP ═══════════════════════════════ -->
    <section class="guide">
      <div class="guide__inner">
        <div class="guide__text">
          <p class="guide__eyebrow">Getting started</p>
          <h2 class="guide__title">Try the auth system</h2>
          <p class="guide__desc">
            Use <strong>Sign in</strong> in the top bar to switch roles.
            Guards redirect with a Material snackbar when access is denied.
          </p>
          <a class="btn-primary" routerLink="/store">Start exploring</a>
        </div>
        <div class="guide__cards">
          <div class="g-card">
            <div class="g-card__num">1</div>
            <div class="g-card__icon"><mat-icon>person</mat-icon></div>
            <div>
              <strong>Login as User</strong>
              <p>Unlocks /store/checkout</p>
            </div>
          </div>
          <div class="g-card">
            <div class="g-card__num">2</div>
            <div class="g-card__icon"><mat-icon>admin_panel_settings</mat-icon></div>
            <div>
              <strong>Login as Admin</strong>
              <p>Unlocks /dashboard</p>
            </div>
          </div>
          <div class="g-card">
            <div class="g-card__num">3</div>
            <div class="g-card__icon"><mat-icon>lock_outline</mat-icon></div>
            <div>
              <strong>Not signed in</strong>
              <p>Guards redirect + snackbar</p>
            </div>
          </div>
        </div>
      </div>
    </section>

  `,
  styles: [`

    /* ─────────────────────────────────────────────────────
       SHARED
    ───────────────────────────────────────────────────── */
    :host { display: block; }

    .btn-primary {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--c-indigo); color: white; text-decoration: none;
      border: none; border-radius: var(--radius-md); padding: 9px 20px;
      font-size: 0.875rem; font-weight: 500; cursor: pointer;
      transition: background 0.15s;
    }
    .btn-primary:hover { background: #4338ca; }
    .btn-ghost {
      display: inline-flex; align-items: center; gap: 6px;
      background: transparent; color: var(--c-text); text-decoration: none;
      border: 1px solid var(--c-border); border-radius: var(--radius-md);
      padding: 9px 20px; font-size: 0.875rem; font-weight: 500; cursor: pointer;
      transition: border-color 0.15s;
    }
    .btn-ghost:hover { border-color: var(--c-border-2); }

    /* ─────────────────────────────────────────────────────
       HERO
    ───────────────────────────────────────────────────── */
    .hero {
      border-bottom: 1px solid var(--c-border);
      padding: 56px 24px 48px;
      background: var(--c-surface);
    }
    .hero__inner {
      max-width: 1240px; margin: 0 auto;
      display: grid; grid-template-columns: 1fr 1.1fr;
      gap: 56px; align-items: start;
    }

    /* Editorial text */
    .hero__eyebrow {
      font-size: 0.75rem; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.1em; color: var(--c-muted); margin: 0 0 16px;
    }
    .hero__title {
      font-size: clamp(2.25rem, 4vw, 3.25rem); font-weight: 700;
      letter-spacing: -0.04em; line-height: 1.05; color: var(--c-text);
      margin: 0 0 20px;
    }
    .hero__title em { font-style: normal; color: var(--c-indigo); }
    .hero__desc {
      font-size: 1rem; color: var(--c-muted); line-height: 1.75;
      max-width: 440px; margin: 0 0 28px;
    }
    .hero__actions { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 28px; }
    .hero__meta {
      display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
      font-size: 0.8125rem; color: var(--c-muted);
    }
    .meta-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; display: inline-block; }
    .meta-sep { color: var(--c-border-2); }
    .meta-item { font-weight: 500; }

    /* ── Bento grid (right col) ── */
    .bento {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      grid-template-rows: auto auto auto;
      gap: 10px;
    }

    /* Hero tile spans 3 cols */
    .b-hero-tile {
      grid-column: 1 / 4;
      background: #1e1b4b;
      border-radius: var(--radius-lg);
      padding: 24px;
    }
    .b-hero-tile__inner { }
    .b-hero-tile__label {
      font-size: 0.6875rem; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.1em; color: rgba(255,255,255,0.45); margin: 0 0 8px;
    }
    .b-hero-tile__title {
      font-size: 1.5rem; font-weight: 700; letter-spacing: -0.03em;
      color: #fff; line-height: 1.15; margin: 0 0 20px;
    }

    .b-arch-diagram { display: flex; gap: 8px; }
    .b-arch-item {
      flex: 1; display: flex; flex-direction: column; align-items: center;
      gap: 6px; padding: 12px 8px; border-radius: var(--radius-md);
      font-size: 0.75rem; font-weight: 600; color: rgba(255,255,255,0.85);
    }
    .b-arch-item mat-icon { font-size: 20px; width: 20px; height: 20px; }
    .b-arch-item--store  { background: rgba(79,70,229,0.35); }
    .b-arch-item--dash   { background: rgba(217,119,6,0.35); }
    .b-arch-item--form   { background: rgba(5,150,105,0.35); }

    /* Stat tiles */
    .b-stat {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: var(--radius-lg);
      padding: 16px 12px;
      display: flex; flex-direction: column; align-items: center; gap: 4px;
    }
    .b-stat__v { font-size: 1.625rem; font-weight: 700; letter-spacing: -0.03em; color: var(--c-text); }
    .b-stat__l { font-size: 0.6875rem; font-weight: 500; color: var(--c-muted); text-align: center; }

    /* Stack tile spans 3 cols */
    .b-stack-tile {
      grid-column: 1 / 4;
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: var(--radius-lg);
      padding: 14px 16px;
    }
    .b-stack-tile__label {
      font-size: 0.6875rem; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.08em; color: var(--c-muted); margin: 0 0 10px;
    }
    .b-stack-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .b-chip {
      font-size: 0.75rem; font-weight: 500; padding: 4px 10px;
      background: var(--c-bg); border: 1px solid var(--c-border);
      border-radius: var(--radius-sm); color: var(--c-text);
    }

    /* ─────────────────────────────────────────────────────
       DIVIDER
    ───────────────────────────────────────────────────── */
    .section-divider {
      display: flex; align-items: center; gap: 16px;
      padding: 0 24px; max-width: 1240px; margin: 40px auto 0;
    }
    .section-divider::before, .section-divider::after { content: ''; flex: 1; height: 1px; background: var(--c-border); }
    .section-divider span {
      font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--c-muted); white-space: nowrap;
    }

    /* ─────────────────────────────────────────────────────
       MODULE BENTO GRID
    ───────────────────────────────────────────────────── */
    .modules { padding: 20px 24px 48px; }
    .modules__inner {
      max-width: 1240px; margin: 0 auto;
      display: grid; grid-template-columns: 1.2fr 1fr;
      gap: 14px; align-items: start;
    }

    /* ── Tile base ── */
    .m-tile {
      background: var(--c-surface);
      border: 1px solid var(--c-border);
      border-radius: var(--radius-xl);
      padding: 24px;
      cursor: pointer;
      transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s;
    }
    .m-tile:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }

    .m-tile--large { padding: 28px; }

    /* Accent borders on hover */
    .m-tile--store:hover { border-color: rgba(79,70,229,0.35); }
    .m-tile--dash:hover  { border-color: rgba(217,119,6,0.35); }
    .m-tile--form:hover  { border-color: rgba(5,150,105,0.35); }

    /* Top row */
    .m-tile__top  { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
    .m-tile__icon {
      width: 44px; height: 44px; border-radius: var(--radius-md);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .m-tile__icon mat-icon { font-size: 22px; width: 22px; height: 22px; }
    .m-tile__icon--store  { background: var(--c-indigo-soft);   color: var(--c-indigo);   }
    .m-tile__icon--dash   { background: var(--c-amber-soft);    color: var(--c-amber);    }
    .m-tile__icon--form   { background: var(--c-emerald-soft);  color: var(--c-emerald);  }

    .m-tile__title { font-size: 1.0625rem; font-weight: 600; color: var(--c-text); margin: 0 0 2px; letter-spacing: -0.01em; }
    .m-tile__sub   { font-size: 0.8125rem; color: var(--c-muted); }
    .m-tile__desc  { font-size: 0.875rem; color: var(--c-muted); line-height: 1.65; margin: 0 0 18px; strong { color: var(--c-text); font-weight: 600; } }

    /* Stats (store only) */
    .m-tile__stats {
      display: flex; background: var(--c-bg); border-radius: var(--radius-md);
      overflow: hidden; margin-bottom: 16px;
    }
    .m-tile__stat {
      flex: 1; display: flex; flex-direction: column; align-items: center;
      padding: 10px 6px; border-right: 1px solid var(--c-border);
    }
    .m-tile__stat:last-child { border-right: none; }
    .m-tile__stat strong { font-size: 1.0625rem; font-weight: 700; color: var(--c-text); }
    .m-tile__stat span { font-size: 0.6875rem; color: var(--c-muted); margin-top: 2px; text-align: center; }

    /* Tags */
    .m-tile__tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
    .m-tag {
      font-size: 0.6875rem; font-weight: 600; padding: 3px 9px;
      border-radius: 99px; text-transform: uppercase; letter-spacing: 0.04em;
    }
    .m-tag--store  { background: rgba(79,70,229,0.08);  color: var(--c-indigo);  border: 1px solid rgba(79,70,229,0.2);  }
    .m-tag--dash   { background: rgba(217,119,6,0.08);  color: var(--c-amber);   border: 1px solid rgba(217,119,6,0.2);  }
    .m-tag--form   { background: rgba(5,150,105,0.08);  color: var(--c-emerald); border: 1px solid rgba(5,150,105,0.2);  }

    /* CTAs */
    .m-tile__cta { font-size: 0.875rem; font-weight: 600; display: inline-block; }
    .m-tile__cta--store  { color: var(--c-indigo);  }
    .m-tile__cta--dash   { color: var(--c-amber);   }
    .m-tile__cta--form   { color: var(--c-emerald); }

    .m-right-col { display: flex; flex-direction: column; gap: 14px; }

    /* ─────────────────────────────────────────────────────
       GUIDE
    ───────────────────────────────────────────────────── */
    .guide {
      background: var(--c-surface); border-top: 1px solid var(--c-border);
      padding: 56px 24px;
    }
    .guide__inner {
      max-width: 1240px; margin: 0 auto;
      display: grid; grid-template-columns: 1fr 1.5fr; gap: 56px; align-items: center;
    }
    .guide__eyebrow {
      font-size: 0.75rem; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.1em; color: var(--c-muted); margin: 0 0 12px;
    }
    .guide__title {
      font-size: 1.875rem; font-weight: 700; letter-spacing: -0.03em;
      color: var(--c-text); margin: 0 0 14px;
    }
    .guide__desc {
      font-size: 0.9375rem; color: var(--c-muted); line-height: 1.7;
      margin: 0 0 24px;
    }
    .guide__desc strong { color: var(--c-text); }
    .guide__cards { display: flex; flex-direction: column; gap: 10px; }

    .g-card {
      display: flex; align-items: center; gap: 14px;
      background: var(--c-bg); border: 1px solid var(--c-border);
      border-radius: var(--radius-lg); padding: 14px 18px;
      transition: border-color 0.15s;
    }
    .g-card:hover { border-color: var(--c-border-2); }
    .g-card strong { display: block; font-size: 0.9rem; font-weight: 600; color: var(--c-text); margin-bottom: 2px; }
    .g-card p { margin: 0; font-size: 0.8125rem; color: var(--c-muted); }
    .g-card__num {
      width: 26px; height: 26px; border-radius: 50%;
      background: var(--c-indigo); color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 0.75rem; font-weight: 700; flex-shrink: 0;
    }
    .g-card__icon {
      width: 38px; height: 38px; background: white;
      border: 1px solid var(--c-border); border-radius: var(--radius-md);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .g-card__icon mat-icon { font-size: 19px; width: 19px; height: 19px; color: var(--c-indigo); }

    /* ─────────────────────────────────────────────────────
       RESPONSIVE
    ───────────────────────────────────────────────────── */
    @media (max-width: 1024px) {
      .hero__inner  { grid-template-columns: 1fr; gap: 40px; }
      .modules__inner { grid-template-columns: 1fr; }
      .guide__inner { grid-template-columns: 1fr; gap: 32px; }
    }
    @media (max-width: 640px) {
      .hero { padding: 40px 16px 36px; }
      .modules { padding: 16px 16px 40px; }
      .guide  { padding: 40px 16px; }
      .bento  { grid-template-columns: 1fr 1fr; }
      .b-hero-tile { grid-column: 1 / 3; }
      .b-stack-tile { grid-column: 1 / 3; }
    }

  `]
})
export class HomeComponent {}
