export enum Enums {
  /** 存款 */
  Deposit = 1,

  /** 出款 */
  Withdrawal = 2
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Deposit]: "common.deposit_flow_type",
  [Enums.Withdrawal]: "common.withdrawal_flow_type"
}
