export enum Enums {
  USD = 1,
  SGD,
  MYR,
  IDR
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.USD]: "report_type.usd",
  [Enums.SGD]: "report_type.sgd",
  [Enums.MYR]: "report_type.myr",
  [Enums.IDR]: "report_type.idr"
}
