export enum Enums {
  /** 申請日 */
  Apply = 0,

  /** 核准日 */
  Review = 1
}

export const I18nKeys: Record<Enums, string> = {
  /** 未定義(全部) */
  [Enums.Apply]: "common.apply_date",
  [Enums.Review]: "common.review_date"
}
