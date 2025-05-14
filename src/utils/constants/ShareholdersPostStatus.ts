export enum Enums {
  /** 已發佈 */
  Published = 0,
  /** 未發佈 */
  Unpublished = 1,
  /** 取消發佈 */
  Unpublish = 2
}

export const I18nKeys: Record<Enums, string> = {
  /** 未定義(全部) */
  [Enums.Published]: "common.published",
  [Enums.Unpublished]: "common.unpublished",
  [Enums.Unpublish]: "common.unpublish"
}
