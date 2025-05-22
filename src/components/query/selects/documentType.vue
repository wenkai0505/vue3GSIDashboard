<template>
  <!-- 活動類型 -->
  <querySelect
    v-if="dropdownData.list.length"
    v-bind="attrs"
    :hide-bottom-space="true"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.type')"
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { DOCUMENTDOWNLOAD_TYPE } from "@/utils/constants"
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
    numberEnumToArray(DOCUMENTDOWNLOAD_TYPE.Enums).forEach((item) => {
      dropdownData.list.push({
        label: DOCUMENTDOWNLOAD_TYPE.I18nKeys[item as keyof typeof DOCUMENTDOWNLOAD_TYPE.I18nKeys] || "common.unknow",
        value: item as number
      })
    })
  })
</script>
