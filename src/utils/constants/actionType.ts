export enum Enums {
  /** 入款 */
  DEPOSIT = 1,

  /** 出款 */
  WITHDRAWAL = 2,

  /** 人工存款 */
  ADJUSMENT_DEPOSIT = 3,

  /** 人工出款 */
  ADJUSMENT_WITHDRAWAL = 4,

  /** 遊戲交易 */
  API_TRANSFER = 5,

  /** 出款拒絕 */
  WITHDRAWAL_REJECTED = 6
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.DEPOSIT]: "action_type.deposit",
  [Enums.WITHDRAWAL]: "action_type.withdrawal",
  [Enums.ADJUSMENT_DEPOSIT]: "action_type.adjusment_deposit",
  [Enums.ADJUSMENT_WITHDRAWAL]: "action_type.adjusment_withdrawal",
  [Enums.API_TRANSFER]: "action_type.transfer",
  [Enums.WITHDRAWAL_REJECTED]: "action_type.withdrawal_rejected"
}
