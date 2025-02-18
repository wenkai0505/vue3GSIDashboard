export enum Enums {
  /** 老虎機 */
  SLOT = 1,
  /** 真人 */
  LIVECASINO = 2,
  /** 體育 */
  SPORTBOOK = 3,
  VIRTUALSPORT = 4,
  // 彩票
  LOTTERY = 5,
  CARDBOARD = 6,
  P2P = 7,
  // 捕魚
  FISHING = 8,
  // 其他
  OTHER = 9,
  // 鬥雞
  COCKFIGHTHING = 10,
  // 電競
  ESPORT = 11,
  // 撲克
  POKER = 12,
  // 尊荣视讯
  CASINOPREMIUM = 13
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.SLOT]: "common.slot",
  [Enums.LIVECASINO]: "common.casino",
  [Enums.SPORTBOOK]: "common.sport",
  [Enums.VIRTUALSPORT]: "common.virtualSport",
  [Enums.LOTTERY]: "common.lottery",
  [Enums.CARDBOARD]: "common.cardboard",
  [Enums.P2P]: "common.p2p",
  [Enums.FISHING]: "common.fishing",
  [Enums.OTHER]: "common.other",
  [Enums.COCKFIGHTHING]: "common.cockFighthing",
  [Enums.ESPORT]: "common.esport",
  [Enums.POKER]: "common.poker",
  [Enums.CASINOPREMIUM]: "common.casino_premium"
}
