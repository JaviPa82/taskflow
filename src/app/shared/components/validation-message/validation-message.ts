import { Component, input
} from '@angular/core';

@Component({
  selector: 'app-validation-message',
  standalone: true,
  templateUrl: './validation-message.html'
})
export class ValidationMessage {

  message = input.required<string>();

}