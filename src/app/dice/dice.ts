import { Component, input, output } from '@angular/core';
import { DiceState } from '../dice-state';

@Component({
  selector: 'app-dice',
  imports: [],
  templateUrl: './dice.html',
  styleUrl: './dice.css',
})
export class Dice {
  die = input.required<DiceState>();
  holdToggled = output<void>();

  onClick() {
    this.holdToggled.emit();
  }
}
