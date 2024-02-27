export enum Enums {
  /** 前端曝光 */
  FrontEndExposure = 1,

  /** 全代理 */
  FullAgent = 2,

  /** 指定總代 */
  DesignatedGeneralAgent = 3
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.FrontEndExposure]: "display_object_type.front_end_exposure",
  [Enums.FullAgent]: "display_object_type.full_agent",
  [Enums.DesignatedGeneralAgent]: "display_object_type.designated_general_agent"
}
