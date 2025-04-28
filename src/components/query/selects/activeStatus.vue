<template>
  <!-- 状态冻结/非冻结 -->
  <querySelect
    v-if="dropdownData.list.length"
    :hide-bottom-space="true"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('table_header.active_status')"
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { ACTIVE_STATUS_TYPE } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"

  const props = defineProps({
    /** 栏位名称 (必须与 v-model 栏位名称一致才能匹配上 route.query) */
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
    numberEnumToArray(ACTIVE_STATUS_TYPE.Enums).forEach((item) => {
      dropdownData.list.push({
        label: ACTIVE_STATUS_TYPE.I18nKeys[item as keyof typeof ACTIVE_STATUS_TYPE.I18nKeys] || "common.unknow",
        value: item as number
      })
    })
  })
</script>
