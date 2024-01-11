export enum Enums {
  /** 未結算 */
  Unsettlement = 0,

  /** 已結算 */
  Settled
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.Unsettlement]: "settlement_type.un_settlement",
  [Enums.Settled]: "settlement_type.settled"
}
