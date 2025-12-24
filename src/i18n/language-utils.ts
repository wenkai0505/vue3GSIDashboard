export type Language = "en" | "fr-FR" | "es-ES" | "zh-CN" | "zh-TW"

/* backend key
  英語：en
  泰語：th
  越南：vi
  簡體中文：zh-cn
  繁體中文：zh-tw
  菲律宾: fil
  印尼：id
  印度：hi
  西班牙：es
  巴西：pt-br
  韓國：ko
  菲律賓：tl
 */
export const availableLanguages = [
  {
    label: "English",
    value: "en",
    path: "../assets/images/common/flag-en-big.png",
    imgFile: "flag-en-big.png",
    key: "en",
    i18nKey: "english",
    backendKey: "en"
  },
  {
    label: "中文（简体）",
    value: "zh-cn",
    path: "../assets/images/common/china.png",
    imgFile: "china.png",
    key: "zh_CN",
    i18nKey: "simple",
    backendKey: "zh-cn"
  },
  {
    label: "中文（繁體）",
    value: "zh-tw",
    path: "../assets/images/common/taiwan.png",
    imgFile: "taiwan.png",
    key: "zh_TW",
    i18nKey: "traditional",
    backendKey: "zh-tw"
  },
  {
    label: "日文",
    value: "jp",
    path: "../assets/images/common/flag-jp-big.png",
    imgFile: "flag-jp-big.png",
    key: "jp",
    i18nKey: "japan",
    backendKey: "jp"
  },
  {
    label: "ไทย",
    value: "th",
    path: "../assets/images/common/flag-th.png",
    imgFile: "flag-th.png",
    key: "th",
    i18nKey: "th",
    backendKey: "th"
  },
  {
    label: "Bahasa Indonesia",
    value: "id",
    path: "../assets/images/common/flag-id.png",
    imgFile: "flag-id.png",
    key: "id",
    i18nKey: "id",
    backendKey: "id"
  },
  {
    label: "Brazil",
    value: "br",
    path: "../assets/images/common/flag-br.png",
    imgFile: "flag-br.png",
    key: "Brazil",
    i18nKey: "br",
    backendKey: "br"
  },
  {
    label: "Spanish",
    value: "sp",
    path: "../assets/images/common/flag-sp.png",
    imgFile: "flag-sp.png",
    key: "Spanish",
    i18nKey: "sp",
    backendKey: "sp"
  },
  {
    label: "Bangladesh",
    value: "bn",
    path: "../assets/images/common/flag-bn.png",
    imgFile: "flag-bn.png",
    key: "Bangladesh",
    i18nKey: "bn",
    backendKey: "bn"
  },
  {
    label: "Bahasa Melayu",
    value: "bm",
    path: "../assets/images/common/flag-bm.png",
    imgFile: "flag-bm.png",
    key: "Bahasa Melayu",
    i18nKey: "bm",
    backendKey: "bm"
  },
  {
    label: "Arabic",
    value: "ar",
    path: "../assets/images/common/flag-ar.png",
    imgFile: "flag-ar.png",
    key: "Arabic",
    i18nKey: "ar",
    backendKey: "ar"
  },
  {
    label: "Filipino-Tagalog",
    value: "tl",
    path: "../assets/images/flag/tl.png",
    imgFile: "tl.png",
    key: "Filipino-Tagalog",
    i18nKey: "tl",
    backendKey: "tl"
  }
]
