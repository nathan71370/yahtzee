export interface ScoreCardState {
  [ScoreCardCategory.Ones]: number | null;
  [ScoreCardCategory.Twos]: number | null;
  [ScoreCardCategory.Threes]: number | null;
  [ScoreCardCategory.Fours]: number | null;
  [ScoreCardCategory.Fives]: number | null;
  [ScoreCardCategory.Sixes]: number | null;
  [ScoreCardCategory.Bonus]: number | null;
  [ScoreCardCategory.ThreeOfAKind]: number | null;
  [ScoreCardCategory.FourOfAKind]: number | null;
  [ScoreCardCategory.FullHouse]: number | null;
  [ScoreCardCategory.SmallStraight]: number | null;
  [ScoreCardCategory.LargeStraight]: number | null;
  [ScoreCardCategory.Yahtzee]: number | null;
  [ScoreCardCategory.Chance]: number | null;
}
export enum ScoreCardCategory {
  Ones = 'ones',
  Twos = 'twos',
  Threes = 'threes',
  Fours = 'fours',
  Fives = 'fives',
  Sixes = 'sixes',
  Bonus = 'bonus',
  ThreeOfAKind = 'threeOfAKind',
  FourOfAKind = 'fourOfAKind',
  FullHouse = 'fullHouse',
  SmallStraight = 'smallStraight',
  LargeStraight = 'largeStraight',
  Yahtzee = 'yahtzee',
  Chance = 'chance',
}
