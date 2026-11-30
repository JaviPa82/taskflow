import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordsCoincidenValidator( control: AbstractControl ): ValidationErrors | null {

  const password = control.get('password')?.value;

  const confirmPassword = control.get('confirmPassword')?.value;

  if ( password !== confirmPassword ) {

    return {
      passwordsDistintas: true
    };

  }

  return null;
}