<template>
  <!-- 會員層級 -->
  <querySelect
    v-if="dropdownData.list.length"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.member_level')"
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { MEMBER_LEVEL } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"

  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    }
  })

  const attrs = useAttrs()

  const model = defineModel<string | number | undefined>()

  const dropdownData = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({
    list: []
  })

  const { numberEnumToArray } = useCommon()

  onMounted(() => {
    numberEnumToArray(MEMBER_LEVEL.Enums).forEach((item) => {
      dropdownData.list.push({
        label: MEMBER_LEVEL.I18nKeys[item as keyof typeof MEMBER_LEVEL.I18nKeys] || "common.unknow",
        value: item as number
      })
    })
  })
</script>
