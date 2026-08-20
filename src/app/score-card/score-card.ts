import { Component, input, output } from '@angular/core';
import { ScoreCardCategory, ScoreCardState } from '../score-card-state';

@Component({
  selector: 'app-score-card',
  imports: [],
  templateUrl: './score-card.html',
  styleUrl: './score-card.css',
})
export class ScoreCard {
  scoreCard = input.required<ScoreCardState>();
  scoreSelected = output<ScoreCardCategory>();
  protected readonly ScoreCardCategory = ScoreCardCategory;

  getTotalScore(): number {
    const scores = Object.values(this.scoreCard()).filter((score) => score !== null) as number[];
    return scores.reduce((total, score) => total + score, 0);
  }
}
