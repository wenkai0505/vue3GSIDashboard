<template>
  <q-card-section class="q-pb-xs">
    <!-- 派發會員層級 -->
    <SelectAllOptionGroup
      :parentValue="parentValue"
      :group-options="memberLevels.list"
      @update:parentValue="handelMemberLevelTags"
      :title="$t('common.distribute_membership_levels')"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, onMounted, reactive, ref } from "vue"
  import { useLanguageStore } from "@/stores/languageStore"
  import { useI18n } from "vue-i18n"
  import { getMemberLevelSettings } from "@/api/memberLevel"
  import type * as Response from "@/api/response.type"
  import { EVENT_TYPE, LANGUAGE_TYPE } from "@/utils/constants"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const { t } = useI18n()
  const languageStore = useLanguageStore()
  const props = defineProps({
    parentValue: {
      type: Array<any>,
      required: true,
      default: () => ({})
    }
  })
  const memberLevels = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({ list: [] })

  const memberLevelTags = computed(() => [
    { label: t("membership_level.general_member"), value: 0 },
    { label: t("membership_level.bronze_vip"), value: 1 },
    { label: t("membership_level.silver_vip"), value: 2 },
    { label: t("membership_level.gold_vip"), value: 3 },
    { label: t("membership_level.platinum_vip"), value: 4 },
    { label: t("membership_level.diamond_vip"), value: 5 }
  ])

  const emit = defineEmits(["update:parentValue"])
  const handelMemberLevelTags = (value: number[]) => {
    emit("update:parentValue", value)
  }

  function getDynamicLangValue(data: Response.MemberLevelLangTitle): string {
    if (!data) return ""
    const nowLang = languageStore.currentLanguageOption.backendKey as LANGUAGE_TYPE.Enums
    if (nowLang in data) {
      return data[nowLang]
    } else {
      // 没有 MYR 的值，则取第一个值
      for (const key in data) {
        return data[key as LANGUAGE_TYPE.Enums]
      }
    }
    return ""
  }

  onMounted(async () => {
    const { data } = await getMemberLevelSettings()
    if (!data || !data.length) {
      memberLevels.list.length = 0
      return
    }
    memberLevels.list = data.map((e) => {
      const label = getDynamicLangValue(e.lang)
      const value = e.id
      return {
        label,
        value
      }
    })
  })
</script>

<style lang="scss" scoped></style>
