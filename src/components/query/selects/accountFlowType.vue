<template>
  <!-- 帳變類型 -->
  <querySelect
    v-if="dropdownData.list.length"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    :label="$t('query_params.account_flow_type')"
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import { ACCOUNT_FLOW_TYPE } from "@/utils/constants"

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
  const store = useQueryStore()

  onMounted(async () => {
    await store.getAccountFlowType()

    store.accountFlowType.forEach((item) => {
      dropdownData.list.push({
        label: ACCOUNT_FLOW_TYPE.I18nKeys[item.value as keyof typeof ACCOUNT_FLOW_TYPE.I18nKeys] || "common.unknow",
        value: item.value
      })
    })
  })
</script>
