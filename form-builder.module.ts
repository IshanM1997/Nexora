import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../core/material.module';
import { FormBuilderPageComponent } from './components/form-builder-page.component';
import { DynamicFormComponent } from './components/dynamic-form.component';

const routes: Routes = [
  { path: '', component: FormBuilderPageComponent },
];

@NgModule({
  declarations: [FormBuilderPageComponent, DynamicFormComponent],
  imports: [
    CommonModule, ReactiveFormsModule, MaterialModule,
    RouterModule.forChild(routes),
  ],
})
export class FormBuilderModule {}
