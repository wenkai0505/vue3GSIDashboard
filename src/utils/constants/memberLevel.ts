export enum Enums {
  /** 預設層級 */
  Initial = 1,

  /** 黑名單 */
  Black,

  /** 一般層級 */
  Normal
}

// export const I18nKeys: Record<Enums, string> = {
//   [Enums.Initial]: "common.enable",
//   [Enums.Black]: "common.disable",
//   [Enums.Normal]: "common.disable",
// }

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Initial]: "membership_level.initial_member",
  [Enums.Black]: "membership_level.black_list",
  [Enums.Normal]: "membership_level.general_member",
}