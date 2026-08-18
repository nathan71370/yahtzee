import { Component, signal } from '@angular/core';
import { Board } from '../board/board';
import { DiceState } from '../dice-state';

@Component({
  selector: 'app-game',
  imports: [Board],
  templateUrl: './game.html',
  styleUrl: './game.css',
})
export class Game {
  readonly dice = signal<DiceState[]>(Array.from({ length: 5 }, () => ({ value: 6, held: false })));
  private readonly possibleValues = [1, 2, 3, 4, 5, 6];
  rollLeft = 3;

  holdToggled(index: number) {
    this.dice.update((dice) =>
      dice.map((die, i) => (i === index ? { ...die, held: !die.held } : die)),
    );
  }

  rollDice() {
    let hasAtLeastOneDiceNotSelected = this.dice().find(die => !die.held);
    if (!hasAtLeastOneDiceNotSelected && this.rollLeft > 0) {
      return;
    }
    this.dice.update((dice) =>
      dice.map((die) =>
        die.held
          ? die
          : {
              value: this.possibleValues[Math.floor(Math.random() * this.possibleValues.length)],
              held: false,
            },
      ),
    );
    --this.rollLeft;
  }
}
