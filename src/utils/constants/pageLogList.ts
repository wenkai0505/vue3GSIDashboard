export enum Enums {

  Agent = 1,

  GeneralAgent = 2,

  UserReport = 3,

  MoneyReport = 4,

}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Agent]: "common.agent",
  [Enums.GeneralAgent]: "common.general_agent",
  [Enums.UserReport]: "common.user_report",
  [Enums.MoneyReport]: "common.money_report"
}
