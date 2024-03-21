export enum Enums {
  /** 銀行轉帳 */
  MoneyTransfer = 1,

  /** 電子錢包 */
  ElectronicWallet = 2,

  /** 虛擬貨幣錢包 */
  CryptoWallet = 3,

  /** ApplePay */
  ApplePay = 4,

  /** Paypal */
  Paypal = 5
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.MoneyTransfer]: "fund_method_type.money_transfer",
  [Enums.ElectronicWallet]: "fund_method_type.electronic_wallet",
  [Enums.CryptoWallet]: "fund_method_type.crypto_wallet",
  [Enums.ApplePay]: "fund_method_type.apple_pay",
  [Enums.Paypal]: "fund_method_type.paypal"
}
