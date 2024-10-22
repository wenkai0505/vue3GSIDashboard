export enum Enums {
  GENERALLY = 1,
  BONUS
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.GENERALLY]: "common.generally",
  [Enums.BONUS]: "common.wallet_bonus"
}
