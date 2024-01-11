export enum Enums {
  /** 自動入款 */
  Auto = 2,

  /** 人工入款 */
  Manual = 1

}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Manual]: "common.manual_deposit",
  [Enums.Auto]: "common.auto_deposit"
}
