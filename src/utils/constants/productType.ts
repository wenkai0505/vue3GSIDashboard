export enum Enums {
  All = 0,
  /** 老虎機 */
  Slot = 1,
  /** 真人 */
  Casino = 2,
  /** 體育 */
  Sport = 3,
  /** 捕魚 */
  Fishing = 4
}

export const I18nKeys: Record<Enums | 0, string> = {
  [Enums.All]: "common.all",
  [Enums.Slot]: "common.slot",
  [Enums.Casino]: "common.casino",
  [Enums.Sport]: "common.sport",
  [Enums.Fishing]: "common.fishing"
}
