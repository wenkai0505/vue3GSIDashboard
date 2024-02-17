export enum Enums {
  /** 老虎機 */
  Slot = 1,
  /** 真人 */
  Casino = 2,
  /** 體育 */
  Sport = 3,
  /** 捕魚 */
  Fishing = 4
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.Slot]: "common.slot",
  [Enums.Casino]: "common.casino",
  [Enums.Sport]: "common.sport",
  [Enums.Fishing]: "common.fishing"
}
