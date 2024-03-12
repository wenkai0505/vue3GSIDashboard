export enum Enums {
  /** 未結算 */
  Unsettlement = 1,

  /** 派彩中 */
  Prized = 2,

  /** 已結算 */
  Settled = 3,

  /** 已撤銷 */
  Rollback = 4
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Unsettlement]: "settlement_type.un_settlement",
  [Enums.Prized]: "settlement_type.prized",
  [Enums.Settled]: "settlement_type.settled",
  [Enums.Rollback]: "settlement_type.rollback"
}
