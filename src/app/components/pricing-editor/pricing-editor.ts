import { Component, input, output, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pricing-editor',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './pricing-editor.html',
  styleUrl: './pricing-editor.scss'
})
export class PricingEditor {
  value = input.required<number>();
  valueChanged = output<number>();

  control = new FormControl(0, {nonNullable: true});

  constructor() {
    // When the input signal changes from the parent, update the form
    effect(() => {
      if (this.control.value !== this.value()) {
        this.control.setValue(this.value(), { emitEvent: false });
      }
    });

    // When the form changes, emit out
    this.control.valueChanges.subscribe(val => {
      this.valueChanged.emit(val);
    });
  }
}
