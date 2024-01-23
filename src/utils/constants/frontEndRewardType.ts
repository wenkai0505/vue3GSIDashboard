export enum Enums {
  /** 儲值 */
  Deposit = 1,

  /** 手動派發 */
  Customize
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.Deposit]: "front_end_reward_type.deposit_reward",
  [Enums.Customize]: "front_end_reward_type.customize_reward"
}
