export const enum Enums {
  /** 入款 */
  DEPOSIT = 1,

  /** 出款 */
  WITHDRAWAL = 2,

  /** 人工入款 */
  ADJUSMENT_DEPOSIT = 3,

  /** 人工出款 */
  ADJUSMENT_WITHDRAWAL = 4,

  /** 投注/派彩 */
  API_TRANSFER = 5,

  /** 出款取消 */
  WITHDRAWAL_REJECTED = 6,

  /** 優惠活動 */
  PROMOTON_BONUS = 7,

  /** 返水 */
  REBATE = 8,

  /** 代理 */
  COMMISSION = 9
}

export const I18nKeys: Record<Enums, string> = {
  /** 未定義(全部) */
  [Enums.DEPOSIT]: "common.deposit",
  [Enums.WITHDRAWAL]: "common.withdrawal",
  [Enums.ADJUSMENT_DEPOSIT]: "common.adjusment_deposit",
  [Enums.ADJUSMENT_WITHDRAWAL]: "common.adjusment_withdrawal",
  [Enums.API_TRANSFER]: "common.api_transfer",
  [Enums.WITHDRAWAL_REJECTED]: "common.withdrawal_rejected",
  [Enums.PROMOTON_BONUS]: "common.promoton_bonus",
  [Enums.REBATE]: "common.rebate",
  [Enums.COMMISSION]: "common.commission"
}
