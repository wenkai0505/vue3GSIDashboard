export enum Enums {
  /** 啟用 */
  Frozen = 1,

  /** 停用 */
  UnFrozen
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Frozen]: "common.frozen",
  [Enums.UnFrozen]: "common.un_frozen"
}
