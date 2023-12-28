export enum Enums {
  /** 啟用 */
  Enable = 1,

  /** 停用 */
  Disable
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Enable]: "common.enable",
  [Enums.Disable]: "common.disable"
}
