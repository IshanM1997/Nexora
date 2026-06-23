import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DashboardService, SaleRecord, Kpi } from '../services/dashboard.service';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls:  ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort)      sort!: MatSort;

  kpis: Kpi[] = [];
  dataSource = new MatTableDataSource<SaleRecord>();
  displayedColumns = ['id', 'product', 'category', 'amount', 'date', 'region', 'status'];
  filterValue = '';

  // Bar chart — monthly revenue
  barData: ChartConfiguration['data'] = {
    labels: [],
    datasets: [{ data: [], label: 'Revenue ($)', backgroundColor: '#3f51b5' }]
  };
  barOptions: ChartConfiguration['options'] = { responsive: true };
  barType: ChartType = 'bar';

  // Doughnut chart — category split
  doughnutData: ChartConfiguration['data'] = {
    labels: [],
    datasets: [{ data: [], backgroundColor: ['#3f51b5','#ff4081','#4caf50','#ff9800'] }]
  };
  doughnutType: ChartType = 'doughnut';

  constructor(private svc: DashboardService) {}

  ngOnInit(): void {
    this.svc.getKpis().subscribe(k => this.kpis = k);

    this.svc.getSales().subscribe(data => {
      this.dataSource.data = data;
      setTimeout(() => {
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort      = this.sort;
      });
    });

    this.svc.getMonthlySales().subscribe(data => {
      this.barData = {
        labels: data.map(d => d.month),
        datasets: [{ data: data.map(d => d.revenue), label: 'Revenue ($)', backgroundColor: '#3f51b5' }]
      };
    });

    this.svc.getCategorySales().subscribe(data => {
      this.doughnutData = {
        labels: data.map(d => d.category),
        datasets: [{ data: data.map(d => d.total), backgroundColor: ['#3f51b5','#ff4081','#4caf50','#ff9800'] }]
      };
    });
  }

  applyFilter(value: string): void {
    this.dataSource.filter = value.trim().toLowerCase();
  }

  statusClass(status: string): string {
    return { completed: 'pill-ok', pending: 'pill-warn', cancelled: 'pill-err' }[status] ?? '';
  }
}
