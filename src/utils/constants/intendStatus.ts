export enum Enums {
  /**未接通 */
  NOT_CONNECTED = 0,
  /** 願意 */
  WILLING = 1,
  /** 不願意 */
  UNWILLING = 2,
  /** 考慮中 */
  CONSIDERING = 3
}

export const I18nKeys: Record<Enums, string> = {
  /** 未定義(全部) */
  [Enums.NOT_CONNECTED]: "common.not_connected",
  [Enums.WILLING]: "common.willing",
  [Enums.UNWILLING]: "common.unwilling",
  [Enums.CONSIDERING]: "common.considering"
}
