export enum Enums {
  /** 使用密碼進行註冊 */
  Password = 0,

  /** 使用Sms進行註冊 */
  Sms = 1
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.Password]: "register_method.password",
  [Enums.Sms]: "register_method.sms"
}
