export type Language = "en-US" | "fr-FR" | "es-ES" | "zh-CN" | "zh-TW"

export interface LanguageOption {
  label: string
  value: Language
  path: string
}

export const availableLanguages = [
  {
    label: "English",
    value: "en-US",
    path: "../assets/images/common/flag-en-big.png",
    imgFile: "flag-en-big.png",
    key: "en_US"
  },
  {
    label: "中文（简体）",
    value: "zh-CN",
    path: "../assets/images/common/china.png",
    imgFile: "china.png",
    key: "zh_CN"
  },
  {
    label: "中文（繁體）",
    value: "zh-TW",
    path: "../assets/images/common/taiwan.png",
    imgFile: "taiwan.png",
    key: "zh_TW"
  }
]
