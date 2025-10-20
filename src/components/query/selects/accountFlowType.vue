<template>
  <p v-if="dropdownData.list.length">
    {{ t("query_params.account_flow_type") }}
  </p>
  <!-- 帳變類型 -->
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
    :list="dropdownData.list"
  />
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted, watch } from "vue"
  import * as CONSTANTS from "@/utils/constants"
  import querySelect from "@/components/query/selects/base.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import { useI18n } from "vue-i18n"

  const { t, locale } = useI18n()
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

  // 將更新下拉選單的邏輯抽出成函數
  const updateDropdownList = () => {
    dropdownData.list = []
    store.accountFlowType.forEach((item) => {
      dropdownData.list.push({
        label: t((CONSTANTS.ACCOUNT_FLOW_TYPE.I18nKeys as any)[item.value] || "common.unknow"),
        value: item.value
      })
    })
  }

  // 監聽 locale 變化
  watch(locale, () => {
    updateDropdownList()
  })

  onMounted(async () => {
    await store.getAccountFlowType()
    updateDropdownList()
  })
</script>
