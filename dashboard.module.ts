import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { MaterialModule } from '../../core/material.module';
import { AdminGuard } from '../../core/guards/admin.guard';
import { DashboardComponent } from './components/dashboard.component';

const routes: Routes = [
  { path: '', component: DashboardComponent, canActivate: [AdminGuard] },
];

@NgModule({
  declarations: [DashboardComponent],
  imports: [
    CommonModule, FormsModule, MaterialModule, NgChartsModule,
    RouterModule.forChild(routes),
  ],
})
export class DashboardModule {}
