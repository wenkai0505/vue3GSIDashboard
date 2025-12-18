import { boot } from "quasar/wrappers"
import { createI18n, Composer } from "vue-i18n"

import en from "src/i18n/locales/en"
import zhCN from "src/i18n/locales/zh-CN"
import zhTW from "src/i18n/locales/zh-TW"
import jp from "src/i18n/locales/jp"
import th from "src/i18n/locales/th"
import vi from "src/i18n/locales/vi"
import id from "src/i18n/locales/id"
import sp from "src/i18n/locales/sp"
import br from "src/i18n/locales/br"
import bn from "src/i18n/locales/bn"
import bm from "src/i18n/locales/bm"
import ar from "src/i18n/locales/Arabic"
import ko from "src/i18n/locales/ko"
import my from "src/i18n/locales/my"
import tl from "src/i18n/locales/Filipino-Tagalog"
import { useLanguageStore } from "src/stores/languageStore" // import the language store
import { watch } from "vue"

// 擴展 globalThis 型別
declare global {
  // eslint-disable-next-line no-var
  var $t: Composer["t"]
  // eslint-disable-next-line no-var
  var $te: Composer["te"]
  // eslint-disable-next-line no-var
  var $d: Composer["d"]
  // eslint-disable-next-line no-var
  var $n: Composer["n"]
}

const messages: any = {
  en,
  "zh-cn": zhCN,
  "zh-tw": zhTW,
  jp,
  th,
  vi,
  id,
  sp,
  br,
  bn,
  bm,
  ar,
  ko,
  my,
  tl
  // other locales...
}

export type MessageLanguages = keyof typeof messages
// Type-define 'en-US' as the master schema for the resource
export type MessageSchema = (typeof messages)["en"]

// See https://vue-i18n.intlify.dev/guide/advanced/typescript.html#global-resource-schema-type-definition
/* eslint-disable @typescript-eslint/no-empty-interface */
declare module "vue-i18n" {
  // define the locale messages schema
  export interface DefineLocaleMessage extends MessageSchema {}

  // define the datetime format schema
  export interface DefineDateTimeFormat {}

  // define the number format schema
  export interface DefineNumberFormat {}
}
/* eslint-enable @typescript-eslint/no-empty-interface */

export default boot(({ app }) => {
  const languageStore = useLanguageStore()

  function getAllTranslationsForLocale(locale: string) {
    return messages[locale] || {}
  }
  const i18n = createI18n({
    locale: languageStore.currentLanguage,
    legacy: false,
    messages,
    sync: true,
    silentTranslationWarn: true,
    missingWarn: false,
    silentFallbackWarn: true,
    globalInjection: true,
    fallbackLocale: "en"
  })

  watch(
    () => languageStore.currentLanguage,
    (newLanguage) => {
      const localeMessages = getAllTranslationsForLocale(newLanguage)

      i18n.global.locale.value = newLanguage
      i18n.global.setLocaleMessage(newLanguage, localeMessages)
    },
    { immediate: true }
  )

  app.use(i18n)

  // 掛載全局 i18n functions
  globalThis.$t = (i18n.global as Composer).t
  globalThis.$te = (i18n.global as Composer).te
  globalThis.$d = (i18n.global as Composer).d
  globalThis.$n = (i18n.global as Composer).n
})
