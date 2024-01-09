export enum Currency_Enums {
  USD = 0,
  SGD,
  MYR,
  IDR
}

export enum Wallet_Enums {
  ELECTRONUC_WALLET = 0,
  APPLE_PAY,
  MONEY_TRANSFER
}

export const CurrencyKeys: Record<Currency_Enums, string> = {
  [Currency_Enums.USD]: "report_type.usd",
  [Currency_Enums.SGD]: "report_type.sgd",
  [Currency_Enums.MYR]: "report_type.myr",
  [Currency_Enums.IDR]: "report_type.idr"
}
export const WalletKeys: Record<Wallet_Enums, string> = {
  [Wallet_Enums.ELECTRONUC_WALLET]: "report_type.electronic_wallet",
  [Wallet_Enums.APPLE_PAY]: "report_type.apple_pay",
  [Wallet_Enums.MONEY_TRANSFER]: "report_type.money_transfer",
}