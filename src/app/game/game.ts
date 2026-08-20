import { Component, signal } from '@angular/core';
import { Board } from '../board/board';
import { DiceState } from '../dice-state';
import { ScoreCardState } from '../score-card-state';

@Component({
  selector: 'app-game',
  imports: [Board],
  templateUrl: './game.html',
  styleUrl: './game.css',
})
export class Game {
  readonly dice = signal<DiceState[]>(Array.from({ length: 5 }, () => ({ held: false })));
  readonly scoreCard = signal<ScoreCardState>({
    ones: null,
    twos: null,
    threes: null,
    fours: null,
    fives: null,
    sixes: null,
    bonus: null,
    threeOfAKind: null,
    fourOfAKind: null,
    fullHouse: null,
    smallStraight: null,
    largeStraight: null,
    yahtzee: null,
    chance: null,
  });
  private readonly possibleValues = [1, 2, 3, 4, 5, 6];
  protected rollLeft = 3;

  holdToggled(index: number) {
    this.dice.update((dice) =>
      dice.map((die, i) => (i === index ? { ...die, held: !die.held } : die)),
    );
  }

  scoreSelected(category: keyof ScoreCardState) {
    if (this.scoreCard()[category] !== null) {
      return;
    }
    this.scoreCard.update((scoreCard) => ({ ...scoreCard, [category]: this.calculateScore(category) }));
    this.calculateBonus();
    this.rollLeft = 3;
    this.dice.set(Array.from({ length: 5 }, () => ({ held: false })));
  }

  calculateScore(category: keyof ScoreCardState): number | null {
    if (this.dice().some(die => die.value === undefined)) {
      return null;
    }
    const diceValues = this.dice().map(die => die.value!);
    switch (category) {
      case 'ones':
        return diceValues.filter((value) => value === 1).length;
      case 'twos':
        return diceValues.filter((value) => value === 2).length * 2;
      case 'threes':
        return diceValues.filter((value) => value === 3).length * 3;
      case 'fours':
        return diceValues.filter((value) => value === 4).length * 4;
      case 'fives':
        return diceValues.filter((value) => value === 5).length * 5;
      case 'sixes':
        return diceValues.filter((value) => value === 6).length * 6;
      case 'threeOfAKind':
        const counts = new Map<number, number>();
        for (const value of diceValues) {
          counts.set(value, (counts.get(value) || 0) + 1);
        }
        for (const count of counts.values()) {
          if (count >= 3) {
            return diceValues.reduce((sum, val) => sum + val, 0);
          }
        }
        return 0;
      case 'fourOfAKind':
        const countsFour = new Map<number, number>();
        for (const value of diceValues) {
          countsFour.set(value, (countsFour.get(value) || 0) + 1);
        }
        for (const count of countsFour.values()) {
          if (count >= 4) {
            return diceValues.reduce((sum, val) => sum + val, 0);
          }
        }
        return 0;
      case 'fullHouse':
        const countsFullHouse = new Map<number, number>();
        for (const value of diceValues) {
          countsFullHouse.set(value, (countsFullHouse.get(value) || 0) + 1);
        }
        const hasThree = Array.from(countsFullHouse.values()).includes(3);
        const hasTwo = Array.from(countsFullHouse.values()).includes(2);
        return hasThree && hasTwo ? 25 : 0;
      case 'smallStraight':
        const uniqueValues = Array.from(new Set(diceValues)).sort();
        const smallStraights = [
          [1, 2, 3, 4],
          [2, 3, 4, 5],
          [3, 4, 5, 6],
        ];
        for (const straight of smallStraights) {
          if (straight.every((value) => uniqueValues.includes(value))) {
            return 30;
          }
        }
        return 0;
      case 'largeStraight':
        const uniqueValuesLarge = Array.from(new Set(diceValues)).sort();
        const largeStraights = [
          [1, 2, 3, 4, 5],
          [2, 3, 4, 5, 6],
        ];
        for (const straight of largeStraights) {
          if (straight.every((value) => uniqueValuesLarge.includes(value))) {
            return 40;
          }
        }
        console.log("test")
        return 0;
      case 'yahtzee':
        const firstValue = diceValues[0];
        if (diceValues.every((value) => value === firstValue)) {
          return 50;
        }
        return 0;
      case 'chance':
        return diceValues.reduce((sum, val) => sum + val, 0);
      default:
        return 0;
    }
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

  private calculateBonus() {
    const upperSection = ['ones', 'twos', 'threes', 'fours', 'fives', 'sixes'];
    if (upperSection.some((category) => this.scoreCard()[category as keyof ScoreCardState] === null)) {
      return;
    }
    const upperSectionTotal = upperSection
      .map((category) => this.scoreCard()[category as keyof ScoreCardState] || 0)
      .reduce((sum, score) => sum + score, 0);
    if (upperSectionTotal >= 63) {
      this.scoreCard.update((scoreCard) => ({ ...scoreCard, bonus: 35 }));
    } else {
      this.scoreCard.update((scoreCard) => ({ ...scoreCard, bonus: 0 }));
    }
  }
}
