import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  /** URL format validator */
  static urlFormat(): ValidatorFn {
    return (ctrl: AbstractControl): ValidationErrors | null => {
      if (!ctrl.value) return null;
      try { new URL(ctrl.value); return null; }
      catch { return { urlFormat: true }; }
    };
  }

  /** No whitespace-only value */
  static noWhitespace(): ValidatorFn {
    return (ctrl: AbstractControl): ValidationErrors | null =>
      (ctrl.value || '').toString().trim().length === 0 && ctrl.value
        ? { whitespace: true } : null;
  }

  /** Cross-field: ensure fieldB has a value when fieldA equals a given value */
  static requiredIf(fieldA: string, whenValue: string, fieldB: string): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const a = group.get(fieldA)?.value;
      const b = group.get(fieldB)?.value;
      if (a === whenValue && !b) return { requiredIf: { field: fieldB } };
      return null;
    };
  }
}
