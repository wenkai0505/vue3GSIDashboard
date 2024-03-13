export enum Enums {
  /** 老虎機 */
  Slot = 1,
  /** 真人 */
  LiveCasino = 2,
  /** 體育 */
  Sportbook = 3,
  VirtualSport = 4,
  // 彩票
  Lottery = 5,
  Cardboard = 6,
  P2P = 7,
  // 捕魚
  Fishing = 8,
  Other = 9,
  CockFighthing = 10,
  // 電競
  Esport = 11,
  // 撲克
  Poker = 12
}
// TODO: 翻譯待處理
export const I18nKeys: Record<Enums, string> = {
  [Enums.Slot]: "common.slot",
  [Enums.LiveCasino]: "common.casino",
  [Enums.Sportbook]: "common.sport",
  [Enums.VirtualSport]: "common.virtualSport",
  [Enums.Lottery]: "common.lottery",
  [Enums.Cardboard]: "common.cardboard",
  [Enums.P2P]: "common.p2p",
  [Enums.Fishing]: "common.fishing",
  [Enums.Other]: "common.other",
  [Enums.CockFighthing]: "common.cockFighthing",
  [Enums.Esport]: "common.esport",
  [Enums.Poker]: "common.poker"
}
