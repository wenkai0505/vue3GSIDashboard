// 對應 src/i18n/language-utils => availableLanguages key
export enum Enums {
  EN = "en-US",
  TH = "th-TH",
  ID = "id-ID",
  VI = "vi-VN",
  CN = "zh-CN",
  TW = "zh-TW"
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
