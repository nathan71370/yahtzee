import { Component, input, output } from '@angular/core';
import { Dice } from '../dice/dice';
import { DiceState } from '../dice-state';

@Component({
  selector: 'app-board',
  imports: [Dice],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board {
  dice = input.required<DiceState[]>();
  holdToggled = output<number>();
}
