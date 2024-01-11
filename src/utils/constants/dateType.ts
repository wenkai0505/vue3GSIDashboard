export enum Enums {
  /** 申請日 */
  Apply = 1,

  /** 核准日 */
  Review = 2
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Apply]: "common.apply_date",
  [Enums.Review]: "common.review_date"
}
