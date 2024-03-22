export enum Enums {
  EN = "en",
  TH = "th",
  ID = "id",
  VI = "vi",
  CN = "zh-cn",
  TW = "zh-tw"
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.EN]: "common.english",
  [Enums.TH]: "common.thai",
  [Enums.ID]: "common.india",
  [Enums.VI]: "common.vietnam",
  [Enums.CN]: "common.simple",
  [Enums.TW]: "common.traditional"
}
