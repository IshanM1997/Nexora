import { TestBed } from '@angular/core/testing';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashboardService);
  });

  it('should be created', () => expect(service).toBeTruthy());

  it('should return 12 sales records', (done) => {
    service.getSales().subscribe(sales => {
      expect(sales.length).toBe(12);
      done();
    });
  });

  it('should return 4 KPI cards', (done) => {
    service.getKpis().subscribe(kpis => {
      expect(kpis.length).toBe(4);
      done();
    });
  });

  it('all sales should have a valid status', (done) => {
    service.getSales().subscribe(sales => {
      const valid = ['completed', 'pending', 'cancelled'];
      sales.forEach(s => expect(valid).toContain(s.status));
      done();
    });
  });

  it('should return 6 months of data', (done) => {
    service.getMonthlySales().subscribe(data => {
      expect(data.length).toBe(6);
      done();
    });
  });

  it('category totals should sum correctly', (done) => {
    service.getCategorySales().subscribe(cats => {
      const total = cats.reduce((s, c) => s + c.total, 0);
      expect(total).toBeGreaterThan(0);
      done();
    });
  });
});
