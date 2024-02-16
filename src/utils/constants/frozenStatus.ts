export enum Enums {
  /** 啟用 */
  Frozen = 1,

  /** 停用 */
  UnFrozen
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.Frozen]: "common.frozen",
  [Enums.UnFrozen]: "common.un_frozen"
}
