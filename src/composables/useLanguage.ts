import { getSettings } from "@/api/common"
import { useSiteStore } from "src/stores/siteStore"
import { useLanguageStore } from "src/stores/languageStore"
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { LANGUAGE_TYPE } from "src/utils/constants"
import { useSearch } from "@/hook/useSearch"
/* backend key
  英語：en
  泰語：th
  越南：vi
  簡體中文：zh-cn
  繁體中文：zh-tw
  菲律宾: fil
  印尼：id
  印度：hi
  西班牙：sp
  巴西：br
  孟加拉：bn
  馬來西亞：bm
  阿拉伯:ar
 */

export function useLanguage() {
  const { locale, availableLocales } = useI18n()
  console.log(availableLocales)
  const langStore = useLanguageStore()
  const siteStore = useSiteStore()
  const availableLanguages = computed(() =>
    availableLocales.filter((item) => siteStore.boLangLabels.includes(item as LANGUAGE_TYPE.Enums))
  )

  function getLanguage() {
    return locale.value
  }

  function setLanguage(lang: string) {
    const availableLangs = availableLocales.filter((item) =>
      siteStore.boLangLabels.includes(item as LANGUAGE_TYPE.Enums)
    )
    if (!lang || !availableLangs.includes(lang)) return

    if (locale.value !== lang) {
      locale.value = lang
      langStore.setLanguage(lang)
    }
  }

  async function getAgentSetting() {
    const { search, status, tableData } = useSearch(getSettings)
    await search()

    if (!status) return
    await siteStore.updateSiteSetting(tableData.value)

    if (!siteStore.boDefaultLang || !siteStore.boLangLabels.length) return

    const storedLang = localStorage.getItem("lang") || ""
    // localStorage
    if (
      storedLang &&
      availableLocales.find((e) => e.toLowerCase().trim() === storedLang.toLowerCase().trim()) &&
      siteStore.boLangLabels.find((e) => e.toLowerCase().trim() === storedLang.toLowerCase().trim())
    ) {
      setLanguage(storedLang)
      return
    }

    // api default
    if (
      siteStore.boDefaultLang &&
      availableLocales.find((e) => e.toLowerCase().trim() === siteStore.boDefaultLang.toLowerCase().trim()) &&
      siteStore.boLangLabels.find((e) => e.toLowerCase().trim() === siteStore.boDefaultLang.toLowerCase().trim())
    ) {
      setLanguage(siteStore.boDefaultLang)
      return
    }

    // languageList[0]
    if (
      siteStore.boLangLabels.length &&
      availableLocales.find((e) => e.toLowerCase().trim() === siteStore.boLangLabels[0].toLowerCase().trim())
    ) {
      setLanguage(siteStore.boLangLabels[0])
    }
  }

  return {
    /** 可使用語系列表 */
    availableLanguages,

    /** 取得當前使用語系 */
    getLanguage,

    /** 設定語系 */
    setLanguage,

    /** 取得代理設定語系 */
    getAgentSetting
  }
}
