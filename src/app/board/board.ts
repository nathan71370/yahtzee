import { Component, input, output } from '@angular/core';
import { Dice } from '../dice/dice';
import { DiceState } from '../dice-state';
import { ScoreCardCategory, ScoreCardState } from '../score-card-state';
import { ScoreCard } from '../score-card/score-card';

@Component({
  selector: 'app-board',
  imports: [Dice, ScoreCard],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board {
  scoreCard = input.required<ScoreCardState>();
  dice = input.required<DiceState[]>();
  holdToggled = output<number>();
  scoreSelected = output<ScoreCardCategory>();
}
