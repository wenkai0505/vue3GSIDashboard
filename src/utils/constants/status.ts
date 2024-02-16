export enum Enums {
  /** 啟用 */
  Enable = 1,

  /** 停用 */
  Disable
}

export const I18nKeys: Record<Enums, string> = {
  /** 未定義(全部) */
  [Enums.Enable]: "common.enable",
  [Enums.Disable]: "common.disable"
}
