import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface SaleRecord {
  id: number; product: string; category: string;
  amount: number; date: string; status: 'completed' | 'pending' | 'cancelled'; region: string;
}

export interface Kpi { label: string; value: string; change: number; icon: string; }

const SALES: SaleRecord[] = [
  { id:1,  product:'Wireless Headphones', category:'Electronics', amount:319.96, date:'2024-01-05', status:'completed', region:'North' },
  { id:2,  product:'Mechanical Keyboard',  category:'Electronics', amount:129.99, date:'2024-01-07', status:'completed', region:'South' },
  { id:3,  product:'Standing Desk Mat',    category:'Office',      amount:79.98,  date:'2024-01-09', status:'pending',   region:'East'  },
  { id:4,  product:'Webcam 4K',            category:'Electronics', amount:199.98, date:'2024-01-10', status:'completed', region:'West'  },
  { id:5,  product:'Desk Organiser',       category:'Office',      amount:49.98,  date:'2024-01-12', status:'cancelled', region:'North' },
  { id:6,  product:'Monitor Light Bar',    category:'Electronics', amount:89.98,  date:'2024-01-14', status:'completed', region:'South' },
  { id:7,  product:'Notebook A5',          category:'Stationery',  amount:38.97,  date:'2024-01-15', status:'completed', region:'East'  },
  { id:8,  product:'Cable Management Kit', category:'Office',      amount:59.97,  date:'2024-01-17', status:'pending',   region:'West'  },
  { id:9,  product:'Wireless Headphones', category:'Electronics', amount:239.97, date:'2024-01-19', status:'completed', region:'North' },
  { id:10, product:'Mechanical Keyboard',  category:'Electronics', amount:259.98, date:'2024-01-21', status:'completed', region:'South' },
  { id:11, product:'Webcam 4K',            category:'Electronics', amount:299.97, date:'2024-01-23', status:'pending',   region:'East'  },
  { id:12, product:'Monitor Light Bar',    category:'Electronics', amount:134.97, date:'2024-01-25', status:'completed', region:'West'  },
];

@Injectable({ providedIn: 'root' })
export class DashboardService {
  getSales(): Observable<SaleRecord[]>  { return of(SALES); }

  getKpis(): Observable<Kpi[]> {
    return of([
      { label: 'Total Revenue', value: '$2,203',  change: +12.4, icon: 'attach_money' },
      { label: 'Orders',        value: '12',      change: +8.1,  icon: 'shopping_bag' },
      { label: 'Avg Order',     value: '$183.59', change: +3.7,  icon: 'trending_up'  },
      { label: 'Cancelled',     value: '1',       change: -2.0,  icon: 'cancel'       },
    ]);
  }

  getMonthlySales(): Observable<{ month: string; revenue: number }[]> {
    return of([
      { month:'Jan', revenue:2203 }, { month:'Feb', revenue:3100 },
      { month:'Mar', revenue:2780 }, { month:'Apr', revenue:3890 },
      { month:'May', revenue:4200 }, { month:'Jun', revenue:3650 },
    ]);
  }

  getCategorySales(): Observable<{ category: string; total: number }[]> {
    const totals: Record<string, number> = {};
    SALES.forEach(s => { totals[s.category] = (totals[s.category] ?? 0) + s.amount; });
    return of(Object.entries(totals).map(([category, total]) => ({ category, total })));
  }
}
