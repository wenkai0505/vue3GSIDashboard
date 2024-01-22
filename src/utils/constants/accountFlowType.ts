export enum Enums {
  /** 下注 */
  Bet = 1,

  /** 佣金 */
  Commission = 2,

  /** 存款 */
  Deposit = 3,

  /** 出款 */
  Withdrawal = 4,

  /** 派彩 */
  Payout = 5
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Bet]: "common.bet_flow_type",
  [Enums.Commission]: "common.commission_flow_type",
  [Enums.Deposit]: "common.deposit_flow_type",
  [Enums.Withdrawal]: "common.withdrawal_flow_type",
  [Enums.Payout]: "common.payout_flow_type"
}
