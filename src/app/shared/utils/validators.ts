import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Телефон в формате +7 (900) 123-45-67 или 89001234567 */
export const PHONE_PATTERN = /^(\+7|8)[\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/;

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = (control.value ?? '') as string;
  return !value || PHONE_PATTERN.test(value) ? null : { phone: true };
}
