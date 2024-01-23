export enum Enums {
  USD = "USD",
  SGD = "SGD",
  TWD = "TWD",
  MYR = "MYR",
  IDR = "IDR"
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.USD]: "report_type.usd",
  [Enums.SGD]: "report_type.sgd",
  [Enums.TWD]: "report_type.twd",
  [Enums.MYR]: "report_type.myr",
  [Enums.IDR]: "report_type.idr"
}
