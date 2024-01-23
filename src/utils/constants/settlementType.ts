export enum Enums {
  /** 未結算 */
  Unsettlement = 1,

  /** 已結算 */
  Settled
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Unsettlement]: "settlement_type.un_settlement",
  [Enums.Settled]: "settlement_type.settled"
}
