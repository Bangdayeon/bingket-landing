export type BINGO_NUM = '3x3' | '4x4';
export type BINGO_THEME = string;

export type BingoData = {
  title: string;
  tasks: string[];
  bingoNum: BINGO_NUM;
  theme: BINGO_THEME;
};
