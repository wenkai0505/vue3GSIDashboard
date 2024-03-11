export enum Enums {
  /** 額度異常補存 */
  AbnormalCompensation = 1,
  /** 優惠活動 */
  Promotion,

  /** 返水 */
  Rebate,

  /** 額度異常扣除 */
  AbnormalDeduct
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.AbnormalCompensation]: "common.abnormal_compensation",
  [Enums.Promotion]: "common.promotion",
  [Enums.Rebate]: "common.rebate",
  [Enums.AbnormalDeduct]: "common.abnormal_deduct"
}
