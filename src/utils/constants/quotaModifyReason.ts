export enum Enums {
  /** 優惠活動 */
  Promotion = 1,

  /** 返水 */
  Rebate,

  /** 額度異常扣除 */
  AbnormalDeduct,

  /** 額度異常補存 */
  AbnormalCompensation
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.Promotion]: "common.promotion",
  [Enums.Rebate]: "common.rebate",
  [Enums.AbnormalDeduct]: "common.abnormal_deduct",
  [Enums.AbnormalCompensation]: "common.abnormal_compensation"
}
