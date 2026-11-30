import { AbstractControl, ValidationErrors } from '@angular/forms';

export function tituloProhibidoValidator( control: AbstractControl ): ValidationErrors | null {

  const prohibidos = [
    'admin',
    'test',
    '123'
  ];

  const texto = control.value?.toLowerCase();

  if ( prohibidos.includes(texto) ) {

    return {
      tituloProhibido: true
    };

  }

  return null;
}