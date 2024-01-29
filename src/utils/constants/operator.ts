export enum Enums {
  Admin = 1,
  Jack,
  Andy,
  Jones,
  Kevin
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Admin]: "operator_list.admin",
  [Enums.Jack]: "operator_list.jack",
  [Enums.Andy]: "operator_list.andy",
  [Enums.Jones]: "operator_list.jones",
  [Enums.Kevin]: "operator_list.kevin"
}
