# 🚀 NgHub — Angular 15 Showcase SPA

![Angular](https://img.shields.io/badge/Angular-15-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Angular Material](https://img.shields.io/badge/Angular_Material-15-6200EE?style=flat-square&logo=material-design&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=flat-square&logo=reactivex&logoColor=white)
![ng2-charts](https://img.shields.io/badge/ng2--charts-4.1-FF6384?style=flat-square)
![Jasmine](https://img.shields.io/badge/Tested-Jasmine-8A4182?style=flat-square&logo=jasmine&logoColor=white)

---

## 📖 About

**NgHub** is a single Angular 15 SPA that houses three fully independent, production-grade feature modules — all under one roof and navigable from a shared toolbar. The project covers the full breadth of Angular development: lazy-loaded modules, state management with `BehaviorSubject`, Angular Material components, HTTP interceptors, reactive forms with custom validators, role-based route guards, ng2-charts integration, paginated sortable tables, and JSON-driven dynamic form rendering at runtime.

Each module is self-contained, lazily loaded, and demonstrates a distinct architectural pattern. It is built without any NgModule workarounds — every feature uses the classic Angular 15 module system with proper `declarations`, `imports`, and `providers`.

---

## 🏷️ Topics

> Add these under **Repository → Settings → Topics** on GitHub:

```
angular angular15 typescript angular-material rxjs behaviorsubject
lazy-loading reactive-forms interceptors guards unit-testing jasmine
ng2-charts dynamic-forms spa ecommerce dashboard admin-panel
```

---

## 📸 Preview

```
╔══════════════════════════════════════════════════════════════╗
║  🔵 NgHub   [Store] [Dashboard] [Form Builder]   🛒  Login  ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         ║
║  │  🛍 Store    │ │ 📊 Dashboard │ │ 📝 Forms     │         ║
║  │              │ │              │ │              │         ║
║  │ BehaviorSubj │ │ MatTable     │ │ JSON-driven  │         ║
║  │ Reactive Frm │ │ Charts       │ │ Conditional  │         ║
║  │ Auth Guard   │ │ Role Guard   │ │ Custom Valid │         ║
║  └──────────────┘ └──────────────┘ └──────────────┘         ║
╚══════════════════════════════════════════════════════════════╝
```

---

## ✨ Features

### 🛍 E-Commerce Storefront (`/store`)
| Feature | Details |
|---|---|
| Product catalog | Grid layout with category chip filtering |
| Cart state | `BehaviorSubject` service — reactive count, total, items |
| Cart page | Quantity controls, item removal, running total |
| Checkout | Angular Material Stepper with 3 steps |
| Form validation | Address + payment forms with `Validators` + custom patterns |
| Auth guard | `AuthGuard` blocks `/store/checkout` if not logged in |
| Loading interceptor | `HTTP_INTERCEPTORS` — progress bar + error snackbar |

### 📊 Admin Dashboard (`/dashboard`)
| Feature | Details |
|---|---|
| KPI cards | 4 live metric cards with trend indicators |
| Bar chart | Monthly revenue via `ng2-charts` + `chart.js` |
| Doughnut chart | Category sales split |
| MatTable | Paginated, sortable, client-side filterable orders table |
| Role guard | `AdminGuard` — only admin role can access |
| Unit tests | Jasmine tests for `AuthService`, `CartService`, `DashboardService` |

### 📝 Dynamic Form Builder (`/forms`)
| Feature | Details |
|---|---|
| JSON config | Forms defined as `FormFieldConfig[]` arrays |
| Field types | `text`, `email`, `number`, `textarea`, `select`, `radio`, `checkbox` |
| Conditional fields | `showIf: { field, value }` — field B appears when field A equals X |
| Custom validators | `urlFormat()`, `noWhitespace()`, `requiredIf()` |
| Auto-reset | Hidden conditional fields reset their value automatically |
| Submission output | Shows submitted key-value pairs after valid submission |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular 15 (NgModule architecture) |
| Language | TypeScript 4.9 |
| UI Library | Angular Material 15 + CDK |
| State | RxJS `BehaviorSubject` / `Observable` |
| Forms | Angular Reactive Forms |
| Charts | ng2-charts 4 + Chart.js 4 |
| HTTP | `HttpClientModule` + class-based `HttpInterceptor` |
| Routing | `RouterModule` with lazy `loadChildren` |
| Guards | Class-based `CanActivate` |
| Testing | Jasmine + Karma |
| Fonts | Inter (Google Fonts) + Material Icons |

---

## 🏗 File Structure

All files flat inside their feature folders — no deep nesting.

```
ng-hub/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.spec.json
├── karma.conf.js
└── src/
    ├── index.html
    ├── main.ts
    ├── test.ts
    ├── styles.scss
    └── app/
        ├── app.module.ts              ← Root NgModule
        ├── app-routing.module.ts      ← Lazy routes
        ├── app.component.*            ← Shell + toolbar
        ├── home.component.ts          ← Landing page
        │
        ├── core/
        │   ├── material.module.ts     ← All Material imports
        │   ├── services/
        │   │   ├── auth.service.ts    ← BehaviorSubject auth state
        │   │   ├── auth.service.spec.ts
        │   │   └── loading.service.ts
        │   ├── guards/
        │   │   ├── auth.guard.ts      ← Requires login
        │   │   └── admin.guard.ts     ← Requires admin role
        │   └── interceptors/
        │       └── loading.interceptor.ts
        │
        └── features/
            ├── store/                 ← Lazy module
            │   ├── store.module.ts
            │   ├── services/
            │   │   ├── cart.service.ts      ← BehaviorSubject cart
            │   │   ├── cart.service.spec.ts
            │   │   └── product.service.ts
            │   └── components/
            │       ├── catalog.component.ts
            │       ├── cart.component.ts
            │       └── checkout.component.*
            │
            ├── dashboard/             ← Lazy module (admin only)
            │   ├── dashboard.module.ts
            │   ├── services/
            │   │   ├── dashboard.service.ts
            │   │   └── dashboard.service.spec.ts
            │   └── components/
            │       └── dashboard.component.*
            │
            └── form-builder/          ← Lazy module
                ├── form-builder.module.ts
                ├── services/
                │   └── form-config.service.ts
                ├── validators/
                │   └── custom.validators.ts
                └── components/
                    ├── form-builder-page.component.ts
                    └── dynamic-form.component.*
```

---

## 🧠 Angular Concepts Demonstrated

### Lazy Loading
```typescript
{
  path: 'store',
  loadChildren: () => import('./features/store/store.module').then(m => m.StoreModule)
}
```

### BehaviorSubject Cart State
```typescript
private cartSubject = new BehaviorSubject<CartItem[]>([]);
cart$  = this.cartSubject.asObservable();
count$ = this.cart$.pipe(map(items => items.reduce((s, i) => s + i.qty, 0)));
total$ = this.cart$.pipe(map(items => items.reduce((s, i) => s + i.product.price * i.qty, 0)));
```

### Class-based HttpInterceptor
```typescript
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  intercept(req, next) {
    this.loading.show();
    return next.handle(req).pipe(
      catchError(err => { this.snack.open(err.message); return throwError(() => err); }),
      finalize(() => this.loading.hide())
    );
  }
}
```

### Role-based Guard
```typescript
@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  canActivate(): boolean {
    if (this.auth.isAdmin) return true;
    this.router.navigate(['/']);
    return false;
  }
}
```

### JSON-driven Dynamic Forms
```typescript
// FormFieldConfig drives the entire form at runtime
{ key: 'position', type: 'select', label: 'Position', required: true, options: [...] },
{ key: 'portfolioUrl', type: 'text', showIf: { field: 'position', value: 'frontend' } }
```

### Custom Validators
```typescript
static urlFormat(): ValidatorFn {
  return (ctrl) => {
    try { new URL(ctrl.value); return null; }
    catch { return { urlFormat: true }; }
  };
}
```

---

## 🚀 Setup

```bash
# 1. Unzip
unzip ng-hub.zip
cd ng-hub

# 2. Install (--legacy-peer-deps handles ng2-charts peer resolution)
npm install --legacy-peer-deps

# 3. Start dev server
npm start
# → http://localhost:4200

# 4. Run tests
npm test

# 5. Build production
npm run build
```

### Try it out

| Action | How |
|---|---|
| Browse products | Go to `/store` |
| Add to cart | Click "Add to Cart" on any product |
| Test Auth Guard | Go to `/store/cart` → "Proceed to Checkout" without logging in |
| Access Dashboard | Login as Admin → navigate to `/dashboard` |
| Test Role Guard | Try `/dashboard` without logging in or as User |
| Conditional forms | Go to `/forms` → Job Application → select "Frontend Developer" |

---

## 🧪 Unit Tests

Tests live alongside their services:

| File | Tests |
|---|---|
| `auth.service.spec.ts` | Login/logout state, role checks, observable emissions |
| `cart.service.spec.ts` | Add/remove/update/clear, qty logic, total calculation |
| `dashboard.service.spec.ts` | Data shape, KPI count, monthly data length |

Run with:
```bash
npm test
```
