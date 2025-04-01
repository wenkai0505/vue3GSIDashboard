export enum Enums {
  /** 有效投注 */
  ValidBet = 1,

  /** 盈虧 */
  WinLose
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.ValidBet]: "table_header.valid_bet_amount",
  [Enums.WinLose]: "table_header.winlose"
}
