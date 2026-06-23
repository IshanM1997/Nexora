import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { FormConfig, FormFieldConfig } from '../services/form-config.service';
import { CustomValidators } from '../validators/custom.validators';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls:  ['./dynamic-form.component.scss']
})
export class DynamicFormComponent implements OnInit, OnChanges {
  @Input() config!: FormConfig;

  form!: FormGroup;
  submitted = false;
  submittedValues: Record<string, unknown> | null = null;

  constructor(private fb: FormBuilder, private snack: MatSnackBar) {}

  ngOnInit(): void    { this.buildForm(); }
  ngOnChanges(): void { if (this.form) this.buildForm(); }

  buildForm(): void {
    const controls: Record<string, AbstractControl> = {};
    this.config.fields.forEach(f => {
      const validators = [];
      if (f.required)   validators.push(Validators.required);
      if (f.minLength)  validators.push(Validators.minLength(f.minLength));
      if (f.maxLength)  validators.push(Validators.maxLength(f.maxLength));
      if (f.min != null) validators.push(Validators.min(f.min));
      if (f.max != null) validators.push(Validators.max(f.max));
      if (f.type === 'email') validators.push(Validators.email);
      if (f.key === 'portfolioUrl') validators.push(CustomValidators.urlFormat());
      controls[f.key] = this.fb.control(f.type === 'checkbox' ? false : '', validators);
    });
    this.form          = this.fb.group(controls);
    this.submitted     = false;
    this.submittedValues = null;

    // Watch for conditional field resets
    this.form.valueChanges.subscribe(() => {
      this.config.fields.forEach(f => {
        if (f.showIf && !this.isVisible(f)) {
          this.form.get(f.key)?.reset(f.type === 'checkbox' ? false : '', { emitEvent: false });
        }
      });
    });
  }

  isVisible(field: FormFieldConfig): boolean {
    if (!field.showIf) return true;
    return this.form?.get(field.showIf.field)?.value === field.showIf.value;
  }

  getError(key: string): string {
    const c = this.form.get(key);
    if (!c?.touched || !c.errors) return '';
    if (c.errors['required'])   return 'Required.';
    if (c.errors['email'])      return 'Enter a valid email.';
    if (c.errors['minlength'])  return `Min ${c.errors['minlength'].requiredLength} chars.`;
    if (c.errors['maxlength'])  return `Max ${c.errors['maxlength'].requiredLength} chars.`;
    if (c.errors['urlFormat'])  return 'Enter a valid URL (https://…).';
    if (c.errors['whitespace']) return 'Cannot be blank.';
    return 'Invalid.';
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.snack.open('Please fix errors before submitting.', 'OK', { duration: 3000 });
      return;
    }
    // Only include visible fields
    const result: Record<string, unknown> = {};
    this.config.fields.forEach(f => {
      if (this.isVisible(f)) result[f.key] = this.form.get(f.key)?.value;
    });
    this.submittedValues = result;
    this.submitted = true;
  }

  reset(): void {
    this.form.reset();
    this.submitted = false;
    this.submittedValues = null;
  }
}
