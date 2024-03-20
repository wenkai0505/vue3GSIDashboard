export enum Enums {
  /** 入款標籤 */
  Deposit = 1,

  /** 出款標籤 */
  Withdraw,

  /** 優惠標籤 */
  Promotion,

  /** 投注標籤 */
  Betting,

  /** 其他 */
  Other
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.Deposit]: "member_tag_type.deposit",
  [Enums.Withdraw]: "member_tag_type.withdraw",
  [Enums.Betting]: "member_tag_type.betting",
  [Enums.Promotion]: "member_tag_type.promotion",
  [Enums.Other]: "member_tag_type.other"
}
