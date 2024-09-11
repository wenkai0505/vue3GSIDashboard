import { useI18n } from "vue-i18n"

export function useRule() {
  const { t } = useI18n()

  return {
    noRule: () => true,
    /** 必填 */
    required: (customMessage?: string) => (val: string) =>
      (!!val && val.length > 0) || customMessage || t("common.mustNotBeEmpty")
  }
}
