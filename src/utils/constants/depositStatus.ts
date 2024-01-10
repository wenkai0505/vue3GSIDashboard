export enum Enums {
  /** 快速入款 */
  Fast = 2,

  /** 一般入款 */
  Normal = 1

}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Normal]: "common.normal_deposit",
  [Enums.Fast]: "common.fast_deposit"
}
